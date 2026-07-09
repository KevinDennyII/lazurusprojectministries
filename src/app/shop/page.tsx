import type { Metadata } from "next";
import { DonationForm } from "@/components/DonationForm";
import { ProductCard } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { ShopHero } from "@/components/ShopHero";
import { SHOP_PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Christ-centered products and donations supporting the mission of walking young men into biblical manhood.",
};

export default function ShopPage() {
  return (
    <>
      <ShopHero />

      <Section eyebrow="Guidebooks" title="Guidebooks & Resources">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SHOP_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Give"
        title="Support the Mission"
        subtitle="Give a one-time or recurring gift to fuel discipleship resources and mentorship."
        dark
      >
        <div className="mx-auto max-w-xl">
          <div className="card rounded-2xl p-8 sm:p-10">
            <DonationForm />
          </div>
        </div>
      </Section>
    </>
  );
}
