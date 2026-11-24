"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/ui/BrandLogo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import SearchDialog from "@/components/ui/SearchDialog";

const navigation = [
  { href: "/insights", label: "Insights" },
  { href: "/categories/remote-work", label: "Remote Work" },
  { href: "/categories/ai-and-creation", label: "AI & Creation" },
  { href: "/categories/automation", label: "Automation" },
  { href: "/about", label: "About" },
];

const mobileNavigation = [
  ...navigation,
  { href: "/categories", label: "All Categories" },
  { href: "/playbook", label: "Playbook" },
  { href: "/search", label: "Search" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
  }, [pathname]);

  const closeAll = () => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 dark:bg-[#0B0F2A]/95 backdrop-blur-md border-b border-[#DDE0EE] dark:border-[#2A305A] shadow-subtle"
            : "bg-transparent"
        }`}
        role="banner"
      >
        <div className="container-standard">
          <div className="flex items-center justify-between h-16 md:h-18 gap-4">
            {/* Logo */}
            <Link
              href="/"
              className="flex-shrink-0 flex items-center"
              aria-label="SharpBoys Playbook — Home"
            >
              <BrandLogo variant="full" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Main navigation">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-ui font-medium transition-colors rounded-md ${
                    pathname === item.href || (item.href !== "/insights" && pathname.startsWith(item.href))
                      ? "text-[#16248F] dark:text-[#4A5BD0] bg-[#16248F]/10 dark:bg-[#4A5BD0]/10"
                      : "text-[#5B6085] dark:text-[#8A90B8] hover:text-[#0E1330] dark:hover:text-[#F2F3FA] hover:bg-[#F2F3FA] dark:hover:bg-[#1E2560]"
                  }`}
                  aria-current={pathname === item.href || (item.href !== "/insights" && pathname.startsWith(item.href)) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2">
              {/* Search Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="btn btn-ghost btn-sm hidden sm:flex"
                aria-label="Search (⌘K)"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span className="hidden sm:inline">Search</span>
              </button>

              {/* Theme Toggle */}
              <ThemeToggle />
            </div>

            {/* Mobile Actions */}
            <div className="md:hidden flex items-center gap-1">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="btn btn-ghost btn-sm p-2"
                aria-label="Search"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
              <ThemeToggle />
              <button
                onClick={() => setIsMenuOpen(true)}
                className="btn btn-ghost btn-sm p-2"
                aria-label="Open menu"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  {isMenuOpen ? (
                    <>
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </>
                  ) : (
                    <>
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <line x1="3" y1="18" x2="21" y2="18" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white dark:bg-[#0B0F2A] shadow-elevated animate-slide-in-right flex flex-col">
            {/* Mobile Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#DDE0EE] dark:border-[#2A305A]">
              <BrandLogo variant="compact" />
              <button
                onClick={() => setIsMenuOpen(false)}
                className="btn btn-ghost btn-sm p-2"
                aria-label="Close menu"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Mobile Nav */}
            <nav className="flex-1 overflow-y-auto p-4" role="navigation" aria-label="Mobile navigation">
              <ul className="space-y-1" role="list">
                {mobileNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block px-4 py-3 text-base font-ui font-medium rounded-lg transition-colors ${
                        pathname === item.href || (item.href !== "/insights" && pathname.startsWith(item.href))
                          ? "bg-[#16248F]/10 dark:bg-[#4A5BD0]/10 text-[#16248F] dark:text-[#4A5BD0]"
                          : "text-[#5B6085] dark:text-[#8A90B8] hover:bg-[#F2F3FA] dark:hover:bg-[#1E2560] hover:text-[#0E1330] dark:hover:text-[#F2F3FA]"
                      }`}
                      aria-current={pathname === item.href || (item.href !== "/insights" && pathname.startsWith(item.href)) ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Divider */}
              <div className="my-6 border-t border-[#DDE0EE] dark:border-[#2A305A]" />

              {/* Newsletter in mobile menu */}
              <div className="px-2">
                <p className="font-display text-lg font-normal text-[#0E1330] dark:text-white mb-3">
                  Good information travels.
                </p>
                <form className="flex flex-col gap-2" action="/api/newsletter" method="POST">
                  <label htmlFor="mobile-newsletter" className="visually-hidden">
                    Email address
                  </label>
                  <input
                    id="mobile-newsletter"
                    type="email"
                    placeholder="your@email.com"
                    className="px-4 py-3 bg-white border border-[#DDE0EE] dark:border-[#2A305A] dark:bg-[#1E2560] rounded-lg text-[#0E1330] dark:text-white placeholder-[#5B6085] dark:placeholder-[#8A90B8] focus:outline-none focus:border-[#16248F] focus:ring-2 focus:ring-[#16248F]/20"
                    autoComplete="email"
                    required
                  />
                  <button type="submit" className="btn btn-primary">
                    Subscribe
                  </button>
                </form>
                <p className="mt-3 text-xs text-[#5B6085] dark:text-[#8A90B8]">
                  By subscribing, you agree to our <a href="/privacy" className="link">Privacy Policy</a>.
                </p>
              </div>
            </nav>

            {/* Mobile Footer */}
            <div className="p-4 border-t border-[#DDE0EE] dark:border-[#2A305A]">
              <p className="text-sm text-[#5B6085] dark:text-[#8A90B8] text-center">
                &copy; {new Date().getFullYear()} SharpBoys Playbook
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Search Dialog */}
      <SearchDialog
        isOpen={isSearchOpen}
        onClose={closeAll}
      />
    </>
  );
}