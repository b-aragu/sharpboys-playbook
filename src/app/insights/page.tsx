import { Suspense } from "react";
import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import TexturePrint from "@/components/ui/TexturePrint";
import InsightsExplorer, {
  InsightsIndexList,
  type ExplorerInsightItem,
} from "@/components/insights/InsightsExplorer";
import JsonLd from "@/components/seo/JsonLd";
import { fetchAllInsights, fetchAllTopics } from "@/lib/data";
import {
  formatDisplayDate,
  generateBreadcrumbJsonLd,
  generateCollectionPageJsonLd,
  generateOrganizationJsonLd,
  generateWebSiteJsonLd,
  getSiteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Browse all checked insights on AI, remote work, automation, payments, freelancing, and scam watch from Kenya.",
  alternates: {
    canonical: getSiteUrl("/insights"),
  },
  openGraph: {
    title: "Insights | Sharp Boys Playbook",
    description:
      "Browse all checked insights on AI, remote work, automation, payments, freelancing, and scam watch from Kenya.",
    url: getSiteUrl("/insights"),
    type: "website",
  },
};

export default async function InsightsPage() {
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
      <JsonLd
        data={[
          generateWebSiteJsonLd(),
          generateOrganizationJsonLd(),
          generateCollectionPageJsonLd({
            name: "Insights Archive | Sharp Boys Playbook",
            description:
              "All verified field notes on AI tools, remote work, automation, and payouts in Kenya.",
            url: getSiteUrl("/insights"),
            items: allInsights.map((i) => ({
              name: i.title,
              url: getSiteUrl(`/insights/${i.slug}`),
              description: i.takeaway,
            })),
          }),
          generateBreadcrumbJsonLd([
            { name: "Home", url: getSiteUrl("/") },
            { name: "Insights", url: getSiteUrl("/insights") },
          ]),
        ]}
      />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-main py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Insights" }]} />

          <div className="inspo-split pt-4">
            <aside className="lab lab-sticky">
              <TexturePrint
                slug="kitengela-glass"
                priority
                sizes="(max-width: 899px) 100vw, 38vw"
              />
            </aside>

            <div className="bod">
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
                Archive &middot; {allInsights.length} checked entries
              </p>
              <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-4">
                Insights
              </h1>
              <p className="font-serif text-lead text-muted mt-0 mb-10 max-w-[34em]">
                Filter every published field note by topic or keyword—payments,
                AI workflows, automation, remote platforms, and verification
                checks.
              </p>

              <Suspense fallback={<InsightsIndexList items={items} />}>
                <InsightsExplorer items={items} topics={topicItems} />
              </Suspense>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
