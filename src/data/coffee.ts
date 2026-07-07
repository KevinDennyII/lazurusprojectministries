import type { Pillar } from "@/lib/site";

export interface CoffeeRoast {
  id: string;
  name: string;
  pillar: Pillar;
  description: string;
  image: string;
  notes: string[];
}

export const COFFEE_ROASTS: CoffeeRoast[] = [
  {
    id: "courage-roast",
    name: "Courage Roast",
    pillar: "Courage",
    description:
      "Bold and full-bodied — crafted for the man who steps forward when others step back.",
    image: "/images/courage-roast.png",
    notes: ["Dark roast", "Notes of cocoa & cedar", "San Antonio roasted"],
  },
  {
    id: "discipline-roast",
    name: "Discipline Roast",
    pillar: "Discipline",
    description:
      "Steady and structured — a daily ritual that builds consistency in body and spirit.",
    image: "/images/discipline-roast.png",
    notes: ["Medium-dark roast", "Notes of caramel & walnut", "Everyday brew"],
  },
  {
    id: "faith-roast",
    name: "Faith Roast",
    pillar: "Faith",
    description:
      "Warm and inviting — a morning cup that grounds you in truth before the day begins.",
    image: "/images/faith-roast.png",
    notes: ["Medium roast", "Notes of honey & citrus", "Morning favorite"],
  },
  {
    id: "integrity-roast",
    name: "Integrity Roast",
    pillar: "Integrity",
    description:
      "Clean and honest — single-origin beans sourced with transparency and care.",
    image: "/images/integrity-roast.png",
    notes: ["Light-medium roast", "Notes of berry & stone fruit", "Single origin"],
  },
];
