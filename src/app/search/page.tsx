import { Suspense } from "react";
import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import InsightsExplorer, {
  InsightsIndexList,
  type ExplorerInsightItem,
} from "@/components/insights/InsightsExplorer";
import { fetchAllInsights, fetchAllTopics } from "@/lib/data";
import { formatDisplayDate, getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Search",
  description: "Search all entries on Sharp Boys Playbook.",
  alternates: {
    canonical: getSiteUrl("/insights"),
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default async function SearchPage() {
  const [allInsights, allTopics] = await Promise.all([
    fetchAllInsights(),
    fetchAllTopics(),
  ]);

  const items: ExplorerInsightItem[] = allInsights.map((insight) => ({
    slug: insight.slug,
    title: insight.title,
    takeaway: insight.takeaway,
    topicSlug: insight.topic.slug,
    topicTitle: insight.topic.title,
    lastChecked: insight.lastChecked,
    lastCheckedLabel: formatDisplayDate(insight.lastChecked),
    tags: insight.tags,
  }));

  const topicItems = allTopics.map((t) => ({ slug: t.slug, title: t.title }));

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-reading py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Search" }]} />

          <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
            Directory Search
          </p>
          <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-4">
            Search the playbook
          </h1>
          <p className="font-serif text-lead text-muted mt-0 mb-10">
            Filter all field notes by keyword, payment rail, tool, or topic.
          </p>

          <Suspense fallback={<InsightsIndexList items={items} />}>
            <InsightsExplorer items={items} topics={topicItems} />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
