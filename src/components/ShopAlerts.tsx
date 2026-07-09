"use client";

import { useSearchParams } from "next/navigation";

export function ShopAlerts() {
  const params = useSearchParams();

  if (params.get("success") === "true" || params.get("donated") === "true") {
    return (
      <div
        className="mt-6 rounded-lg border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent"
        role="status"
      >
        Thank you for your support! Your contribution helps young men rise into
        biblical manhood.
      </div>
    );
  }

  if (params.get("canceled") === "true") {
    return (
      <div
        className="mt-6 rounded-lg border border-border-subtle bg-surface px-4 py-3 text-sm text-muted"
        role="status"
      >
        Checkout was canceled. You can try again whenever you are ready.
      </div>
    );
  }

  return null;
}
