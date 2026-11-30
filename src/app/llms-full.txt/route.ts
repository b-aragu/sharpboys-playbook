import { fetchAllInsights, insightToMarkdownBody } from "@/lib/data";
import { formatDisplayDate, getSiteUrl, siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET() {
  const insights = await fetchAllInsights();

  const sections = insights.map((insight) => {
    const sourcesMd = insight.sources
      .map((s) => `- [${s.title}](${s.url})`)
      .join("\n");
    const faqMd = insight.faq?.length
      ? `\n### Common questions\n${insight.faq
          .map((f) => `**${f.question}**\n${f.answer}`)
          .join("\n\n")}`
      : "";

    return [
      `## ${insight.title}`,
      `URL: ${getSiteUrl(`/insights/${insight.slug}`)}`,
      `Topic: ${insight.topic.title}`,
      `Checked: ${formatDisplayDate(insight.lastChecked)}`,
      "",
      `**Takeaway:** ${insight.takeaway}`,
      "",
      insightToMarkdownBody(insight),
      faqMd,
      "",
      sourcesMd ? `### Sources\n${sourcesMd}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  });

  const doc = [
    `# ${siteConfig.name} — Full Text`,
    "",
    `> ${siteConfig.description}`,
    "",
    `Publisher: ${siteConfig.name} (${siteConfig.author.location})`,
    "",
    ...sections,
  ].join("\n\n---\n\n");

  return new Response(doc, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=3600",
      Vary: "Accept",
    },
  });
}
