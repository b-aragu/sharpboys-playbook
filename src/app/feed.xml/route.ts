import { fetchAllInsights, insightToMarkdownBody } from "@/lib/data";
import { getSiteUrl, siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const insights = await fetchAllInsights();
  const feedUrl = getSiteUrl("/feed.xml");
  const siteUrl = getSiteUrl("/");

  const items = insights
    .map((insight) => {
      const link = getSiteUrl(`/insights/${insight.slug}`);
      const pubDate = new Date(insight.publishedAt).toUTCString();
      const rawBody =
        insight.content ||
        `<p>${escapeXml(insightToMarkdownBody(insight)).replace(/\n/g, "<br/>")}</p>`;
      const bodyHtml = `<p><strong>${escapeXml(insight.takeaway)}</strong></p>${rawBody}`;
      return `
    <item>
      <title>${escapeXml(insight.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(insight.topic.title)}</category>
      <description><![CDATA[${bodyHtml}]]></description>
    </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)}</title>
    <link>${escapeXml(siteUrl)}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>en-KE</language>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=3600",
    },
  });
}
