import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import TexturePrint from "@/components/ui/TexturePrint";
import Seal from "@/components/ui/Seal";
import HomeSearchInput from "@/components/home/HomeSearchInput";
import JsonLd from "@/components/seo/JsonLd";
import {
  fetchAllTopics,
  fetchLatestInsights,
  fetchMostRecentCheckDate,
  fetchTopicStats,
} from "@/lib/data";
import { getTextureBySlug, getThumbSrcSet } from "@/lib/textures";
import {
  formatDisplayDate,
  generateOrganizationJsonLd,
  generateWebSiteJsonLd,
  getSiteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Sharp Boys Playbook — What actually works in AI & remote work",
  description:
    "A written record of what actually works in AI, remote work, and automation for Kenyans. Tried, dated, and kept here for anyone to read.",
  alternates: {
    canonical: getSiteUrl("/"),
  },
  openGraph: {
    title: "Sharp Boys Playbook",
    description:
      "A written record of what actually works in AI, remote work, and automation for Kenyans.",
    url: getSiteUrl("/"),
    type: "website",
  },
};

export default async function HomePage() {
  const [latestInsights, allTopics, mostRecentCheck] = await Promise.all([
    fetchLatestInsights(5),
    fetchAllTopics(),
    fetchMostRecentCheckDate(),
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
        data={[generateWebSiteJsonLd(), generateOrganizationJsonLd()]}
      />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-main">
          {/* Hero: Kericho print (left 38%) + sharp boys dictionary entry (right) */}
          <section className="inspo-hero animate-enter">
            <div className="print">
              <TexturePrint
                slug="kericho-from-above"
                priority
                sizes="(max-width: 899px) 100vw, 38vw"
              />
            </div>

            <div className="entry">
              <h1 className="font-serif font-normal text-display text-ink m-0">
                sharp boys
              </h1>
              <p className="font-serif italic text-[22px] leading-[1.4] text-muted mt-6 mb-10">
                /ʃɑːp bɔɪz/ &nbsp;noun, plural, Kenyan slang
              </p>

              <ol className="font-serif m-0 pl-7 max-w-[34em] text-lead list-decimal">
                <li className="pl-2 mb-5">
                  People who{" "}
                  <span className="underline decoration-seal decoration-2 underline-offset-[7px]">
                    move smart
                  </span>
                  : they spot the opening before the crowd does, and test it
                  before they tell anyone.
                </li>
                <li className="pl-2 mb-5">
                  Kenyans who test what works in AI, remote work, and
                  automation on the ground, then write it down clearly.
                </li>
              </ol>

              <p className="font-serif italic text-[20px] leading-[1.5] text-muted max-w-[34em] mt-2 mb-10">
                &ldquo;Huyo ni sharp. He tested the payout first, then wrote it
                all down.&rdquo;
              </p>

              <div className="pt-6 mb-12 border-t border-line max-w-[34em]">
                <p className="m-0 mb-2 flex items-baseline gap-3">
                  <span className="font-serif text-[22px] text-ink">
                    playbook
                  </span>
                  <span className="font-sans text-small text-muted">noun</span>
                </p>
                <p className="font-serif text-[18px] leading-[1.6] text-muted m-0">
                  A written record of what actually works: tried, dated, and
                  kept here for anyone to read.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
                <Link href="/insights" className="btn-action">
                  <span>Open the playbook</span>
                  <span aria-hidden="true" className="nav-arrow">
                    &rarr;
                  </span>
                </Link>
                <HomeSearchInput />
              </div>
            </div>
          </section>

          {/* Latest Insights: Asymmetric split */}
          <section className="inspo-split" aria-labelledby="latest-heading">
            <div className="lab">
              <h2
                id="latest-heading"
                className="m-0 pt-4 text-small font-medium uppercase tracking-[0.06em] text-tea section-rule"
              >
                Latest ({latestInsights.length})
              </h2>
              <p className="font-serif text-[17px] leading-[1.5] text-muted mt-3 mb-0 max-w-[24em]">
                Recently checked guides, payment rails, and tools tested from
                Nairobi.
              </p>
            </div>

            <div className="bod">
              <div className="border-t border-line">
                {latestInsights.map((insight) => (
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
                    <span className="flex-[1_1_300px] min-w-0">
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

              <p className="mt-8 m-0">
                <Link href="/insights" className="btn-action-secondary">
                  <span>All insights</span>
                  <span aria-hidden="true" className="nav-arrow">
                    &rarr;
                  </span>
                </Link>
              </p>
            </div>
          </section>

          {/* Topics: Asymmetric split with 72x96 book-spine textures */}
          <section className="inspo-split" aria-labelledby="topics-heading">
            <div className="lab">
              <h2
                id="topics-heading"
                className="m-0 pt-4 text-small font-medium uppercase tracking-[0.06em] text-tea section-rule"
              >
                Topics ({allTopics.length})
              </h2>
              <p className="font-serif text-[17px] leading-[1.5] text-muted mt-3 mb-0 max-w-[24em]">
                Six shelves organizing every tool, workflow, and payout note.
              </p>
            </div>

            <div className="bod">
              <div className="border-t border-line">
                {allTopics.map((topic) => {
                  const texture = getTextureBySlug(topic.textureSlug);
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
                      {texture && (
                        <picture className="flex-shrink-0">
                          <source
                            type="image/avif"
                            srcSet={getThumbSrcSet(texture.slug, "avif")}
                            sizes="72px"
                          />
                          <source
                            type="image/webp"
                            srcSet={getThumbSrcSet(texture.slug, "webp")}
                            sizes="72px"
                          />
                          <img
                            src={`/textures/${texture.slug}-144.webp`}
                            alt={texture.alt}
                            width={72}
                            height={96}
                            loading="lazy"
                            className="topic-thumb"
                            style={{
                              objectPosition: texture.objectPosition,
                              backgroundColor: texture.averageColor,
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
          </section>

          {/* Verification / Method: Kisii Stonework split */}
          <section className="inspo-split" aria-labelledby="method-preview-heading">
            <div className="lab">
              <TexturePrint
                slug="kisii-stonework"
                sizes="(max-width: 899px) 100vw, 420px"
                className="max-w-[420px]"
              />
            </div>

            <div className="bod max-w-[34em]">
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
                Editorial Standard
              </p>
              <h2
                id="method-preview-heading"
                className="font-serif font-normal text-h1 text-ink mt-0 mb-6"
              >
                Every insight carries the date it was last checked.
              </h2>
              <p className="font-serif text-[20px] leading-[1.65] text-ink mt-0 mb-6">
                Where a figure isn&rsquo;t tested directly, we say so and link to
                its primary source. Older notes are re-checked or flagged so
                you never act on stale facts without knowing it.
              </p>
              <p className="mt-0 mb-8 flex items-center gap-2.5 text-[15px] text-muted">
                <Seal size="sm" decorative />
                <span>
                  Latest site check:{" "}
                  <time
                    dateTime={mostRecentCheck}
                    className="text-ink font-medium"
                  >
                    {formatDisplayDate(mostRecentCheck)}
                  </time>
                </span>
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/method" className="btn-action">
                  <span>How things are checked</span>
                  <span aria-hidden="true" className="nav-arrow">
                    &rarr;
                  </span>
                </Link>
                <Link href="/start-here" className="btn-action-secondary">
                  <span>Start here</span>
                  <span aria-hidden="true" className="nav-arrow">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
