import Image from "next/image";
import { SITE } from "@/lib/site";

/** Server component — no client JS needed for the hero (Principle of Least Privilege) */
export function CoffeeHero() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <Image
        src="/images/coffee-hero.png"
        alt="Lazarus Project coffee"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
      <div className="grain-overlay absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <span className="inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1 text-xs font-bold tracking-widest text-accent uppercase">
            Coming Soon
          </span>
          <h1 className="mt-6 text-display font-bold text-white">
            Coffee With Purpose
          </h1>
          <p className="mt-4 text-lg text-white/80">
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
