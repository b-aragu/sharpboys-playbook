import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { getPrintSources } from "@/components/ui/TexturePrint";
import { fetchAllTopics, fetchSiteSettings, fetchTopicStats } from "@/lib/data";
import {
  formatDisplayDate,
  generateBreadcrumbJsonLd,
  generateCollectionPageJsonLd,
  generateOrganizationJsonLd,
  generateWebSiteJsonLd,
  getSiteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Topics",
  description:
    "Browse the six core areas of the Sharp Boys Playbook: AI videos, Remote work, Automation, Payments, Freelancing, and Scam watch.",
  alternates: {
    canonical: getSiteUrl("/topics"),
  },
  openGraph: {
    title: "Topics | Sharp Boys Playbook",
    description:
      "Browse the six core areas of the Sharp Boys Playbook: AI videos, Remote work, Automation, Payments, Freelancing, and Scam watch.",
    url: getSiteUrl("/topics"),
    type: "website",
  },
};

export default async function TopicsPage() {
  const [settings, allTopics] = await Promise.all([
    fetchSiteSettings(),
    fetchAllTopics(),
  ]);
  const topicStatsList = await Promise.all(
    allTopics.map((topic) => fetchTopicStats(topic.slug))
  );
  const statsBySlug = new Map(
    allTopics.map((topic, idx) => [topic.slug, topicStatsList[idx]])
  );

  return (
    <>
      <JsonLd
        data={[
          generateWebSiteJsonLd(),
          generateOrganizationJsonLd(),
          generateCollectionPageJsonLd({
            name: "Topics | Sharp Boys Playbook",
            description:
              "Six core shelves organizing checked Kenyan field notes by subject.",
            url: getSiteUrl("/topics"),
            items: allTopics.map((t) => ({
              name: t.title,
              url: getSiteUrl(`/topics/${t.slug}`),
              description: t.description,
            })),
          }),
          generateBreadcrumbJsonLd([
            { name: "Home", url: getSiteUrl("/") },
            { name: "Topics", url: getSiteUrl("/topics") },
          ]),
        ]}
      />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-main py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Topics" }]} />

          <div className="inspo-split pt-4">
            <div className="lab">
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
                Index &middot; {allTopics.length} themes
              </p>
              <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-4">
                Topics
              </h1>
              <p className="font-serif text-lead text-muted mt-0 mb-6 max-w-[26em]">
                {settings.topicsIntro}
              </p>
              <Link href="/insights" className="btn-action-secondary">
                <span>Search all insights</span>
                <span aria-hidden="true" className="nav-arrow">
                  &rarr;
                </span>
              </Link>
            </div>

            <div className="bod">
              <div className="border-t border-line">
                {allTopics.map((topic) => {
                  const thumb = getPrintSources(topic.print, topic.textureSlug);
                  const stats = statsBySlug.get(topic.slug) ?? {
                    count: 0,
                    lastChecked: null,
                  };
                  return (
                    <Link
                      key={topic.slug}
                      href={`/topics/${topic.slug}`}
                      className="topic-row-link"
                    >
                      {thumb && (
                        <picture className="flex-shrink-0">
                          {thumb.thumbAvifSrcSet && (
                            <source
                              type="image/avif"
                              srcSet={thumb.thumbAvifSrcSet}
                              sizes="72px"
                            />
                          )}
                          <source
                            type="image/webp"
                            srcSet={thumb.thumbWebpSrcSet}
                            sizes="72px"
                          />
                          <img
                            src={thumb.thumbFallbackSrc}
                            alt={thumb.alt}
                            width={72}
                            height={96}
                            loading="lazy"
                            className="topic-thumb"
                            style={{
                              objectPosition: thumb.objectPosition,
                              backgroundColor: thumb.averageColor,
                            }}
                          />
                        </picture>
                      )}
                      <span className="flex-1 min-w-0">
                        <span className="font-serif rt flex items-baseline justify-between gap-4 text-[26px] leading-[1.25] text-ink">
                          <span>{topic.title}</span>
                          <span
                            aria-hidden="true"
                            className="nav-arrow text-[18px] shrink-0 font-sans"
                          >
                            &rarr;
                          </span>
                        </span>
                        <span className="block mt-1 text-[15px] leading-[1.5] text-muted">
                          {topic.description}
                        </span>
                        <span className="block mt-1.5 text-[13px] text-muted">
                          {stats.count}{" "}
                          {stats.count === 1 ? "insight" : "insights"} &middot;{" "}
                          {stats.lastChecked ? (
                            <>
                              Checked{" "}
                              <time dateTime={stats.lastChecked}>
                                {formatDisplayDate(stats.lastChecked)}
                              </time>
                            </>
                          ) : (
                            "Unchecked"
                          )}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
