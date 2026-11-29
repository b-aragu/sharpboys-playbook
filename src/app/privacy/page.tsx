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
  title: "Privacy",
  description:
    "Sharp Boys Playbook privacy policy: no cookies, no user accounts, no third-party tracking scripts.",
  alternates: {
    canonical: getSiteUrl("/privacy"),
  },
  openGraph: {
    title: "Privacy | Sharp Boys Playbook",
    description:
      "Sharp Boys Playbook privacy policy: no cookies, no user accounts, no third-party tracking scripts.",
    url: getSiteUrl("/privacy"),
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={[
          generateOrganizationJsonLd(),
          generateWebPageJsonLd({
            type: "WebPage",
            name: "Privacy | Sharp Boys Playbook",
            description:
              "Sharp Boys Playbook runs without user accounts, advertising pixels, or tracking cookies.",
            url: getSiteUrl("/privacy"),
          }),
          generateBreadcrumbJsonLd([
            { name: "Home", url: getSiteUrl("/") },
            { name: "Privacy", url: getSiteUrl("/privacy") },
          ]),
        ]}
      />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-reading py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Privacy" }]} />

          <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
            Policy
          </p>
          <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-4">
            Privacy
          </h1>
          <p className="font-sans text-small text-muted mt-0 mb-8">
            Last updated:{" "}
            <time dateTime="2026-11-29">29 Nov 2026</time>
          </p>

          <div className="article-content">
            <p className="text-lead border border-line border-l-4 border-l-tea bg-paper-deep/70 p-5">
              Sharp Boys Playbook runs without user accounts, advertising
              pixels, or tracking cookies.
            </p>

            <h2>What we do not collect</h2>
            <ul>
              <li>No cookies and no cookie consent banner.</li>
              <li>No third-party social widgets or ad-network scripts.</li>
              <li>No accounts, comments, or profiles.</li>
            </ul>

            <h2>&ldquo;This helped&rdquo; taps</h2>
            <p>
              When you tap &ldquo;This helped&rdquo; on an insight, your browser
              stores a local flag in <code>localStorage</code> so the filled
              state stays visible on return visits. On the server, we combine
              your request IP, user agent, and a rotating daily salt into a
              one-way SHA-256 hash solely to prevent repeat counting and abuse.
              Raw IP addresses are never stored.
            </p>

            <h2>External links</h2>
            <p>
              Insights link to primary documentation and third-party tools.
              Those sites follow their own privacy policies.
            </p>

            <h2>Questions</h2>
            <p>
              Contact{" "}
              <a href="mailto:hello@sharpboysplaybook.com">
                hello@sharpboysplaybook.com
              </a>{" "}
              or visit the <Link href="/contact">contact page</Link>.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-line flex flex-wrap gap-4 text-small font-sans">
            <Link href="/disclaimer" className="btn-action-secondary">
              <span>Read disclaimer</span>
              <span aria-hidden="true" className="nav-arrow">
                &rarr;
              </span>
            </Link>
            <Link href="/contact" className="btn-action-secondary">
              <span>Contact</span>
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
