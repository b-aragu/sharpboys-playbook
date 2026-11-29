import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Seal from "@/components/ui/Seal";
import TexturePrint from "@/components/ui/TexturePrint";
import ArticleContent from "@/components/article/ArticleContent";
import ArticleSources from "@/components/article/ArticleSources";
import HelpfulButton from "@/components/article/HelpfulButton";
import ShareControls from "@/components/article/ShareControls";
import RelatedInsights from "@/components/article/RelatedInsights";
import JsonLd from "@/components/seo/JsonLd";
import {
  extractInsightHeadings,
  fetchAllInsights,
  fetchInsight,
  fetchRelatedInsights,
} from "@/lib/data";
import {
  formatDisplayDate,
  generateArticleJsonLd,
  generateBreadcrumbJsonLd,
  generateFaqJsonLd,
  getSiteUrl,
} from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const insights = await fetchAllInsights();
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = await fetchInsight(slug);

  if (!insight) {
    return { title: "Not found" };
  }

  const url = getSiteUrl(`/insights/${slug}`);
  const ogImageUrl = getSiteUrl(`/insights/${slug}/opengraph-image`);
  const title = insight.seoTitle || insight.title;
  const description = (insight.seoDescription || insight.takeaway).slice(
    0,
    155
  );

  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: {
        "text/markdown": getSiteUrl(`/insights/${slug}.md`),
      },
    },
    openGraph: {
      title,
      description,
      type: "article",
      url,
      publishedTime: insight.publishedAt,
      modifiedTime: insight.lastChecked,
      section: insight.topic.title,
      tags: insight.tags,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: insight.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const insight = await fetchInsight(slug);

  if (!insight) {
    notFound();
  }

  const relatedInsights = await fetchRelatedInsights(slug, 2);
  const headings = extractInsightHeadings(insight);
  const url = getSiteUrl(`/insights/${slug}`);
  const textureSlug = insight.textureOverride || insight.topic.textureSlug;
  const readingMinutes = Number.parseInt(insight.readingTime, 10) || 5;

  const jsonLdPayloads: unknown[] = [
    generateArticleJsonLd({
      title: insight.title,
      description: insight.takeaway,
      url,
      image: getSiteUrl(`/insights/${slug}/opengraph-image`),
      publishedAt: insight.publishedAt,
      lastChecked: insight.lastChecked,
      section: insight.topic.title,
      tags: insight.tags,
      readingMinutes,
    }),
    generateBreadcrumbJsonLd([
      { name: "Home", url: getSiteUrl("/") },
      { name: "Insights", url: getSiteUrl("/insights") },
      {
        name: insight.topic.title,
        url: getSiteUrl(`/topics/${insight.topic.slug}`),
      },
      { name: insight.title, url },
    ]),
  ];

  if (insight.faq && insight.faq.length > 0) {
    jsonLdPayloads.push(generateFaqJsonLd(insight.faq));
  }

  return (
    <>
      <JsonLd data={jsonLdPayloads} />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-main py-10 md:py-16">
          <Breadcrumbs
            items={[
              { label: "Insights", href: "/insights" },
              {
                label: insight.topic.title,
                href: `/topics/${insight.topic.slug}`,
              },
              { label: insight.title },
            ]}
          />

          <div className="inspo-split pt-4">
            {/* Left sticky Field Brief & Table of Contents */}
            <aside className="lab lab-sticky space-y-6">
              <div className="border border-line bg-paper-deep/65 p-5 border-t-2 border-t-tea">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-line">
                  <span className="inline-flex items-center gap-2 font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-ink">
                    <Seal size="sm" decorative />
                    <span>Field Brief</span>
                  </span>
                  <span className="border border-tea/40 bg-paper px-2 py-0.5 font-sans text-[11px] font-medium text-tea">
                    {insight.isPlaceholder ? "Seed guide" : "Kenya checked"}
                  </span>
                </div>

                <dl className="m-0 divide-y divide-line text-small font-sans">
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-muted">Topic</dt>
                    <dd className="m-0 font-medium text-ink text-right">
                      <Link
                        href={`/topics/${insight.topic.slug}`}
                        className="underline decoration-ochre/70 underline-offset-4 hover:text-seal"
                      >
                        {insight.topic.title}
                      </Link>
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-muted">Checked</dt>
                    <dd className="m-0 font-medium text-ink">
                      <time dateTime={insight.lastChecked}>
                        {formatDisplayDate(insight.lastChecked)}
                      </time>
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-muted">Published</dt>
                    <dd className="m-0 text-ink">
                      <time dateTime={insight.publishedAt}>
                        {formatDisplayDate(insight.publishedAt)}
                      </time>
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-muted">Read time</dt>
                    <dd className="m-0 text-ink">{insight.readingTime} min</dd>
                  </div>
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-muted">Sources</dt>
                    <dd className="m-0 text-ink">
                      {insight.sources.length} verified
                    </dd>
                  </div>
                </dl>

                {headings.length > 0 && (
                  <nav
                    aria-label="In this note"
                    className="mt-5 pt-4 border-t border-line"
                  >
                    <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
                      In this note
                    </p>
                    <ul className="m-0 p-0 list-none space-y-1.5 text-small font-sans">
                      {headings.map((h) => (
                        <li key={h.id}>
                          <a
                            href={`#${h.id}`}
                            className="flex items-start gap-2 py-1 text-ink/90 hover:text-seal transition-colors"
                          >
                            <span
                              aria-hidden="true"
                              className="text-ochre shrink-0 mt-0.5"
                            >
                              &rarr;
                            </span>
                            <span>{h.text}</span>
                          </a>
                        </li>
                      ))}
                      {insight.faq && insight.faq.length > 0 && (
                        <li>
                          <a
                            href="#faq-heading"
                            className="flex items-start gap-2 py-1 text-muted hover:text-seal transition-colors"
                          >
                            <span
                              aria-hidden="true"
                              className="text-ochre shrink-0 mt-0.5"
                            >
                              &rarr;
                            </span>
                            <span>Common questions</span>
                          </a>
                        </li>
                      )}
                      {insight.sources.length > 0 && (
                        <li>
                          <a
                            href="#sources-heading"
                            className="flex items-start gap-2 py-1 text-muted hover:text-seal transition-colors"
                          >
                            <span
                              aria-hidden="true"
                              className="text-ochre shrink-0 mt-0.5"
                            >
                              &rarr;
                            </span>
                            <span>Verified sources</span>
                          </a>
                        </li>
                      )}
                    </ul>
                  </nav>
                )}

                <div className="mt-5 pt-4 border-t border-line flex flex-wrap gap-2">
                  <Link
                    href={`/insights/${insight.slug}.md`}
                    className="btn-chip text-[12px] py-1.5 px-3 min-h-[38px]"
                  >
                    Plain Markdown (.md)
                  </Link>
                  <Link
                    href="/method"
                    className="btn-chip text-[12px] py-1.5 px-3 min-h-[38px] text-muted"
                  >
                    How we verify
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Article Column */}
            <article className="bod max-w-[65ch]">
              <header className="mb-10">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <Link
                    href={`/topics/${insight.topic.slug}`}
                    className="btn-chip py-1 px-3 min-h-[34px] text-[12px] uppercase tracking-[0.06em] text-tea border-tea/40 bg-paper-deep/60"
                  >
                    {insight.topic.title}
                  </Link>
                  <span className="font-sans text-small text-muted">
                    Checked{" "}
                    <time
                      dateTime={insight.lastChecked}
                      className="text-ink font-medium"
                    >
                      {formatDisplayDate(insight.lastChecked)}
                    </time>
                  </span>
                </div>

                <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-6">
                  {insight.title}
                </h1>

                {/* Framed Direct Answer / Key Takeaway box (human + AEO/GEO) */}
                <div className="takeaway-box border border-line border-l-4 border-l-seal bg-paper-deep/75 p-5 md:p-6 mb-8">
                  <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-seal m-0 mb-2">
                    Key takeaway
                  </p>
                  <p className="font-serif text-lead text-ink m-0">
                    {insight.takeaway}
                  </p>
                </div>

                {insight.isPlaceholder && (
                  <p className="font-sans text-[13px] text-ink border border-line border-l-4 border-l-ochre bg-paper-deep/45 px-4 py-3 mb-8">
                    <strong>Editorial note:</strong> Seed reference template
                    stored in Sanity Studio and scheduled for full Kenyan
                    field-check expansion.
                  </p>
                )}

                {/* Slim 21/9 topic print banner */}
                <TexturePrint
                  slug={textureSlug}
                  print={insight.coverPrint || insight.topic.print}
                  variant="banner"
                  priority
                  sizes="(max-width: 899px) 100vw, 650px"
                  captionPrefix={insight.topic.title}
                />
              </header>

              <ArticleContent content={insight.content} body={insight.body} />

              {/* Visible FAQ section (uncollapsed cards, mirrored in FAQPage JSON-LD) */}
              {insight.faq && insight.faq.length > 0 && (
                <section
                  className="mt-14 pt-8 section-rule"
                  aria-labelledby="faq-heading"
                >
                  <h2
                    id="faq-heading"
                    className="font-sans text-small font-medium uppercase tracking-[0.06em] text-tea mb-4"
                  >
                    Common questions
                  </h2>
                  <dl className="m-0 space-y-4">
                    {insight.faq.map((item) => (
                      <div
                        key={item.question}
                        className="border border-line bg-paper-deep/40 p-5"
                      >
                        <dt className="font-serif text-[22px] leading-[1.35] text-ink mb-2">
                          {item.question}
                        </dt>
                        <dd className="m-0 font-serif text-body text-ink/90">
                          {item.answer}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              <ArticleSources sources={insight.sources} />

              {insight.tags && insight.tags.length > 0 && (
                <div
                  className="mt-10 pt-6 border-t border-line flex flex-wrap items-center gap-2 no-print"
                  aria-label="Topics tagged in this insight"
                >
                  <span className="font-sans text-[12px] font-medium uppercase tracking-[0.06em] text-muted mr-1">
                    Tags
                  </span>
                  {insight.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/insights?q=${encodeURIComponent(tag)}`}
                      className="btn-chip py-1 px-3 min-h-[34px] text-[13px]"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              )}

              {insight.tweetUrl && (
                <p className="mt-6 text-small font-sans">
                  <a
                    href={insight.tweetUrl}
                    target="_blank"
                    rel="noopener"
                    className="btn-action-secondary"
                  >
                    <span>Originally shared on X</span>
                    <span aria-hidden="true" className="nav-arrow">
                      &#8599;
                    </span>
                  </a>
                </p>
              )}

              {/* Ensō "This helped" + Share action bar */}
              <div className="mt-10 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4 no-print">
                <HelpfulButton articleSlug={insight.slug} />
                <ShareControls title={insight.title} url={url} />
              </div>

              <RelatedInsights
                insights={relatedInsights}
                topicSlug={insight.topic.slug}
                topicTitle={insight.topic.title}
              />
            </article>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
