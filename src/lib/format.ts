const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/** Single source of truth for currency display (Joy of React: SSOT) */
export function formatCents(cents: number): string {
  return currencyFormatter.format(cents / 100);
}

export function parseDollarsToCents(input: string): number {
  const dollars = parseFloat(input);
  if (Number.isNaN(dollars)) return 0;
  return Math.round(dollars * 100);
}
