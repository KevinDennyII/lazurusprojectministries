import type { Metadata } from "next";
import { CoffeeCard } from "@/components/CoffeeCard";
import { CoffeeHero } from "@/components/CoffeeHero";
import { CoffeeNotifyForm } from "@/components/CoffeeNotifyForm";
import { Button } from "@/components/Button";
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
        title="Be the First to Know"
        subtitle="Sign up to get notified when our pillar roasts launch. Every purchase supports the Lazarus mission."
        dark
      >
        <div className="mx-auto max-w-md">
          <CoffeeNotifyForm />
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-headline text-foreground">
            More Than a Morning Ritual
          </h2>
          <p className="mt-4 text-muted">
            Lazarus Project coffee is crafted to accompany your daily pursuit of
            biblical manhood. Whether you are a father rising before your
            household or a young man building discipline — these roasts are a
            reminder of the pillars you stand on.
          </p>
          <div className="mt-8">
            <Button href="/shop" variant="secondary">
              Support the Mission
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
