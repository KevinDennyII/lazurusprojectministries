import { PageSplitHero } from "@/components/PageSplitHero";
import { SITE } from "@/lib/site";

export function CoffeeHero() {
  return (
    <PageSplitHero
      imageSrc="/images/coffee-hero.png"
      imageAlt="Lazarus Project coffee"
      size="tall"
    >
      <span className="inline-block w-fit rounded-full border border-light-accent/35 bg-light-accent/10 px-4 py-1 text-xs font-bold tracking-widest text-light-accent uppercase">
        Coming Soon
      </span>
      <h1 className="mt-6 text-display font-bold text-foreground">
        Coffee With Purpose
      </h1>
      <div className="gold-rule mt-5" aria-hidden />
      <p className="mt-6 max-w-md text-lg text-muted">
        Four signature roasts — each named for a pillar of biblical manhood.
        Brewed with intention. Roasted in San Antonio.
      </p>
      <p className="pillar-divider mt-8 text-sm font-bold text-muted">
        {SITE.pillars.join(" • ").toUpperCase()}
      </p>
    </PageSplitHero>
  );
}
