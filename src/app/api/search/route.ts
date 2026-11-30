import { NextRequest, NextResponse } from "next/server";
import { fetchAllInsights, fetchAllTopics } from "@/lib/data";
import {
  insightToExplorerItem,
  searchInsightsAndTopics,
  topicsToExplorerItems,
} from "@/lib/search";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q") || "";
  const topic = searchParams.get("topic") || "";

  const [allInsights, allTopics] = await Promise.all([
    fetchAllInsights(),
    fetchAllTopics(),
  ]);

  const items = allInsights.map(insightToExplorerItem);
  const topicItems = topicsToExplorerItems(allTopics, items);
  const { results, matchingTopics } = searchInsightsAndTopics(
    items,
    topicItems,
    query,
    topic
  );

  return NextResponse.json(
    {
      query: query.trim(),
      topic,
      total: results.length,
      topics: matchingTopics.map((t) => ({
        slug: t.slug,
        title: t.title,
        description: t.description,
        count: t.count,
        url: getSiteUrl(`/topics/${t.slug}`),
      })),
      results: results.map(({ item, score, snippet, matchedInBody }) => ({
        slug: item.slug,
        title: item.title,
        takeaway: item.takeaway,
        snippet,
        matchedInBody,
        topic: {
          slug: item.topicSlug,
          title: item.topicTitle,
        },
        lastChecked: item.lastChecked,
        readingTime: item.readingTime,
        tags: item.tags,
        score,
        url: getSiteUrl(`/insights/${item.slug}`),
      })),
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}
