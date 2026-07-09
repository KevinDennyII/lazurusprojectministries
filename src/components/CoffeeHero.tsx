import Image from "next/image";
import { SITE } from "@/lib/site";

export function CoffeeHero() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2 lg:min-h-[min(78vh,52rem)]">
        <div className="order-2 flex flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:order-1 lg:px-8 lg:py-24">
          <span className="inline-block w-fit rounded-full border border-light-accent/35 bg-light-accent/10 px-4 py-1 text-xs font-bold tracking-widest text-light-accent uppercase">
            Coming Soon
          </span>
          <h1 className="mt-6 text-display font-bold text-foreground">
            Coffee With Purpose
          </h1>
          <p className="mt-4 max-w-md text-lg text-muted">
            Four signature roasts — each named for a pillar of biblical manhood.
            Brewed with intention. Roasted in San Antonio.
          </p>
          <p className="pillar-divider mt-8 text-sm font-bold text-muted">
            {SITE.pillars.join(" • ").toUpperCase()}
          </p>
        </div>

        <div className="relative order-1 min-h-[42vh] lg:order-2 lg:min-h-0">
          <Image
            src="/images/coffee-hero.png"
            alt="Lazarus Project coffee"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
