import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import TexturePrint from "@/components/ui/TexturePrint";
import { fetchSiteSettings } from "@/lib/data";

export default async function NotFound() {
  const settings = await fetchSiteSettings();

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="container-main py-10 md:py-16">
          <div className="inspo-split pt-4">
            <div className="lab">
              <TexturePrint
                slug="turkana-volcanic-stone"
                print={settings.notFoundPrint}
                priority
                sizes="(max-width: 899px) 100vw, 38vw"
              />
            </div>

            <div className="bod max-w-[34em]">
              <h1 className="font-serif font-normal text-h1 text-ink mt-0 mb-6">
                This page is not here.
              </h1>
              <p className="font-serif text-lead text-muted mt-0 mb-8">
                The entry may have moved, or the address might be mistyped.
              </p>
              <div className="flex flex-wrap gap-4 text-[17px]">
                <Link href="/" className="btn-action">
                  <span>Back to home</span>
                  <span aria-hidden="true" className="nav-arrow">
                    &rarr;
                  </span>
                </Link>
                <Link href="/insights" className="btn-action-secondary">
                  <span>Browse insights</span>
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
