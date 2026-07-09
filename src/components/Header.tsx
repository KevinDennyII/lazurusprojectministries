"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { isHeroOverlayPath, NAV_LINKS } from "@/lib/site";

const navLinkBase =
  "rounded-md px-4 py-2 text-sm font-medium tracking-wide transition-colors";

function navLinkClass(isActive: boolean) {
  if (isActive) {
    return `${navLinkBase} bg-white/10 text-accent`;
  }
  return `${navLinkBase} text-on-dark/85 hover:bg-white/10 hover:text-on-dark`;
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const overlaysHero = isHeroOverlayPath(pathname);
  const isTransparent = overlaysHero && !scrolled && !menuOpen;

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 48);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const headerClass = [
    "top-0 z-50 w-full border-b transition-[background,backdrop-filter,box-shadow] duration-300",
    overlaysHero ? "fixed" : "sticky",
    isTransparent
      ? "header-overlay border-transparent shadow-none"
      : "border-on-dark/10 bg-footer/95 shadow-[var(--shadow-soft)] backdrop-blur-md",
  ].join(" ");

  return (
    <header className={headerClass}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="relative flex shrink-0 items-center bg-transparent"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/images/logo.png"
            alt="The Lazarus Project"
            width={732}
            height={566}
            className="h-14 w-auto bg-transparent sm:h-16"
            style={{ background: "transparent" }}
            priority
          />
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map(({ href, label }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={navLinkClass(isActive)}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-on-dark md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="border-t border-on-dark/10 bg-footer/98 px-4 py-4 backdrop-blur-md md:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map(({ href, label }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`block ${navLinkClass(isActive)} py-3`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
