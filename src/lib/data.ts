import { cache } from "react";
import type { PortableTextBlock } from "@portabletext/react";
import { client } from "@/sanity/lib/client";
import {
  INSIGHTS_QUERY,
  PRINTS_QUERY,
  SITE_SETTINGS_QUERY,
  TOPICS_QUERY,
} from "@/sanity/lib/queries";
import { insights as localInsights, stripHtmlToMarkdown } from "@/lib/insights";
import { topics as localTopics } from "@/lib/topics";
import { slugifyHeading } from "@/lib/site";
import type {
  EditorialPrint,
  Insight,
  SiteSettingsData,
  Topic,
} from "@/lib/types";

export const DEFAULT_SITE_SETTINGS: SiteSettingsData = {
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
  searchPlaceholder: "Search the playbook",
  ctaPrimaryLabel: "Open the playbook",
  ctaPrimaryHref: "/insights",
  methodHeading: "Every insight carries the date it was last checked.",
  methodSummary:
    "Where a figure isn’t tested directly, we say so and link to its primary source. Older notes are re-checked or flagged so you never act on stale facts without knowing it.",
  insightsIntro:
    "Filter every published field note by topic or keyword—payments, AI workflows, automation, remote platforms, and verification checks.",
  topicsIntro:
    "Six focused shelves, one for each practical part of working, automating, and getting paid online from Kenya.",
  startHereLead:
    "Sharp Boys Playbook is a written record of what actually works in AI, remote work, and automation from Kenya—tested, dated, and kept short on purpose.",
  startHereIntro:
    "If this is your first visit, read these foundational entries in order before you apply to a platform or pay for any tool.",
  startHereSlugs: [
    "how-to-find-legitimate-remote-jobs-kenya",
    "ai-video-creation-limited-hardware",
    "automate-repetitive-emails",
    "evaluate-online-opportunity-before-applying",
    "how-money-reaches-kenya-sample-guide",
  ],
  aboutLead:
    "Sharp Boys Playbook is an independent field library written and checked from Nairobi.",
  artworkCreditHandle: "@MohaBiG",
  artworkCreditUrl: "https://x.com/MohaBiG",
  colophonNote: "Results vary; nothing here is financial advice.",
  xUrl: "https://x.com/sharpboysplaybook",
  githubUrl: "https://github.com/sharpboysplaybook",
  linkedinUrl: "https://linkedin.com/company/sharpboysplaybook",
  contactEmail: "hello@sharpboysplaybook.com",
  seoDefaultTitle: "Sharp Boys Playbook — What actually works in AI & remote work",
  seoDefaultDescription:
    "A written record of what actually works in AI, remote work, and automation for Kenyans. Tried, dated, and verified on the ground.",
};

interface RawSanityInsight {
  slug?: string | null;
  title?: string | null;
  takeaway?: string | null;
  body?: PortableTextBlock[] | null;
  topic?: (Topic & { print?: EditorialPrint | null }) | null;
  publishedAt?: string | null;
  lastChecked?: string | null;
  _updatedAt?: string | null;
  readingTime?: number | string | null;
  textureOverride?: string | null;
  coverPrint?: EditorialPrint | null;
  tweetUrl?: string | null;
  sources?: Insight["sources"] | null;
  faq?: Insight["faq"] | null;
  relatedSlugs?: (string | null)[] | null;
  tags?: string[] | null;
  status?: Insight["status"] | null;
  featured?: boolean | null;
  isPlaceholder?: boolean | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

function portableTextToPlainMarkdown(blocks: PortableTextBlock[]): string {
  const lines: string[] = [];

  for (const rawBlock of blocks) {
    const block = rawBlock as unknown as Record<string, unknown>;
    if (block._type === "block") {
      const style = typeof block.style === "string" ? block.style : "normal";
      const listItem = typeof block.listItem === "string" ? block.listItem : undefined;
      const children = Array.isArray(block.children)
        ? (block.children as { text?: string }[])
        : [];
      const text = children.map((c) => c.text ?? "").join("").trim();
      if (!text) continue;

      if (style === "h2") {
        lines.push(`\n## ${text}\n`);
      } else if (style === "h3") {
        lines.push(`\n### ${text}\n`);
      } else if (style === "blockquote") {
        lines.push(`> ${text}\n`);
      } else if (listItem === "bullet") {
        lines.push(`- ${text}`);
      } else if (listItem === "number") {
        lines.push(`1. ${text}`);
      } else {
        lines.push(`${text}\n`);
      }
    } else if (block._type === "callout") {
      const content = Array.isArray(block.content)
        ? portableTextToPlainMarkdown(block.content as PortableTextBlock[])
        : String(block.text ?? "");
      if (content.trim()) {
        lines.push(`\n> ${content.trim().replace(/\n+/g, "\n> ")}\n`);
      }
    } else if (block._type === "codeBlock") {
      const code = String(block.code ?? "");
      lines.push(`\n\`\`\`\n${code}\n\`\`\`\n`);
    } else if (block._type === "videoEmbed") {
      const caption = typeof block.caption === "string" ? block.caption : "Embedded clip";
      const src =
        typeof block.sourceUrl === "string"
          ? block.sourceUrl
          : typeof block.resolvedVideoUrl === "string"
            ? block.resolvedVideoUrl
            : "";
      lines.push(src ? `\n[Video: ${caption}](${src})\n` : `\n[Video: ${caption}]\n`);
    } else if (block._type === "dataTable") {
      const headers = Array.isArray(block.headers) ? (block.headers as string[]) : [];
      const rows = Array.isArray(block.rows)
        ? (block.rows as { cells?: string[] }[])
        : [];
      if (headers.length > 0) {
        lines.push(`| ${headers.join(" | ")} |`);
        lines.push(`| ${headers.map(() => "---").join(" | ")} |`);
      }
      for (const row of rows) {
        if (row.cells && row.cells.length > 0) {
          lines.push(`| ${row.cells.join(" | ")} |`);
        }
      }
      lines.push("");
    }
  }

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function insightToMarkdownBody(insight: Insight): string {
  if (insight.body && insight.body.length > 0) {
    return portableTextToPlainMarkdown(insight.body);
  }
  return stripHtmlToMarkdown(insight.content);
}

export function extractInsightHeadings(
  insight: Insight
): { id: string; text: string }[] {
  const headings: { id: string; text: string }[] = [];
  const seen = new Set<string>();

  const pushHeading = (rawText: string) => {
    const text = rawText.replace(/\s+/g, " ").trim();
    if (!text) return;
    const id = slugifyHeading(text);
    if (!id || seen.has(id)) return;
    seen.add(id);
    headings.push({ id, text });
  };

  if (insight.body && insight.body.length > 0) {
    for (const rawBlock of insight.body) {
      const block = rawBlock as unknown as Record<string, unknown>;
      if (block._type === "block" && block.style === "h2") {
        const children = Array.isArray(block.children)
          ? (block.children as { text?: string }[])
          : [];
        pushHeading(children.map((c) => c.text ?? "").join(""));
      }
    }
  } else if (insight.content) {
    for (const match of insight.content.matchAll(/<h2>([\s\S]*?)<\/h2>/gi)) {
      pushHeading(match[1].replace(/<[^>]+>/g, ""));
    }
  }

  return headings;
}

function normalizeSanityInsight(raw: RawSanityInsight): Insight | null {
  if (!raw.slug || !raw.title || !raw.topic?.slug) return null;
  const fallback = localInsights.find((item) => item.slug === raw.slug);
  const body = Array.isArray(raw.body) ? raw.body : undefined;
  const readingTime =
    raw.readingTime !== undefined && raw.readingTime !== null
      ? String(raw.readingTime)
      : fallback?.readingTime || "5";

  return {
    slug: raw.slug,
    title: raw.title,
    takeaway: raw.takeaway || fallback?.takeaway || "",
    content: fallback?.content || "",
    body,
    topic: {
      slug: raw.topic.slug,
      title: raw.topic.title,
      description: raw.topic.description,
      textureSlug: raw.topic.textureSlug || raw.topic.print?.slug || "ngong-wind",
      order: raw.topic.order ?? 1,
      print: raw.topic.print || undefined,
    },
    publishedAt:
      raw.publishedAt ||
      raw._updatedAt?.slice(0, 10) ||
      fallback?.publishedAt ||
      "2025-01-01",
    lastChecked:
      raw.lastChecked ||
      raw.publishedAt ||
      raw._updatedAt?.slice(0, 10) ||
      fallback?.lastChecked ||
      "2025-01-01",
    readingTime,
    textureOverride: raw.textureOverride || raw.coverPrint?.slug || undefined,
    coverPrint: raw.coverPrint || undefined,
    tweetUrl: raw.tweetUrl || undefined,
    sources: Array.isArray(raw.sources)
      ? raw.sources.map((s) => ({
          title: s.title,
          url: s.url,
          type: s.type || "reference",
          ...(s.date ? { date: s.date } : {}),
        }))
      : [],
    faq: Array.isArray(raw.faq) && raw.faq.length > 0 ? raw.faq : undefined,
    relatedSlugs: Array.isArray(raw.relatedSlugs)
      ? raw.relatedSlugs.filter(
          (s): s is string => typeof s === "string" && s.length > 0
        )
      : [],
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    status: raw.status || "published",
    featured: Boolean(raw.featured),
    isPlaceholder: Boolean(raw.isPlaceholder),
    seoTitle: raw.seoTitle || undefined,
    seoDescription: raw.seoDescription || undefined,
  };
}

export const fetchAllPrints = cache(async (): Promise<EditorialPrint[]> => {
  if (!client) return [];

  try {
    const data = await client.fetch<EditorialPrint[] | null>(
      PRINTS_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["editorialPrints"] } }
    );
    return Array.isArray(data) ? data.filter((p) => Boolean(p?.slug)) : [];
  } catch (err) {
    console.warn("Sanity fetchAllPrints fallback:", err);
    return [];
  }
});

export const fetchSiteSettings = cache(async (): Promise<SiteSettingsData> => {
  if (!client) return DEFAULT_SITE_SETTINGS;

  try {
    const data = await client.fetch<Partial<SiteSettingsData> | null>(
      SITE_SETTINGS_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["siteSettings", "editorialPrints"] } }
    );
    if (!data) return DEFAULT_SITE_SETTINGS;
    return {
      ...DEFAULT_SITE_SETTINGS,
      ...Object.fromEntries(
        Object.entries(data).filter(
          ([, value]) => value !== null && value !== undefined && value !== ""
        )
      ),
      startHereSlugs:
        Array.isArray(data.startHereSlugs) && data.startHereSlugs.length > 0
          ? data.startHereSlugs
          : DEFAULT_SITE_SETTINGS.startHereSlugs,
    };
  } catch (err) {
    console.warn("Sanity fetchSiteSettings fallback:", err);
    return DEFAULT_SITE_SETTINGS;
  }
});

export const fetchAllTopics = cache(async (): Promise<Topic[]> => {
  if (client) {
    try {
      const data = await client.fetch<Topic[] | null>(
        TOPICS_QUERY,
        {},
        { next: { revalidate: 3600, tags: ["topics", "editorialPrints"] } }
      );
      if (Array.isArray(data) && data.length > 0) {
        return [...data]
          .map((t) => ({
            ...t,
            textureSlug: t.textureSlug || t.print?.slug || "ngong-wind",
          }))
          .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
      }
    } catch (err) {
      console.warn("Sanity fetchAllTopics fallback:", err);
    }
  }

  return [...localTopics].sort((a, b) => a.order - b.order);
});

export async function fetchTopic(slug: string): Promise<Topic | undefined> {
  const all = await fetchAllTopics();
  return all.find((t) => t.slug === slug);
}

export const fetchAllInsights = cache(async (): Promise<Insight[]> => {
  if (client) {
    try {
      const rows = await client.fetch<RawSanityInsight[] | null>(
        INSIGHTS_QUERY,
        {},
        {
          next: {
            revalidate: 3600,
            tags: ["insights", "topics", "editorialPrints"],
          },
        }
      );
      if (Array.isArray(rows) && rows.length > 0) {
        const normalized = rows
          .map(normalizeSanityInsight)
          .filter((item): item is Insight => item !== null);
        if (normalized.length > 0) {
          return normalized.sort(
            (a, b) =>
              new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
          );
        }
      }
    } catch (err) {
      console.warn("Sanity fetchAllInsights fallback:", err);
    }
  }

  return localInsights
    .filter((i) => i.status === "published")
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
});

export async function fetchInsight(slug: string): Promise<Insight | undefined> {
  const all = await fetchAllInsights();
  return all.find((i) => i.slug === slug);
}

export async function fetchLatestInsights(limit = 6): Promise<Insight[]> {
  const all = await fetchAllInsights();
  return all.slice(0, limit);
}

export async function fetchFeaturedInsights(): Promise<Insight[]> {
  const all = await fetchAllInsights();
  return all.filter((i) => i.featured);
}

export async function fetchInsightsByTopic(topicSlug: string): Promise<Insight[]> {
  const all = await fetchAllInsights();
  return all.filter((i) => i.topic.slug === topicSlug);
}

export async function fetchTopicStats(
  topicSlug: string
): Promise<{ count: number; lastChecked: string | null }> {
  const list = await fetchInsightsByTopic(topicSlug);
  const dates = list
    .map((i) => i.lastChecked)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  return {
    count: list.length,
    lastChecked: dates[0] || null,
  };
}

export async function fetchMostRecentCheckDate(): Promise<string> {
  const all = await fetchAllInsights();
  const dates = all
    .map((i) => i.lastChecked)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  return dates[0] || "2025-01-20";
}

export async function fetchRelatedInsights(
  currentSlug: string,
  limit = 3
): Promise<Insight[]> {
  const all = await fetchAllInsights();
  const current = all.find((i) => i.slug === currentSlug);
  if (!current) return [];

  const explicit = current.relatedSlugs
    .map((slug) => all.find((i) => i.slug === slug))
    .filter((i): i is Insight => Boolean(i && i.slug !== currentSlug));

  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  const sameTopic = all.filter(
    (i) =>
      i.topic.slug === current.topic.slug &&
      i.slug !== currentSlug &&
      !explicit.some((e) => e.slug === i.slug)
  );

  return [...explicit, ...sameTopic].slice(0, limit);
}
