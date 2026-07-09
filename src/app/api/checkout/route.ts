import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/api";
import { SHOP_PRODUCTS } from "@/data/products";
import { getSiteUrl, getStripe, isStripeConfigured } from "@/lib/stripe";
import { checkoutSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    if (!isStripeConfigured()) {
      return NextResponse.json(
        {
          error:
            "Payments are not yet configured. Please contact info@lazarusprojectministries.org to place an order.",
        },
        { status: 503 },
      );
    }

    const bodyResult = await readJsonBody(request);
    if (!bodyResult.ok) {
      return bodyResult.response;
    }

    const parsed = checkoutSchema.safeParse(bodyResult.data);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request" },
        { status: 400 },
      );
    }

    const product = SHOP_PRODUCTS.find((p) => p.id === parsed.data.productId);

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const stripe = getStripe();
    const siteUrl = getSiteUrl();

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.name,
              description: product.description,
              images: [`${siteUrl}${product.image}`],
            },
            unit_amount: product.priceInCents,
          },
          quantity: parsed.data.quantity,
        },
      ],
      success_url: `${siteUrl}/shop?success=true`,
      cancel_url: `${siteUrl}/shop?canceled=true`,
      metadata: {
        productId: product.id,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch {
    return NextResponse.json(
      { error: "Unable to create checkout session" },
      { status: 500 },
    );
  }
}
