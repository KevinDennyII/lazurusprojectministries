import Image from "next/image";
import Link from "next/link";
import { Block3DText } from "@/components/Block3DText";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero-under-header relative flex min-h-[92vh] items-center justify-center overflow-hidden">
      <Image
        src="/images/website-background.png"
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="hero-overlay absolute inset-0" />
      <div className="grain-overlay absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 sm:px-6">
        <div className="hero-copy-panel mx-auto max-w-3xl text-center">
          <p className="hero-eyebrow animate-fade-up uppercase">
            <Block3DText text="A Father–Son Journey" variant="eyebrow" />
          </p>
          <h1
            className="animate-fade-up mt-4 text-display font-bold text-foreground"
            style={{ animationDelay: "100ms" }}
          >
            Into Biblical Manhood
          </h1>
          <p
            className="hero-pillars animate-fade-up mt-8 sm:mt-10"
            style={{ animationDelay: "200ms" }}
          >
            <Block3DText
              text={SITE.pillars.join(" • ").toUpperCase()}
              variant="pillars"
            />
          </p>
          <div
            className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            style={{ animationDelay: "300ms" }}
          >
            <Link
              href="/resources"
              className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-sm font-bold tracking-widest text-black uppercase transition-all hover:bg-accent/90 shadow-[var(--shadow-glow)] active:scale-[0.98]"
            >
              Explore Resources
            </Link>
            <Link
              href="/coffee"
              className="inline-flex items-center justify-center rounded-full border border-foreground/20 bg-elevated px-8 py-3 text-sm font-bold tracking-widest text-foreground uppercase transition-all hover:border-foreground/35 hover:bg-surface active:scale-[0.98]"
            >
              Discover Our Coffee
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
