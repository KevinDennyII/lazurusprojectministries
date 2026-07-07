import { z } from "zod";

const MAX_DONATION_CENTS = 1_000_000; // $10,000 cap

export const donationSchema = z.object({
  amountInCents: z
    .number()
    .int()
    .min(100, "Minimum donation is $1.00")
    .max(MAX_DONATION_CENTS, "Maximum donation exceeded"),
  frequency: z.enum([
    "one-time",
    "weekly",
    "monthly",
    "quarterly",
    "annual",
  ]),
  coverFees: z.boolean().default(false),
});

export const checkoutSchema = z.object({
  productId: z.string().min(1).max(64),
  quantity: z.number().int().min(1).max(10).default(1),
});

export type DonationInput = z.infer<typeof donationSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;

export function applyFeeCoverage(amountInCents: number): number {
  return Math.round(amountInCents * 1.03);
}
