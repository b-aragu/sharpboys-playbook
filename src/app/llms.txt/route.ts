import { fetchAllInsights, fetchAllTopics } from "@/lib/data";
import { formatDisplayDate, getSiteUrl, siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET() {
  const [topics, insights] = await Promise.all([
    fetchAllTopics(),
    fetchAllInsights(),
  ]);

  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `Published from ${siteConfig.author.location} by ${siteConfig.name}.`,
    "",
    "## Core pages",
    `- [Home](${getSiteUrl("/")})`,
    `- [All insights](${getSiteUrl("/insights")})`,
    `- [Topics](${getSiteUrl("/topics")})`,
    `- [Start here](${getSiteUrl("/start-here")})`,
    `- [About](${getSiteUrl("/about")})`,
    `- [Method](${getSiteUrl("/method")})`,
    `- [Full text for LLMs](${getSiteUrl("/llms-full.txt")})`,
    `- [RSS feed](${getSiteUrl("/feed.xml")})`,
    "",
    "## Topics",
    ...topics.map(
      (t) => `- [${t.title}](${getSiteUrl(`/topics/${t.slug}`)}): ${t.description}`
    ),
    "",
    "## Insights",
    ...insights.map(
      (i) =>
        `- [${i.title}](${getSiteUrl(`/insights/${i.slug}`)}) ([Markdown](${getSiteUrl(`/insights/${i.slug}.md`)})) — Checked ${formatDisplayDate(i.lastChecked)}: ${i.takeaway}`
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=3600",
      Vary: "Accept",
    },
  });
}
