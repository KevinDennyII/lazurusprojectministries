interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="mesh-bg border-b border-border-subtle">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          {eyebrow && <p className="text-eyebrow">{eyebrow}</p>}
          <h1 className={`text-headline text-foreground ${eyebrow ? "mt-3" : ""}`}>
            {title}
          </h1>
          <div className="gold-rule mt-5" aria-hidden />
          <p className="mt-6 max-w-2xl text-subhead text-muted">{description}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
