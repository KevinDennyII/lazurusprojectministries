export const SITE = {
  name: "The Lazarus Project",
  tagline: "A Father–Son Journey Into Biblical Manhood",
  pillars: ["Courage", "Discipline", "Faith", "Integrity"] as const,
  email: "info@lazarusprojectministries.org",
  location: "San Antonio, Texas",
  url: "https://www.lazarusprojectministries.org",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/resources", label: "Resources" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/shop", label: "Shop" },
  { href: "/coffee", label: "Coffee" },
] as const;

export type Pillar = (typeof SITE.pillars)[number];

/** Pages where the header overlays a full-bleed hero image */
export const HERO_OVERLAY_PATHS = ["/"] as const;

export function isHeroOverlayPath(pathname: string): boolean {
  return HERO_OVERLAY_PATHS.some(
    (path) => path === pathname || (path !== "/" && pathname.startsWith(path)),
  );
}

export function isNavLinkActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
