interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  align?: "center" | "left";
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  dark = false,
  align = "center",
}: SectionProps) {
  const isCentered = align === "center";

  return (
    <section
      id={id}
      className={`py-20 sm:py-28 ${dark ? "bg-surface" : "mesh-bg"} ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title || subtitle) && (
          <header
            className={`mb-14 max-w-3xl ${isCentered ? "mx-auto text-center" : "text-left"}`}
          >
            {eyebrow && <p className="text-eyebrow">{eyebrow}</p>}
            {title && (
              <>
                <h2 className={`text-headline text-foreground ${eyebrow ? "mt-3" : ""}`}>
                  {title}
                </h2>
                <div
                  className={`gold-rule mt-5 ${isCentered ? "gold-rule-center" : ""}`}
                  aria-hidden
                />
              </>
            )}
            {subtitle && (
              <p className={`mt-5 text-subhead text-muted ${isCentered ? "mx-auto" : ""}`}>
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
