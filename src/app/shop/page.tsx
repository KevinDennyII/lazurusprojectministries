import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { DonationForm } from "@/components/DonationForm";
import { ProductCard } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { ShopAlerts } from "@/components/ShopAlerts";
import { SHOP_PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Christ-centered products and donations supporting the mission of walking young men into biblical manhood.",
};

export default function ShopPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle bg-surface py-16 sm:py-20">
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-10">
          <Image
            src="/images/your-journey.png"
            alt=""
            fill
            className="object-contain object-right"
            aria-hidden
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-headline text-foreground">
            Christ-Centered Products
          </h1>
          <p className="mt-2 text-sm font-bold tracking-widest text-accent uppercase">
            From Lazarus Project Ministries
          </p>
          <p className="mt-4 max-w-2xl text-muted">
            Every purchase and donation supports the mission of walking young men
            into biblical manhood.
          </p>
          <Suspense>
            <ShopAlerts />
          </Suspense>
        </div>
      </section>

      <Section title="Guidebooks & Resources">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SHOP_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Section>

      <Section
        title="Support the Mission"
        subtitle="Give a one-time or recurring gift to fuel discipleship resources and mentorship."
        dark
      >
        <div className="mx-auto max-w-xl">
          <DonationForm />
        </div>
      </Section>
    </>
  );
}
