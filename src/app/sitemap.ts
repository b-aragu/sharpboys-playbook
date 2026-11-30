import type { MetadataRoute } from "next";
import { fetchAllInsights, fetchAllTopics } from "@/lib/data";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

function safeDate(value?: string | Date | null, fallback = new Date("2026-11-30")): Date {
  if (!value) return fallback;
  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [insights, topics] = await Promise.all([
    fetchAllInsights(),
    fetchAllTopics(),
  ]);

  const sortedInsightDates = insights
    .map((insight) => safeDate(insight.lastChecked || insight.publishedAt))
    .sort((a, b) => b.getTime() - a.getTime());
  const latestDate = sortedInsightDates[0] || new Date("2026-11-30");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: getSiteUrl("/"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 1,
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

  const topicRoutes: MetadataRoute.Sitemap = topics.map((topic) => {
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

  const insightRoutes: MetadataRoute.Sitemap = insights.map((insight) => ({
    url: getSiteUrl(`/insights/${insight.slug}`),
    lastModified: safeDate(insight.lastChecked || insight.publishedAt, latestDate),
    changeFrequency: "weekly",
    priority: insight.featured ? 0.85 : 0.75,
  }));

  return [...staticRoutes, ...topicRoutes, ...insightRoutes];
}
