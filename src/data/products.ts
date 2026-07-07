export interface ShopProduct {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
  image: string;
  category: "guidebook" | "merch" | "donation";
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "fathers-guidebook",
    name: "Father's Guidebook",
    description: "Lead your son through biblical manhood with intention.",
    priceInCents: 2499,
    image: "/images/fathers-guidebook.png",
    category: "guidebook",
  },
  {
    id: "sons-guidebook",
    name: "Son's Guidebook",
    description: "A young man's companion on the Lazarus journey.",
    priceInCents: 1999,
    image: "/images/sons-guidebook.png",
    category: "guidebook",
  },
  {
    id: "field-guide",
    name: "Field Guide",
    description: "Practical tools for fathers and sons in the field.",
    priceInCents: 1799,
    image: "/images/field-guide.png",
    category: "guidebook",
  },
];

export const DONATION_PRESETS = [1000, 2000, 3000, 4000] as const;

export type DonationFrequency =
  | "one-time"
  | "weekly"
  | "monthly"
  | "quarterly"
  | "annual";

export const DONATION_FREQUENCIES: { value: DonationFrequency; label: string }[] =
  [
    { value: "one-time", label: "One-Time" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
    { value: "quarterly", label: "Quarterly" },
    { value: "annual", label: "Annual" },
  ];
