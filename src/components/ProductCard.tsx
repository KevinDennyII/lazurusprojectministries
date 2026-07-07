"use client";

import Image from "next/image";
import { useCallback } from "react";
import type { ShopProduct } from "@/data/products";
import { formatCents } from "@/lib/format";
import { useAsyncAction } from "@/hooks/useAsyncAction";
import { Button } from "./Button";

interface ProductCardProps {
  product: ShopProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const buildBody = useCallback(
    () => ({ productId: product.id, quantity: 1 }),
    [product.id],
  );

  const { execute, loading, error } = useAsyncAction({
    endpoint: "/api/checkout",
    buildBody,
  });

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-surface transition-all hover:border-accent/30 hover:shadow-[var(--shadow-glow)]">
      <div className="relative aspect-[3/4] overflow-hidden bg-black/40">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-white">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-accent">
            {formatCents(product.priceInCents)}
          </span>
          <Button
            type="button"
            variant="secondary"
            disabled={loading}
            onClick={execute}
            className="!px-4 !py-2 !text-xs"
          >
            {loading ? "..." : "Add to Cart"}
          </Button>
        </div>
        {error && (
          <p className="mt-2 text-xs text-red-400" role="alert">
            {error}
          </p>
        )}
      </div>
    </article>
  );
}
