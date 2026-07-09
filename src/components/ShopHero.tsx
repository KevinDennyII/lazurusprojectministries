import Image from "next/image";
import { Suspense } from "react";
import { ShopAlerts } from "@/components/ShopAlerts";

export function ShopHero() {
  return (
    <section className="border-b border-border-subtle bg-background">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2 lg:min-h-[min(70vh,44rem)]">
        <div className="order-2 flex flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:order-1 lg:px-8 lg:py-24">
          <h1 className="text-display font-bold text-foreground">
            Christ-Centered Products
          </h1>
          <p className="mt-3 text-sm font-bold tracking-widest text-light-accent uppercase">
            From Lazarus Project Ministries
          </p>
          <p className="mt-4 max-w-md text-lg text-muted">
            Every purchase and donation supports the mission of walking young men
            into biblical manhood.
          </p>
          <Suspense>
            <ShopAlerts />
          </Suspense>
        </div>

        <div className="relative order-1 min-h-[38vh] lg:order-2 lg:min-h-0">
          <Image
            src="/images/your-journey.png"
            alt="Cross on a mountain at sunrise"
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
