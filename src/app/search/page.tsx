import { Suspense } from "react";
import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import InsightsExplorer, {
  InsightsIndexList,
} from "@/components/insights/InsightsExplorer";
import { fetchAllInsights, fetchAllTopics } from "@/lib/data";
import {
  insightToExplorerItem,
  searchInsightsAndTopics,
  topicsToExplorerItems,
} from "@/lib/search";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search all published entries on Sharp Boys Playbook by keyword, payment rail, tool, or topic.",
  alternates: {
    canonical: getSiteUrl("/search"),
  },
  robots: {
    index: false,
    follow: true,
  },
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string; topic?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const [{ q = "", topic = "" }, allInsights, allTopics] = await Promise.all([
    searchParams,
    fetchAllInsights(),
    fetchAllTopics(),
  ]);

  const items = allInsights.map(insightToExplorerItem);
  const topicItems = topicsToExplorerItems(allTopics, items);
  const { results, terms } = searchInsightsAndTopics(
    items,
    topicItems,
    q,
    topic
  );

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-reading py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Search" }]} />

          <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
            Directory Search &middot; {items.length} live entries
          </p>
          <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-4">
            Search the playbook
          </h1>
          <p className="font-serif text-lead text-muted mt-0 mb-10">
            Search across full guide text, section headings, FAQs, payment
            rails, tools, and topics.
          </p>

          <Suspense
            fallback={<InsightsIndexList results={results} terms={terms} />}
          >
            <InsightsExplorer
              items={items}
              topics={topicItems}
              basePath="/search"
              showTopicMatches
              placeholder="Search titles, full text, M-Pesa, Wise, tools..."
            />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
