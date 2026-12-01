import type { Insight, Topic } from "@/lib/types";
import { fetchAllInsights, fetchAllTopics } from "@/lib/data";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-static";
export const revalidate = 3600;

const SANITY_FETCH_TIMEOUT_MS = 8000;

async function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

type ChangeFrequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

interface SitemapEntry {
  url: string;
  lastModified: Date;
  changeFrequency: ChangeFrequency;
  priority: number;
}

function safeDate(
  value?: string | Date | null,
  fallback = new Date("2026-11-30")
): Date {
  if (!value) return fallback;
  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function renderEntry(entry: SitemapEntry): string {
  return [
    "  <url>",
    `    <loc>${escapeXml(entry.url)}</loc>`,
    `    <lastmod>${entry.lastModified.toISOString()}</lastmod>`,
    `    <changefreq>${entry.changeFrequency}</changefreq>`,
    `    <priority>${entry.priority.toFixed(2).replace(/\.?0+$/, (m) => (m === ".00" ? ".0" : m))}</priority>`,
    "  </url>",
  ].join("\n");
}

export async function GET() {
  let insights: Insight[] = [];
  let topics: Topic[] = [];

  try {
    [insights, topics] = await withTimeout(
      Promise.all([fetchAllInsights(), fetchAllTopics()]),
      SANITY_FETCH_TIMEOUT_MS,
      "sitemap Sanity fetch"
    );
  } catch (err) {
    console.warn("Sitemap fallback to static routes due to data fetch issue:", err);
  }

  const sortedInsightDates = insights
    .map((insight) => safeDate(insight.lastChecked || insight.publishedAt))
    .sort((a, b) => b.getTime() - a.getTime());
  const latestDate = sortedInsightDates[0] || new Date("2026-11-30");

  const staticRoutes: SitemapEntry[] = [
    {
      url: getSiteUrl("/"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: getSiteUrl("/insights"),
      lastModified: latestDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getSiteUrl("/topics"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: getSiteUrl("/start-here"),
      lastModified: latestDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: getSiteUrl("/about"),
      lastModified: latestDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: getSiteUrl("/method"),
      lastModified: latestDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: getSiteUrl("/contact"),
      lastModified: latestDate,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: getSiteUrl("/privacy"),
      lastModified: new Date("2026-11-29"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: getSiteUrl("/disclaimer"),
      lastModified: new Date("2026-11-29"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const topicRoutes: SitemapEntry[] = topics.map((topic) => {
    const topicLatest = insights
      .filter((i) => i.topic.slug === topic.slug)
      .map((i) => safeDate(i.lastChecked || i.publishedAt))
      .sort((a, b) => b.getTime() - a.getTime())[0];

    return {
      url: getSiteUrl(`/topics/${topic.slug}`),
      lastModified: topicLatest || latestDate,
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  const insightRoutes: SitemapEntry[] = insights.map((insight) => ({
    url: getSiteUrl(`/insights/${insight.slug}`),
    lastModified: safeDate(insight.lastChecked || insight.publishedAt, latestDate),
    changeFrequency: "weekly",
    priority: insight.featured ? 0.85 : 0.75,
  }));

  const entries = [...staticRoutes, ...topicRoutes, ...insightRoutes];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(renderEntry),
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Content-Length": String(Buffer.byteLength(xml, "utf-8")),
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
