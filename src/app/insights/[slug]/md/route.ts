import { fetchInsight, insightToMarkdownBody } from "@/lib/data";
import { formatDisplayDate, getSiteUrl, siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, { params }: Props) {
  const { slug } = await params;
  const insight = await fetchInsight(slug);

  if (!insight) {
    return new Response("Not found", { status: 404 });
  }

  const lines = [
    `# ${insight.title}`,
    "",
    `- URL: ${getSiteUrl(`/insights/${insight.slug}`)}`,
    `- Topic: ${insight.topic.title}`,
    `- Publisher: ${siteConfig.name}`,
    `- Published: ${formatDisplayDate(insight.publishedAt)}`,
    `- Checked: ${formatDisplayDate(insight.lastChecked)}`,
    "",
    `> ${insight.takeaway}`,
    "",
    insightToMarkdownBody(insight),
  ];

  if (insight.faq && insight.faq.length > 0) {
    lines.push("", "## Common questions");
    for (const item of insight.faq) {
      lines.push("", `### ${item.question}`, item.answer);
    }
  }

  if (insight.sources.length > 0) {
    lines.push("", "## Sources");
    for (const source of insight.sources) {
      lines.push(`- [${source.title}](${source.url})`);
    }
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=3600",
      Vary: "Accept",
    },
  });
}
