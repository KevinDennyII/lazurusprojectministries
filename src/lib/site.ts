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
