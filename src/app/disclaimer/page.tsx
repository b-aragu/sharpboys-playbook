import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import {
  generateBreadcrumbJsonLd,
  generateOrganizationJsonLd,
  generateWebPageJsonLd,
  getSiteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Important limitations for Sharp Boys Playbook: results vary, no financial or legal advice, and no guaranteed income or placements.",
  alternates: {
    canonical: getSiteUrl("/disclaimer"),
  },
  openGraph: {
    title: "Disclaimer | Sharp Boys Playbook",
    description:
      "Results vary, no financial or legal advice, and no guaranteed income or placements.",
    url: getSiteUrl("/disclaimer"),
    type: "website",
  },
};

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd
        data={[
          generateOrganizationJsonLd(),
          generateWebPageJsonLd({
            type: "WebPage",
            name: "Disclaimer | Sharp Boys Playbook",
            description:
              "Important limitations for Sharp Boys Playbook: informational guidance only, verify critical terms directly.",
            url: getSiteUrl("/disclaimer"),
          }),
          generateBreadcrumbJsonLd([
            { name: "Home", url: getSiteUrl("/") },
            { name: "Disclaimer", url: getSiteUrl("/disclaimer") },
          ]),
        ]}
      />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-reading py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Disclaimer" }]} />

          <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
            Editorial Notice
          </p>
          <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-4">
            Disclaimer
          </h1>
          <p className="font-sans text-small text-muted mt-0 mb-8">
            Last updated:{" "}
            <time dateTime="2026-11-29">29 Nov 2026</time>
          </p>

          <div className="article-content">
            <p className="text-lead border border-line border-l-4 border-l-seal bg-paper-deep/70 p-5">
              Results vary. Everything on Sharp Boys Playbook is informational
              only—never financial, tax, legal, or career advice.
            </p>

            <h2>No income or placement guarantees</h2>
            <p>
              Remote platforms, AI tools, and cross-border payment providers
              change their eligibility rules, pricing, and Kenyan payout
              corridors frequently. We record what worked on the{" "}
              <strong>Checked</strong> date shown on each entry, but we cannot
              guarantee acceptance, task availability, or earnings.
            </p>

            <h2>No sponsored or affiliate links</h2>
            <p>
              We do not accept paid placements, affiliate commissions, or
              referral payouts in exchange for coverage. Every external link is
              for reference—verify fees and terms directly on the destination
              site before sending documents or money.
            </p>

            <h2>Corrections</h2>
            <p>
              If any figure or requirement is out of date, see{" "}
              <Link href="/method">how entries are checked</Link> or{" "}
              <Link href="/contact">send a correction</Link>.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-line flex flex-wrap gap-4 text-small font-sans">
            <Link href="/method" className="btn-action-secondary">
              <span>How things are checked</span>
              <span aria-hidden="true" className="nav-arrow">
                &rarr;
              </span>
            </Link>
            <Link href="/privacy" className="btn-action-secondary">
              <span>Privacy policy</span>
              <span aria-hidden="true" className="nav-arrow">
                &rarr;
              </span>
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
