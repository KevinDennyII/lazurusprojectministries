import Image from "next/image";
import { SITE } from "@/lib/site";

export function CoffeeHero() {
  return (
    <section className="hero-under-header relative flex min-h-[75vh] items-center overflow-hidden">
      <Image
        src="/images/coffee-hero.png"
        alt="Lazarus Project coffee"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="hero-overlay-side absolute inset-0" />
      <div className="grain-overlay absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <span className="inline-block rounded-full border border-accent/50 bg-accent/15 px-4 py-1 text-xs font-bold tracking-widest text-accent uppercase">
            Coming Soon
          </span>
          <h1 className="mt-6 text-display font-bold text-on-dark">
            Coffee With Purpose
          </h1>
          <p className="mt-4 text-lg text-on-dark/85">
            Four signature roasts — each named for a pillar of biblical manhood.
            Brewed with intention. Roasted in San Antonio.
          </p>
          <p className="pillar-divider mt-6 text-sm font-bold">
            {SITE.pillars.join(" • ").toUpperCase()}
          </p>
        </div>
      </div>
    </section>
  );
}
