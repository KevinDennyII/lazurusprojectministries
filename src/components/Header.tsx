"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { isHeroOverlayPath, isNavLinkActive, NAV_LINKS } from "@/lib/site";
import { Button } from "@/components/Button";

const NAV_WITHOUT_CTA = NAV_LINKS.filter((link) => link.href !== "/get-involved");

const navLinkBase =
  "rounded-full px-4 py-2 text-sm font-medium tracking-wide transition-colors";

function navLinkClass(isActive: boolean, onDarkHeader: boolean) {
  if (onDarkHeader) {
    return isActive
      ? `${navLinkBase} bg-white/10 text-accent`
      : `${navLinkBase} text-on-dark/85 hover:bg-white/10 hover:text-on-dark`;
  }

  return isActive
    ? `${navLinkBase} bg-accent/12 text-light-accent`
    : `${navLinkBase} text-foreground/75 hover:bg-surface hover:text-foreground`;
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (menuOpen) {
      setMenuOpen(false);
    }
  }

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

  const headerClass = [
    "top-0 z-50 w-full border-b transition-[background,backdrop-filter,box-shadow] duration-300",
    overlaysHero ? "fixed" : "sticky",
    isTransparent
      ? "header-overlay border-transparent shadow-none"
      : overlaysHero
        ? "border-on-dark/10 bg-footer/95 shadow-[var(--shadow-soft)] backdrop-blur-md"
        : "header-light shadow-[var(--shadow-soft)]",
  ].join(" ");

  return (
    <header className={headerClass}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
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
            className="h-12 w-auto bg-transparent sm:h-14"
            style={{ background: "transparent" }}
            priority
          />
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {NAV_WITHOUT_CTA.map(({ href, label }) => {
            const isActive = isNavLinkActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                className={navLinkClass(isActive, overlaysHero)}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button href="/get-involved" className="!px-5 !py-2.5 !text-xs">
            Get Involved
          </Button>
        </div>

        <button
          type="button"
          className={`inline-flex items-center justify-center rounded-full p-2.5 md:hidden ${
            overlaysHero ? "text-on-dark" : "text-foreground"
          }`}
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
          className={`border-t px-4 py-4 backdrop-blur-md md:hidden ${
            overlaysHero
              ? "border-on-dark/10 bg-footer/98"
              : "border-border-subtle bg-background/95"
          }`}
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {NAV_WITHOUT_CTA.map(({ href, label }) => {
              const isActive = isNavLinkActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`block ${navLinkClass(isActive, overlaysHero)} py-3`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-3">
              <Button
                href="/get-involved"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              >
                Get Involved
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
