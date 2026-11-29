import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import TexturePrint from "@/components/ui/TexturePrint";
import JsonLd from "@/components/seo/JsonLd";
import {
  generateBreadcrumbJsonLd,
  generateDefinedTermJsonLd,
  generateOrganizationJsonLd,
  generateWebPageJsonLd,
  getSiteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who publishes Sharp Boys Playbook, why it exists in Nairobi, and what the Kenyan slang term 'sharp boys' means.",
  alternates: {
    canonical: getSiteUrl("/about"),
  },
  openGraph: {
    title: "About | Sharp Boys Playbook",
    description:
      "Who publishes Sharp Boys Playbook, why it exists in Nairobi, and what the term 'sharp boys' means.",
    url: getSiteUrl("/about"),
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          generateOrganizationJsonLd(),
          generateWebPageJsonLd({
            type: "AboutPage",
            name: "About | Sharp Boys Playbook",
            description:
              "About Sharp Boys Playbook: Kenyan field notes tested and written from Nairobi.",
            url: getSiteUrl("/about"),
          }),
          generateDefinedTermJsonLd(),
          generateBreadcrumbJsonLd([
            { name: "Home", url: getSiteUrl("/") },
            { name: "About", url: getSiteUrl("/about") },
          ]),
        ]}
      />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-main py-10 md:py-16">
          <Breadcrumbs items={[{ label: "About" }]} />

          <div className="inspo-split pt-4">
            <aside className="lab lab-sticky">
              <TexturePrint
                slug="sisal"
                priority
                sizes="(max-width: 899px) 100vw, 38vw"
              />
            </aside>

            <article className="bod max-w-[65ch]">
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-tea m-0 mb-3">
                Publication
              </p>
              <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-6">
                About
              </h1>

              <div className="article-content">
                <p className="text-lead border border-line border-l-4 border-l-seal bg-paper-deep/70 p-5">
                  Sharp Boys Playbook is an independent field library written
                  and checked from Nairobi.
                </p>

                <p>
                  Most advice online about AI tools, remote work, and online
                  payouts assumes fast fibre, a US bank account, and an
                  expensive GPU. This publication keeps practical, field-tested
                  notes in one place instead: tested from Kenya, dated, and
                  built to act on.
                </p>

                <h2>Dictionary entry</h2>
                <dl className="border-y border-line py-6 my-6 space-y-5">
                  <div>
                    <dt className="font-serif text-[26px] text-ink">
                      sharp boys{" "}
                      <span className="font-serif italic text-[18px] text-muted">
                        /ʃɑːp bɔɪz/ noun, plural, Kenyan slang
                      </span>
                    </dt>
                    <dd className="m-0 mt-3 space-y-2">
                      <p className="m-0">
                        1. People who move smart: they spot the opening before
                        the crowd does, and test it before they tell anyone.
                      </p>
                      <p className="m-0">
                        2. Kenyans who test what works in AI, remote work, and
                        automation on the ground, then write it down clearly.
                      </p>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-serif text-[22px] text-ink">
                      playbook{" "}
                      <span className="font-sans text-small text-muted">
                        noun
                      </span>
                    </dt>
                    <dd className="m-0 mt-2">
                      A written record of what actually works: tried, dated, and
                      kept here for anyone to read.
                    </dd>
                  </div>
                </dl>

                <h2>Standing rules</h2>
                <ul>
                  <li>
                    Independent editorial judgment: no disguised adverts or
                    paid hype.
                  </li>
                  <li>
                    No tracking cookies, no third-party ad pixels, and no
                    popup interruptions.
                  </li>
                  <li>
                    Every entry carries a Checked date and links to primary
                    documentation.
                  </li>
                </ul>

                <h2>Artwork</h2>
                <p>
                  Kenyan print artwork across the site comes from{" "}
                  <em>Textures of Kenya</em> by{" "}
                  <a
                    href="https://x.com/MohaBiG"
                    target="_blank"
                    rel="noopener"
                  >
                    @MohaBiG
                  </a>{" "}
                  on X.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-line flex flex-wrap gap-4 text-small font-sans">
                <Link href="/method" className="btn-action">
                  <span>How things are checked</span>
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
