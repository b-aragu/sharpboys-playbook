import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import TexturePrint from "@/components/ui/TexturePrint";
import Seal from "@/components/ui/Seal";
import JsonLd from "@/components/seo/JsonLd";
import {
  fetchAllTopics,
  fetchInsightsByTopic,
  fetchTopic,
} from "@/lib/data";
import {
  formatDisplayDate,
  generateBreadcrumbJsonLd,
  generateCollectionPageJsonLd,
  generateOrganizationJsonLd,
  generateWebSiteJsonLd,
  getSiteUrl,
} from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const allTopics = await fetchAllTopics();
  return allTopics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const topic = await fetchTopic(slug);

  if (!topic) {
    return { title: "Not found" };
  }

  const url = getSiteUrl(`/topics/${slug}`);

  return {
    title: topic.title,
    description: topic.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${topic.title} | Sharp Boys Playbook`,
      description: topic.description,
      url,
      type: "website",
    },
  };
}

export default async function TopicPage({ params }: Props) {
  const { slug } = await params;
  const topic = await fetchTopic(slug);

  if (!topic) {
    notFound();
  }

  const topicInsights = await fetchInsightsByTopic(slug);
  const url = getSiteUrl(`/topics/${slug}`);

  return (
    <>
      <JsonLd
        data={[
          generateWebSiteJsonLd(),
          generateOrganizationJsonLd(),
          generateCollectionPageJsonLd({
            name: `${topic.title} | Sharp Boys Playbook`,
            description: topic.description,
            url,
            items: topicInsights.map((i) => ({
              name: i.title,
              url: getSiteUrl(`/insights/${i.slug}`),
              description: i.takeaway,
            })),
          }),
          generateBreadcrumbJsonLd([
            { name: "Home", url: getSiteUrl("/") },
            { name: "Topics", url: getSiteUrl("/topics") },
            { name: topic.title, url },
          ]),
        ]}
      />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-main py-10 md:py-16">
          <Breadcrumbs
            items={[
              { label: "Topics", href: "/topics" },
              { label: topic.title },
            ]}
          />

          <div className="inspo-split pt-4">
            <aside className="lab lab-sticky">
              <TexturePrint
                slug={topic.textureSlug}
                print={topic.print}
                priority
                sizes="(max-width: 899px) 100vw, 38vw"
              />
            </aside>

            <div className="bod">
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
                Topic Shelf &middot; {topicInsights.length}{" "}
                {topicInsights.length === 1 ? "entry" : "entries"}
              </p>
              <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-4">
                {topic.title}
              </h1>
              <p className="font-serif text-lead text-muted mt-0 mb-10 max-w-[34em]">
                {topic.description}
              </p>

              {topicInsights.length > 0 ? (
                <div className="border-t border-line">
                  {topicInsights.map((insight) => (
                    <Link
                      key={insight.slug}
                      href={`/insights/${insight.slug}`}
                      className="row-link"
                    >
                      <time
                        dateTime={insight.lastChecked}
                        className="flex-[0_0_120px] text-small leading-[1.8] text-muted"
                      >
                        {formatDisplayDate(insight.lastChecked)}
                      </time>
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
                          <span>{insight.readingTime} min read</span>
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="py-10 font-serif text-lead text-muted border-t border-line">
                  No insights published under this topic yet.
                </p>
              )}

              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/topics" className="btn-action-secondary">
                  <span>All topics</span>
                  <span aria-hidden="true" className="nav-arrow">
                    &rarr;
                  </span>
                </Link>
                <Link href="/insights" className="btn-action-secondary">
                  <span>All insights</span>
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
