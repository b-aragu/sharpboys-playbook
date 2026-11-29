import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import TexturePrint from "@/components/ui/TexturePrint";
import Seal from "@/components/ui/Seal";
import JsonLd from "@/components/seo/JsonLd";
import {
  fetchAllInsights,
  fetchFeaturedInsights,
  fetchSiteSettings,
} from "@/lib/data";
import {
  formatDisplayDate,
  generateBreadcrumbJsonLd,
  generateCollectionPageJsonLd,
  generateOrganizationJsonLd,
  generateWebSiteJsonLd,
  getSiteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Start here",
  description:
    "New to the Sharp Boys Playbook? Read the core entries on remote work eligibility, AI tools on modest hardware, scam checks, and getting paid in Kenya.",
  alternates: {
    canonical: getSiteUrl("/start-here"),
  },
  openGraph: {
    title: "Start here | Sharp Boys Playbook",
    description:
      "Core entries on remote work eligibility, AI tools on modest hardware, scam checks, and getting paid in Kenya.",
    url: getSiteUrl("/start-here"),
    type: "website",
  },
};

export default async function StartHerePage() {
  const [settings, allInsights, fallbackFeatured] = await Promise.all([
    fetchSiteSettings(),
    fetchAllInsights(),
    fetchFeaturedInsights(),
  ]);
  const ordered = settings.startHereSlugs
    .map((slug) => allInsights.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const featured = ordered.length > 0 ? ordered : fallbackFeatured;

  return (
    <>
      <JsonLd
        data={[
          generateWebSiteJsonLd(),
          generateOrganizationJsonLd(),
          generateCollectionPageJsonLd({
            name: "Start here | Sharp Boys Playbook",
            description:
              "Five foundational Kenyan entries in recommended reading order.",
            url: getSiteUrl("/start-here"),
            items: featured.map((i) => ({
              name: i.title,
              url: getSiteUrl(`/insights/${i.slug}`),
              description: i.takeaway,
            })),
          }),
          generateBreadcrumbJsonLd([
            { name: "Home", url: getSiteUrl("/") },
            { name: "Start here", url: getSiteUrl("/start-here") },
          ]),
        ]}
      />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-main py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Start here" }]} />

          <div className="inspo-split pt-4">
            <aside className="lab lab-sticky">
              <TexturePrint
                slug="kisii-stonework"
                priority
                sizes="(max-width: 899px) 100vw, 38vw"
              />
            </aside>

            <div className="bod">
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
                Reading Order &middot; {featured.length} foundational guides
              </p>
              <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-4">
                Start here
              </h1>
              <p className="font-serif text-lead text-ink mt-0 mb-6 max-w-[34em]">
                Sharp Boys Playbook is a written record of what actually works
                in AI, remote work, and automation from Kenya—tested, dated, and
                kept short on purpose.
              </p>
              <p className="font-serif text-body text-muted mt-0 mb-12 max-w-[34em]">
                {settings.startHereIntro}
              </p>

              <h2 className="font-sans text-small font-medium uppercase tracking-[0.06em] text-tea mb-2 pt-4 section-rule">
                Core sequence
              </h2>
              <div className="border-t border-line">
                {featured.map((insight, index) => (
                  <Link
                    key={insight.slug}
                    href={`/insights/${insight.slug}`}
                    className="row-link"
                  >
                    <span className="flex-[0_0_120px] flex flex-col gap-1 text-small leading-[1.6] text-muted">
                      <span className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-seal">
                        Step {String(index + 1).padStart(2, "0")}
                      </span>
                      <time dateTime={insight.lastChecked}>
                        {formatDisplayDate(insight.lastChecked)}
                      </time>
                    </span>
                    <span className="flex-[1_1_280px] min-w-0">
                      <span className="font-serif rt flex items-baseline justify-between gap-4 text-[clamp(1.375rem,2.3cqi,1.75rem)] leading-[1.3] text-balance text-ink">
                        <span>{insight.title}</span>
                        <span
                          aria-hidden="true"
                          className="nav-arrow text-[18px] shrink-0 font-sans"
                        >
                          &rarr;
                        </span>
                      </span>
                      <span className="block mt-2 text-[16px] leading-[1.55] text-muted">
                        {insight.takeaway}
                      </span>
                      <span className="flex items-center gap-2 mt-3 text-[13px] text-muted">
                        <Seal size="xs" decorative />
                        <span>{insight.topic.title}</span>
                      </span>
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4 text-[16px]">
                <Link href="/topics" className="btn-action">
                  <span>Browse all topics</span>
                  <span aria-hidden="true" className="nav-arrow">
                    &rarr;
                  </span>
                </Link>
                <Link href="/method" className="btn-action-secondary">
                  <span>How entries are checked</span>
                  <span aria-hidden="true" className="nav-arrow">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
