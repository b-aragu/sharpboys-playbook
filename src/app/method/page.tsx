import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import TexturePrint from "@/components/ui/TexturePrint";
import Seal from "@/components/ui/Seal";
import JsonLd from "@/components/seo/JsonLd";
import { fetchMostRecentCheckDate, fetchSiteSettings } from "@/lib/data";
import {
  formatDisplayDate,
  generateBreadcrumbJsonLd,
  generateOrganizationJsonLd,
  generateWebPageJsonLd,
  getSiteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Method",
  description:
    "How entries on Sharp Boys Playbook are checked from Kenya, what the Checked date means, and our corrections and disclaimer policy.",
  alternates: {
    canonical: getSiteUrl("/method"),
  },
  openGraph: {
    title: "Method | Sharp Boys Playbook",
    description:
      "How entries on Sharp Boys Playbook are checked from Kenya, what the Checked date means, and our corrections policy.",
    url: getSiteUrl("/method"),
    type: "website",
  },
};

export default async function MethodPage() {
  const [settings, mostRecent] = await Promise.all([
    fetchSiteSettings(),
    fetchMostRecentCheckDate(),
  ]);

  return (
    <>
      <JsonLd
        data={[
          generateOrganizationJsonLd(),
          generateWebPageJsonLd({
            type: "WebPage",
            name: "Method | Sharp Boys Playbook",
            description:
              "How Sharp Boys Playbook tests tools, verifies Kenyan payout routes, and schedules 90-day rechecks.",
            url: getSiteUrl("/method"),
          }),
          generateBreadcrumbJsonLd([
            { name: "Home", url: getSiteUrl("/") },
            { name: "Method", url: getSiteUrl("/method") },
          ]),
        ]}
      />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-main py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Method" }]} />

          <div className="inspo-split pt-4">
            <aside className="lab lab-sticky">
              <TexturePrint
                slug="lake-magadi"
                print={settings.methodPagePrint}
                priority
                sizes="(max-width: 899px) 100vw, 38vw"
              />
            </aside>

            <article className="bod max-w-[65ch]">
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
                Editorial Standard
              </p>
              <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-6">
                Method
              </h1>

              <p className="flex items-center gap-2.5 text-small font-sans text-muted mb-8 border border-line bg-paper-deep/60 px-4 py-2.5 inline-flex">
                <Seal size="sm" decorative />
                <span>
                  Latest review:{" "}
                  <time dateTime={mostRecent} className="text-ink font-medium">
                    {formatDisplayDate(mostRecent)}
                  </time>
                </span>
              </p>

              <div className="article-content">
                <p className="text-lead border border-line border-l-4 border-l-seal bg-paper-deep/70 p-5">
                  Every insight carries the date it was last checked. Platform
                  rules, Kenyan payout routes, and pricing tiers change fast—an
                  undated guide is a stale guide.
                </p>

                <h2>What &ldquo;Checked&rdquo; means</h2>
                <p>
                  When an insight shows a Checked date, it means the steps,
                  country eligibility, and official documentation links were
                  reviewed against live sources on that day from Kenya.
                </p>
                <p>
                  If something could not be tested directly—or if an entry is a
                  review placeholder—that limitation is stated explicitly inside
                  the entry rather than hidden.
                </p>

                <h2>Re-check schedule</h2>
                <ul>
                  <li>
                    <strong>90-day flag:</strong> Entries older than 90 days
                    without a fresh check are queued for review.
                  </li>
                  <li>
                    <strong>Primary sources first:</strong> Every claim about a
                    fee, rule, or tool links directly to the vendor&rsquo;s own
                    documentation or official Kenyan portal.
                  </li>
                  <li>
                    <strong>Corrections:</strong> If a platform drops Kenya
                    support or changes a fee,{" "}
                    <Link href="/contact">let us know</Link> with a primary link
                    and we update the entry and Checked date.
                  </li>
                </ul>

                <h2>Disclaimer</h2>
                <p>
                  Results vary based on your skills, timing, and platform
                  policies. Nothing on Sharp Boys Playbook is financial, legal,
                  tax, or immigration advice, and we never promise earnings or
                  job placement. Always verify critical terms directly with the
                  platform or a qualified professional.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-line flex flex-wrap gap-4 text-small font-sans">
                <Link href="/start-here" className="btn-action">
                  <span>Start here</span>
                  <span aria-hidden="true" className="nav-arrow">
                    &rarr;
                  </span>
                </Link>
                <Link href="/contact" className="btn-action-secondary">
                  <span>Send a correction</span>
                  <span aria-hidden="true" className="nav-arrow">
                    &rarr;
                  </span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
