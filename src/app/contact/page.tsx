import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { fetchSiteSettings } from "@/lib/data";
import {
  generateBreadcrumbJsonLd,
  generateOrganizationJsonLd,
  generateWebPageJsonLd,
  getSiteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a correction, platform eligibility update for Kenya, or topic suggestion to Sharp Boys Playbook.",
  alternates: {
    canonical: getSiteUrl("/contact"),
  },
  openGraph: {
    title: "Contact | Sharp Boys Playbook",
    description:
      "Send a correction, platform eligibility update for Kenya, or topic suggestion to Sharp Boys Playbook.",
    url: getSiteUrl("/contact"),
    type: "website",
  },
};

export default async function ContactPage() {
  const settings = await fetchSiteSettings();
  const contactEmail = settings.contactEmail || "hello@sharpboysplaybook.com";

  return (
    <>
      <JsonLd
        data={[
          generateOrganizationJsonLd(),
          generateWebPageJsonLd({
            type: "ContactPage",
            name: "Contact | Sharp Boys Playbook",
            description:
              "Send corrections, updated Kenyan payout fees, or topic notes to Sharp Boys Playbook.",
            url: getSiteUrl("/contact"),
          }),
          generateBreadcrumbJsonLd([
            { name: "Home", url: getSiteUrl("/") },
            { name: "Contact", url: getSiteUrl("/contact") },
          ]),
        ]}
      />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-reading py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Contact" }]} />

          <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
            Corrections &amp; Updates
          </p>
          <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-6">
            Contact
          </h1>
          <p className="font-serif text-lead text-ink border border-line border-l-4 border-l-seal bg-paper-deep/70 p-5 mt-0 mb-12">
            Spot a dead link, a changed payout rule in Kenya, or an outdated
            date? Send a note with a primary source link so we can re-check and
            update the entry.
          </p>

          <div className="article-content">
            <h2>Direct email</h2>
            <p>
              Include the insight URL and what changed. Official platform notices
              or fee schedules help us update entries quickly.
            </p>
            <p className="not-prose mt-4 mb-8">
              <a
                href={`mailto:${contactEmail}`}
                className="btn-action"
              >
                <span>{contactEmail}</span>
                <span aria-hidden="true" className="nav-arrow">
                  &#8599;
                </span>
              </a>
            </p>

            <h2>Public channels</h2>
            <div className="not-prose flex flex-wrap gap-3 my-4">
              <a
                href={settings.xUrl || "https://x.com/sharpboysplaybook"}
                target="_blank"
                rel="noopener"
                className="btn-action-secondary"
              >
                <span>X / Twitter</span>
                <span aria-hidden="true" className="nav-arrow">
                  &#8599;
                </span>
              </a>
              <a
                href={settings.githubUrl || "https://github.com/sharpboysplaybook"}
                target="_blank"
                rel="noopener"
                className="btn-action-secondary"
              >
                <span>GitHub</span>
                <span aria-hidden="true" className="nav-arrow">
                  &#8599;
                </span>
              </a>
              <a
                href={
                  settings.linkedinUrl ||
                  "https://linkedin.com/company/sharpboysplaybook"
                }
                target="_blank"
                rel="noopener"
                className="btn-action-secondary"
              >
                <span>LinkedIn</span>
                <span aria-hidden="true" className="nav-arrow">
                  &#8599;
                </span>
              </a>
            </div>

            <h2>Editorial independence</h2>
            <p>
              We do not publish paid guest posts, backlink schemes, or
              undisclosed promotions. See our{" "}
              <Link href="/method">verification method</Link>.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
