import type { Metadata } from "next";
import { CoffeeCard } from "@/components/CoffeeCard";
import { CoffeeHero } from "@/components/CoffeeHero";
import { CoffeeNotifyForm } from "@/components/CoffeeNotifyForm";
import { CTABand } from "@/components/CTABand";
import { Section } from "@/components/Section";
import { COFFEE_ROASTS } from "@/data/coffee";

export const metadata: Metadata = {
  title: "Coffee",
  description:
    "Four pillar roasts — Courage, Discipline, Faith, and Integrity. Lazarus Project coffee, coming soon.",
};

export default function CoffeePage() {
  return (
    <>
      <CoffeeHero />

      <Section
        eyebrow="The Roasts"
        title="The Four Roasts"
        subtitle="Every bag tells a story. Every cup builds a habit of intention."
      >
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {COFFEE_ROASTS.map((roast, index) => (
            <CoffeeCard key={roast.id} roast={roast} index={index} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Stay Updated"
        title="Be the First to Know"
        subtitle="Sign up to get notified when our pillar roasts launch. Every purchase supports the Lazarus mission."
        dark
      >
        <div className="mx-auto max-w-md">
          <div className="card rounded-2xl p-8">
            <CoffeeNotifyForm />
          </div>
        </div>
      </Section>

      <CTABand
        title="More Than a Morning Ritual"
        description="Lazarus Project coffee is crafted to accompany your daily pursuit of biblical manhood — a reminder of the pillars you stand on."
        primaryHref="/shop"
        primaryLabel="Support the Mission"
      />
    </>
  );
}
