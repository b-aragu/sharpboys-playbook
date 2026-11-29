import type { MetadataRoute } from "next";
import {
  fetchAllInsights,
  fetchAllTopics,
  fetchMostRecentCheckDate,
  fetchTopicStats,
} from "@/lib/data";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [insights, topics, mostRecentCheck] = await Promise.all([
    fetchAllInsights(),
    fetchAllTopics(),
    fetchMostRecentCheckDate(),
  ]);
  const latestDate = new Date(mostRecentCheck);
  const topicStatsList = await Promise.all(
    topics.map((topic) => fetchTopicStats(topic.slug))
  );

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
      changeFrequency: "weekly",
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

  const topicRoutes: MetadataRoute.Sitemap = topics.map((topic, idx) => {
    const stats = topicStatsList[idx];
    return {
      url: getSiteUrl(`/topics/${topic.slug}`),
      lastModified: new Date(stats?.lastChecked || latestDate),
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  const insightRoutes: MetadataRoute.Sitemap = insights.map((insight) => ({
    url: getSiteUrl(`/insights/${insight.slug}`),
    lastModified: new Date(insight.lastChecked),
    changeFrequency: "monthly",
    priority: insight.featured ? 0.85 : 0.75,
  }));

  return [...staticRoutes, ...topicRoutes, ...insightRoutes];
}
