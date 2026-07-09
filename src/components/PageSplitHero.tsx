import Image from "next/image";
import type { ReactNode } from "react";

interface PageSplitHeroProps {
  imageSrc: string;
  imageAlt: string;
  children: ReactNode;
  /** Taller layout for image-heavy heroes (e.g. Coffee) */
  size?: "default" | "tall";
}

export function PageSplitHero({
  imageSrc,
  imageAlt,
  children,
  size = "default",
}: PageSplitHeroProps) {
  const isTall = size === "tall";

  return (
    <section className="border-b border-border-subtle bg-background">
      <div
        className={`mx-auto grid max-w-7xl lg:grid-cols-2 ${
          isTall ? "lg:min-h-[min(78vh,52rem)]" : "lg:min-h-[min(70vh,44rem)]"
        }`}
      >
        <div className="order-2 flex flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:order-1 lg:px-8 lg:py-24">
          {children}
        </div>

        <div
          className={`relative order-1 overflow-hidden lg:order-2 lg:min-h-0 ${
            isTall ? "min-h-[42vh]" : "min-h-[38vh]"
          }`}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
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
