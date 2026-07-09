import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/api";
import { getSiteUrl, getStripe, isStripeConfigured } from "@/lib/stripe";
import { applyFeeCoverage, donationSchema } from "@/lib/validation";

const STRIPE_INTERVAL: Record<
  string,
  { interval: "week" | "month" | "year"; interval_count?: number }
> = {
  weekly: { interval: "week" },
  monthly: { interval: "month" },
  quarterly: { interval: "month", interval_count: 3 },
  annual: { interval: "year" },
};

export async function POST(request: NextRequest) {
  try {
    if (!isStripeConfigured()) {
      return NextResponse.json(
        {
          error:
            "Donations are not yet configured. Please contact info@lazarusprojectministries.org to give.",
        },
        { status: 503 },
      );
    }

    const bodyResult = await readJsonBody(request);
    if (!bodyResult.ok) {
      return bodyResult.response;
    }

    const parsed = donationSchema.safeParse(bodyResult.data);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid donation" },
        { status: 400 },
      );
    }

    const { amountInCents, frequency, coverFees } = parsed.data;
    const finalAmount = coverFees
      ? applyFeeCoverage(amountInCents)
      : amountInCents;

    const stripe = getStripe();
    const siteUrl = getSiteUrl();
    const isRecurring = frequency !== "one-time";

    const session = await stripe.checkout.sessions.create({
      mode: isRecurring ? "subscription" : "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Lazarus Project Ministries Donation",
              description: `Supporting young men in biblical manhood (${frequency})`,
            },
            unit_amount: finalAmount,
            ...(isRecurring && STRIPE_INTERVAL[frequency]
              ? { recurring: STRIPE_INTERVAL[frequency] }
              : {}),
          },
          quantity: 1,
        },
      ],
      success_url: `${siteUrl}/shop?donated=true`,
      cancel_url: `${siteUrl}/shop?canceled=true`,
      metadata: {
        type: "donation",
        frequency,
        coverFees: String(coverFees),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch {
    return NextResponse.json(
      { error: "Unable to process donation" },
      { status: 500 },
    );
  }
}
