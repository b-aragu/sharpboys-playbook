"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/ui/BrandLogo";
import Seal from "@/components/ui/Seal";

const navigation = [
  { href: "/insights", label: "Insights" },
  { href: "/topics", label: "Topics" },
  { href: "/start-here", label: "Start here" },
  { href: "/about", label: "About" },
  { href: "/method", label: "Method" },
  { href: "/search", label: "Search" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setIsOpen(true);
  };

  const closeMenu = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setIsOpen(false);
  };

  // Sync React state when the user dismisses the native modal via Esc or backdrop
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setIsOpen(false);
    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without closedby="any"
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
    };

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <header className="site-header no-print">
      <div className="site-header-inner">
        <BrandLogo variant="header" />

        <nav className="nav-full" aria-label="Primary">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`py-2 text-ink transition-colors hover:text-seal hover:underline hover:underline-offset-[6px] hover:decoration-ochre/70 ${
                  active ? "u font-medium" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={openMenu}
          className="menu-btn"
          aria-expanded={isOpen}
          aria-controls="site-menu-dialog"
        >
          Menu
        </button>
      </div>

      <dialog
        ref={dialogRef}
        id="site-menu-dialog"
        className="menu-dialog"
        aria-label="Site navigation"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="flex flex-col min-h-dvh">
          <div className="site-header-inner w-full border-b border-line">
            <span className="inline-flex items-center gap-3 font-sans font-medium text-[16px] text-ink">
              <Seal size="md" decorative />
              <span>Sharp Boys Playbook</span>
            </span>
            <button
              type="button"
              onClick={closeMenu}
              autoFocus
              className="menu-btn"
            >
              Close &times;
            </button>
          </div>

          <nav
            aria-label="Mobile menu"
            className="flex-1 px-6 py-10 flex flex-col justify-between max-w-[var(--container-main)] w-full mx-auto"
          >
            <ul className="space-y-4">
              {navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex items-center min-h-[48px] font-serif text-[2rem] leading-[1.25] tracking-[-0.01em] text-ink hover:underline hover:underline-offset-[6px] hover:decoration-1 ${
                        active ? "u" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <p className="pt-8 border-t border-line font-sans text-small text-muted">
              A written record of what actually works in Kenya.
            </p>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
