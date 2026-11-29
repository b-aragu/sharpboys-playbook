import Link from "next/link";
import Seal from "@/components/ui/Seal";
import { fetchSiteSettings } from "@/lib/data";

const footerLinks = [
  { href: "/insights", label: "Insights" },
  { href: "/topics", label: "Topics" },
  { href: "/start-here", label: "Start here" },
  { href: "/about", label: "About" },
  { href: "/method", label: "Method" },
  { href: "/feed.xml", label: "RSS" },
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/privacy", label: "Privacy" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export default async function SiteFooter() {
  const settings = await fetchSiteSettings();

  return (
    <footer className="border-t border-line bg-paper text-ink no-print">
      <div className="container-main py-10 md:py-14 flex flex-wrap items-start justify-between gap-x-16 gap-y-6 text-small text-muted">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-ink font-medium min-h-[44px]"
        >
          <Seal size="sm" decorative />
          <span>{settings.siteName}</span>
        </Link>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex items-center min-h-[44px] text-muted hover:text-ink hover:underline hover:underline-offset-[4px]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="max-w-[34em] leading-relaxed m-0">
          Textures of Kenya artwork by{" "}
          <a
            href={settings.artworkCreditUrl || "https://x.com/MohaBiG"}
            target="_blank"
            rel="noopener"
            className="text-ink underline decoration-ochre/70 underline-offset-4 decoration-1 hover:text-seal hover:decoration-seal"
          >
            {settings.artworkCreditHandle || "@MohaBiG"} on X
          </a>
          . {settings.colophonNote}
        </p>
      </div>
    </footer>
  );
}
