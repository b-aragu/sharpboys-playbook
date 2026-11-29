import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";
import { createClient } from "next-sanity";
import manifest from "../content/texture-manifest.json";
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

async function resolveSourceImageBuffer(slug: string): Promise<Buffer> {
  const candidates = [
    path.resolve(process.cwd(), `assets/textures-original/${slug}.png`),
    path.resolve(process.cwd(), `assets/textures-preview/${slug}.png`),
    path.resolve(process.cwd(), `public/textures/${slug}-540.webp`),
  ];
  const file = candidates.find((p) => fs.existsSync(p));
  if (!file) {
    throw new Error(`No source texture found for slug: ${slug}`);
  }
  return sharp(file)
    .resize({ width: 1080, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toBuffer();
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
    timeout: 60000,
  });

  console.log(`Syncing Sanity assets and content to ${projectId} (${dataset})...`);

  // Step 1: Upload all 12 Kenyan print assets to Sanity CDN (idempotent by filename)
  const existingAssets = await client.fetch<
    { _id: string; originalFilename?: string }[]
  >(`*[_type == "sanity.imageAsset"]{_id, originalFilename}`);
  const assetByFilename = new Map(
    existingAssets
      .filter((a) => a.originalFilename)
      .map((a) => [a.originalFilename as string, a._id])
  );

  const printTx = client.transaction();
  const printIdBySlug = new Map<string, string>();

  for (const tex of manifest.textures) {
    const filename = `kenya-${tex.slug}.webp`;
    let assetId = assetByFilename.get(filename);
    if (!assetId) {
      console.log(`Uploading ${filename} to Sanity image CDN...`);
      const buf = await resolveSourceImageBuffer(tex.slug);
      const uploaded = await client.assets.upload("image", buf, {
        filename,
        contentType: "image/webp",
      });
      assetId = uploaded._id;
    }

    const printDocId = `print-${tex.slug}`;
    printIdBySlug.set(tex.slug, printDocId);

    printTx.createOrReplace({
      _id: printDocId,
      _type: "editorialPrint",
      title: tex.title,
      slug: { _type: "slug", current: tex.slug },
      image: {
        _type: "image",
        asset: { _type: "reference", _ref: assetId },
        alt: tex.alt,
      },
      objectPosition: tex.objectPosition,
      averageColor: tex.averageColor,
      credit: "@MohaBiG on X",
      use: tex.use,
    });
  }

  await printTx.commit();
  console.log(`Synced ${manifest.textures.length} editorialPrint documents with Sanity CDN assets.`);

  // Step 2: Sync Topics (linking each topic to its Sanity editorialPrint) + Insights
  const tx1 = client.transaction();

  for (const topic of topics) {
    const printRef = printIdBySlug.get(topic.textureSlug);
    tx1.createOrReplace({
      _id: `topic-${topic.slug}`,
      _type: "topic",
      title: topic.title,
      slug: { _type: "slug", current: topic.slug },
      description: topic.description,
      ...(printRef
        ? { print: { _type: "reference", _ref: printRef } }
        : {}),
      textureSlug: topic.textureSlug,
      order: topic.order,
    });
  }

  for (const insight of insights) {
    const body = htmlToPortableText(insight.content);
    const overrideRef = insight.textureOverride
      ? printIdBySlug.get(insight.textureOverride)
      : undefined;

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
      ...(overrideRef
        ? { coverPrint: { _type: "reference", _ref: overrideRef } }
        : {}),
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
  console.log(`Synced ${topics.length} topics and ${insights.length} insights.`);

  // Step 3: Patch related insight refs + Full dynamic Site Settings singleton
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
    "how-to-find-legitimate-remote-jobs-kenya",
    "ai-video-creation-limited-hardware",
    "automate-repetitive-emails",
    "evaluate-online-opportunity-before-applying",
    "how-money-reaches-kenya-sample-guide",
  ].filter((s) => validSlugs.has(s));

  const refPrint = (slug: string) => ({
    _type: "reference",
    _ref: `print-${slug}`,
  });

  tx2.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    siteName: "Sharp Boys Playbook",
    tagline:
      "A written record of what actually works: tried, dated, and kept here for anyone to read.",
    termWord: "sharp boys",
    termPronunciation: "/ʃɑːp bɔɪz/  noun, plural, Kenyan slang",
    termDefinitionOne:
      "People who move smart: they spot the opening before the crowd does, and test it before they tell anyone.",
    termDefinitionTwo:
      "Kenyans who test what works in AI, remote work, and automation on the ground, then write it down clearly.",
    termExampleQuote:
      "“Huyo ni sharp. He tested the payout first, then wrote it all down.”",
    playbookNounDescription:
      "A written record of what actually works: tried, dated, and kept here for anyone to read.",
    searchPlaceholder: "Search field notes, tools, M-Pesa, Starlink...",
    ctaPrimaryLabel: "Open the playbook",
    ctaPrimaryHref: "/insights",
    heroPrint: refPrint("kericho-from-above"),
    methodHeading: "Every insight carries the date it was last checked.",
    methodSummary:
      "Where a figure isn’t tested directly, we say so and link to its primary source. Older notes are re-checked or flagged so you never act on stale facts without knowing it.",
    methodPrint: refPrint("kisii-stonework"),
    insightsIntro:
      "Filter every published field note by topic or keyword—payments, AI workflows, automation, remote platforms, and verification checks.",
    insightsPrint: refPrint("kitengela-glass"),
    topicsIntro:
      "Six focused shelves, one for each practical part of working, automating, and getting paid online from Kenya.",
    startHereLead:
      "Sharp Boys Playbook is a written record of what actually works in AI, remote work, and automation from Kenya—tested, dated, and kept short on purpose.",
    startHereIntro:
      "If this is your first visit, read these foundational entries in order before you apply to a platform or pay for any tool.",
    startHereOrder: startHereSlugs.map((s) => ({
      _type: "reference",
      _key: key("sh"),
      _ref: `insight-${s}`,
    })),
    startHerePrint: refPrint("kisii-stonework"),
    aboutLead:
      "Sharp Boys Playbook is an independent field library written and checked from Nairobi.",
    aboutPrint: refPrint("sisal"),
    methodPagePrint: refPrint("lake-magadi"),
    notFoundPrint: refPrint("turkana-volcanic-stone"),
    artworkCreditHandle: "@MohaBiG",
    artworkCreditUrl: "https://x.com/MohaBiG",
    colophonNote: "Results vary; nothing here is financial advice.",
    xUrl: "https://x.com/sharpboysplaybook",
    githubUrl: "https://github.com/sharpboysplaybook",
    linkedinUrl: "https://linkedin.com/company/sharpboysplaybook",
    contactEmail: "hello@sharpboysplaybook.com",
    seoDefaultTitle:
      "Sharp Boys Playbook — What actually works in AI & remote work",
    seoDefaultDescription:
      "A written record of what actually works in AI, remote work, and automation for Kenyans. Tried, dated, and verified on the ground.",
  });

  await tx2.commit();

  const counts = await client.fetch(`{
    "imageAssets": count(*[_type == "sanity.imageAsset"]),
    "editorialPrints": count(*[_type == "editorialPrint"]),
    "topics": count(*[_type == "topic"]),
    "insights": count(*[_type == "insight"]),
    "siteSettings": count(*[_type == "siteSettings"])
  }`);
  console.log("Final Sanity counts:", counts);
}

main().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
