import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-static";
export const revalidate = 3600;

// Single crawler policy config so the owner can toggle training bots in one place.
const aiCrawlerAccess = {
  search: [
    "OAI-SearchBot",
    "ChatGPT-User",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Applebot",
  ],
  training: [
    "GPTBot",
    "ClaudeBot",
    "Google-Extended",
    "Applebot-Extended",
    "CCBot",
  ],
  allowTrainingBots: true,
};

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  const rules: MetadataRoute.Robots["rules"] = [
    {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/studio/"],
    },
    ...aiCrawlerAccess.search.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/api/", "/studio/"],
    })),
    ...aiCrawlerAccess.training.map((userAgent) => ({
      userAgent,
      ...(aiCrawlerAccess.allowTrainingBots
        ? { allow: "/", disallow: ["/api/", "/studio/"] }
        : { disallow: "/" }),
    })),
  ];

  return {
    rules,
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
