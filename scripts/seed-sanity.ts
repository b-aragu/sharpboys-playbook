import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createClient } from "next-sanity";
import { insights } from "../src/lib/insights";
import { topics } from "../src/lib/topics";

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return;
  const raw = fs.readFileSync(filePath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function key(prefix = "k"): string {
  return `${prefix}_${crypto.randomBytes(5).toString("hex")}`;
}

function decodeHtml(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–");
}

function stripAllTags(str: string): string {
  return decodeHtml(str.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

interface PtSpan {
  _type: "span";
  _key: string;
  text: string;
  marks: string[];
}

interface PtMarkDef {
  _type: "link";
  _key: string;
  href: string;
}

function parseInline(html: string): { children: PtSpan[]; markDefs: PtMarkDef[] } {
  const children: PtSpan[] = [];
  const markDefs: PtMarkDef[] = [];
  const activeMarks: string[] = [];

  const tokenRegex = /(<\/?(?:strong|em|code|a)(?:\s+[^>]*)?>)/gi;
  let lastIndex = 0;

  for (const match of html.matchAll(tokenRegex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      const text = decodeHtml(html.slice(lastIndex, idx)).replace(/\s+/g, " ");
      if (text) {
        children.push({
          _type: "span",
          _key: key("sp"),
          text,
          marks: [...activeMarks],
        });
      }
    }

    const tag = match[1];
    const lower = tag.toLowerCase();

    if (lower.startsWith("<strong")) {
      activeMarks.push("strong");
    } else if (lower.startsWith("</strong")) {
      const i = activeMarks.lastIndexOf("strong");
      if (i !== -1) activeMarks.splice(i, 1);
    } else if (lower.startsWith("<em")) {
      activeMarks.push("em");
    } else if (lower.startsWith("</em")) {
      const i = activeMarks.lastIndexOf("em");
      if (i !== -1) activeMarks.splice(i, 1);
    } else if (lower.startsWith("<code")) {
      activeMarks.push("code");
    } else if (lower.startsWith("</code")) {
      const i = activeMarks.lastIndexOf("code");
      if (i !== -1) activeMarks.splice(i, 1);
    } else if (lower.startsWith("<a")) {
      const hrefMatch = tag.match(/href=["']([^"']+)["']/i);
      const href = hrefMatch ? decodeHtml(hrefMatch[1]) : "#";
      const linkKey = key("lnk");
      markDefs.push({ _type: "link", _key: linkKey, href });
      activeMarks.push(linkKey);
    } else if (lower.startsWith("</a")) {
      for (let i = activeMarks.length - 1; i >= 0; i--) {
        if (activeMarks[i].startsWith("lnk_")) {
          activeMarks.splice(i, 1);
          break;
        }
      }
    }

    lastIndex = idx + tag.length;
  }

  if (lastIndex < html.length) {
    const text = decodeHtml(html.slice(lastIndex)).replace(/\s+/g, " ");
    if (text) {
      children.push({
        _type: "span",
        _key: key("sp"),
        text,
        marks: [...activeMarks],
      });
    }
  }

  if (children.length > 0) {
    children[0].text = children[0].text.replace(/^\s+/, "");
    children[children.length - 1].text =
      children[children.length - 1].text.replace(/\s+$/, "");
  }

  const cleanChildren = children.filter((c) => c.text.length > 0);
  if (cleanChildren.length === 0) {
    cleanChildren.push({ _type: "span", _key: key("sp"), text: "", marks: [] });
  }

  return { children: cleanChildren, markDefs };
}

function makeTextBlock(
  html: string,
  style: "normal" | "h2" | "h3" | "blockquote",
  listItem?: "bullet" | "number"
) {
  const { children, markDefs } = parseInline(html);
  return {
    _type: "block" as const,
    _key: key("blk"),
    style,
    ...(listItem ? { listItem, level: 1 } : {}),
    markDefs,
    children,
  };
}

function htmlToPortableText(html: string): Record<string, unknown>[] {
  const blocks: Record<string, unknown>[] = [];
  const blockRegex =
    /<div class="callout-note">([\s\S]*?)<\/div>|<pre><code>([\s\S]*?)<\/code><\/pre>|<table>([\s\S]*?)<\/table>|<(h2|h3|p|blockquote)>([\s\S]*?)<\/\4>|<(ul|ol)>([\s\S]*?)<\/\6>/gi;

  for (const match of html.matchAll(blockRegex)) {
    if (match[1] !== undefined) {
      const innerBlocks = htmlToPortableText(match[1]);
      const onlyPortableBlocks = innerBlocks.filter((b) => b._type === "block");
      blocks.push({
        _type: "callout",
        _key: key("cal"),
        label: "Field note",
        content: onlyPortableBlocks,
      });
    } else if (match[2] !== undefined) {
      blocks.push({
        _type: "codeBlock",
        _key: key("cod"),
        language: "text",
        code: decodeHtml(match[2]).trim(),
      });
    } else if (match[3] !== undefined) {
      const tableHtml = match[3];
      const headers = [...tableHtml.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map(
        (m) => stripAllTags(m[1])
      );
      const tbodyMatch = tableHtml.match(/<tbody>([\s\S]*?)<\/tbody>/i);
      const rowsSource = tbodyMatch ? tbodyMatch[1] : tableHtml;
      const rows = [...rowsSource.matchAll(/<tr>([\s\S]*?)<\/tr>/gi)]
        .map((rowMatch) => {
          const cells = [...rowMatch[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map(
            (c) => stripAllTags(c[1])
          );
          return cells.length > 0
            ? { _type: "tableRow", _key: key("row"), cells }
            : null;
        })
        .filter(Boolean);

      blocks.push({
        _type: "dataTable",
        _key: key("tbl"),
        headers,
        rows,
      });
    } else if (match[4] !== undefined) {
      const style = match[4].toLowerCase() as "h2" | "h3" | "p" | "blockquote";
      const mapped = style === "p" ? "normal" : style;
      blocks.push(makeTextBlock(match[5], mapped));
    } else if (match[6] !== undefined) {
      const listType = match[6].toLowerCase() === "ol" ? "number" : "bullet";
      for (const liMatch of match[7].matchAll(/<li>([\s\S]*?)<\/li>/gi)) {
        blocks.push(makeTextBlock(liMatch[1], "normal", listType));
      }
    }
  }

  return blocks;
}

async function main() {
  loadEnvFile(path.resolve(process.cwd(), ".env.local"));

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const token = process.env.SANITY_API_READ_TOKEN;

  if (!projectId || !token) {
    throw new Error(
      "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_READ_TOKEN in environment."
    );
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: "2025-01-01",
    token,
    useCdn: false,
  });

  console.log(`Seeding Sanity project ${projectId} (${dataset})...`);

  // Pass 1: Topics + Insights (without cross-insight references yet)
  const tx1 = client.transaction();

  for (const topic of topics) {
    tx1.createOrReplace({
      _id: `topic-${topic.slug}`,
      _type: "topic",
      title: topic.title,
      slug: { _type: "slug", current: topic.slug },
      description: topic.description,
      textureSlug: topic.textureSlug,
      order: topic.order,
    });
  }

  for (const insight of insights) {
    const body = htmlToPortableText(insight.content);
    const doc = {
      _id: `insight-${insight.slug}`,
      _type: "insight",
      title: insight.title,
      slug: { _type: "slug", current: insight.slug },
      takeaway: insight.takeaway,
      topic: {
        _type: "reference",
        _ref: `topic-${insight.topic.slug}`,
      },
      publishedAt: insight.publishedAt,
      lastChecked: insight.lastChecked,
      readingTime: Number.parseInt(insight.readingTime, 10) || 5,
      ...(insight.textureOverride
        ? { textureOverride: insight.textureOverride }
        : {}),
      body,
      ...(insight.tweetUrl ? { tweetUrl: insight.tweetUrl } : {}),
      sources: insight.sources.map((s) => ({
        _type: "sourceItem",
        _key: key("src"),
        title: s.title,
        url: s.url,
        type: s.type,
        ...(s.date ? { date: s.date } : {}),
      })),
      ...(insight.faq && insight.faq.length > 0
        ? {
            faq: insight.faq.map((f) => ({
              _type: "faqItem",
              _key: key("faq"),
              question: f.question,
              answer: f.answer,
            })),
          }
        : {}),
      tags: insight.tags,
      status: insight.status,
      featured: insight.featured,
      isPlaceholder: Boolean(insight.isPlaceholder),
      ...(insight.seoTitle ? { seoTitle: insight.seoTitle } : {}),
      ...(insight.seoDescription
        ? { seoDescription: insight.seoDescription }
        : {}),
    };
    tx1.createOrReplace(doc);
  }

  await tx1.commit();
  console.log(`Created/updated ${topics.length} topics and ${insights.length} insights.`);

  // Pass 2: Related references + Site Settings singleton
  const validSlugs = new Set(insights.map((i) => i.slug));
  const tx2 = client.transaction();

  for (const insight of insights) {
    const relatedRefs = insight.relatedSlugs
      .filter((s) => validSlugs.has(s))
      .map((s) => ({
        _type: "reference",
        _key: key("rel"),
        _ref: `insight-${s}`,
      }));

    if (relatedRefs.length > 0) {
      tx2.patch(`insight-${insight.slug}`, (p) => p.set({ related: relatedRefs }));
    }
  }

  const startHereSlugs = [
    "evaluate-online-opportunity-before-applying",
    "mpesa-to-usd-platforms-kenya",
    "how-to-find-legitimate-remote-jobs-kenya",
    "best-ai-video-generators-kenya-2025",
    "free-automation-tools-small-business-kenya",
  ].filter((s) => validSlugs.has(s));

  tx2.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    siteName: "Sharp Boys Playbook",
    tagline: "Field notes on modern work",
    kicker: "Nairobi · Field Notes · Vol. 04",
    heroTitle: "Tools, craft, and remote work — checked against Kenyan reality.",
    heroDescription:
      "Practical field notes on AI workflows, M-Pesa and USD payouts, freelancing, and the hardware that survives a real week of work in Nairobi.",
    searchPlaceholder: "Search field notes, tools, M-Pesa, Starlink...",
    ctaPrimaryLabel: "Start here",
    ctaPrimaryHref: "/start-here",
    ctaSecondaryLabel: "Browse topics",
    ctaSecondaryHref: "/topics",
    startHereIntro:
      "Five notes in order. Read these first to understand what holds up in Kenyan payments, hardware, AI tooling, and remote income before browsing the full archive.",
    startHereOrder: startHereSlugs.map((s) => ({
      _type: "reference",
      _key: key("sh"),
      _ref: `insight-${s}`,
    })),
    colophonNote:
      "Independent Kenyan field publication on tools, workflows, and remote work. Source-verified, static-first, zero tracking.",
    xUrl: "https://x.com/sharpboyske",
    githubUrl: "https://github.com/sharpboys-ke",
    contactEmail: "hello@sharpboys.com",
    seoDefaultTitle: "Sharp Boys Playbook — Field notes on modern work in Kenya",
    seoDefaultDescription:
      "Field-tested notes on AI workflows, M-Pesa & USD payouts, remote work, and hardware — checked against Kenyan reality.",
  });

  await tx2.commit();

  const counts = await client.fetch(`{
    "topics": count(*[_type == "topic"]),
    "insights": count(*[_type == "insight"]),
    "siteSettings": count(*[_type == "siteSettings"])
  }`);
  console.log("Sanity verification counts:", counts);
}

main().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
