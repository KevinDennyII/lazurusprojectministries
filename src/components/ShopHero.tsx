import { Suspense } from "react";
import { PageSplitHero } from "@/components/PageSplitHero";
import { ShopAlerts } from "@/components/ShopAlerts";

export function ShopHero() {
  return (
    <PageSplitHero
      imageSrc="/images/your-journey.png"
      imageAlt="Cross on a mountain at sunrise"
    >
      <p className="text-eyebrow">Christ-Centered Commerce</p>
      <h1 className="mt-3 text-display font-bold text-foreground">
        Christ-Centered Products
      </h1>
      <div className="gold-rule mt-5" aria-hidden />
      <p className="mt-6 max-w-md text-lg text-muted">
        Every purchase and donation supports the mission of walking young men
        into biblical manhood.
      </p>
      <Suspense>
        <ShopAlerts />
      </Suspense>
    </PageSplitHero>
  );
}
