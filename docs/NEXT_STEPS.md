# Next Steps — Stripe, Deployment & Coffee Waitlist

This guide covers the three integration paths called out after the initial redesign. Complete them in order if you are moving toward production.

---

## 1. Run Locally (Start Here)

### Prerequisites

- Node.js 20+ and npm
- Git (optional)

### First-time setup

```bash
cd /Users/ohhdennyservicesllc/Documents/workspace/lazurusprojectministries

# Install dependencies
npm install

# Download brand images (one-time; skips files that already exist)
bash scripts/download-images.sh

# Create local environment file
cp .env.example .env.local
```

### Start the dev server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

### Pages to verify

| URL | What to check |
|-----|----------------|
| http://localhost:3000 | Hero, story, pillars, commitment section |
| http://localhost:3000/resources | Guidebooks by status (Available / Coming Soon / In Development) |
| http://localhost:3000/get-involved | Partnership imagery and contact CTA |
| http://localhost:3000/shop | Product cards + donation form |
| http://localhost:3000/coffee | Four roasts, hero, email waitlist form |

### Without Stripe configured

The site runs fully for browsing. On **Shop**, clicking **Donate** or **Add to Cart** returns a friendly 503 message:

> *Payments are not yet configured. Please contact info@lazarusprojectministries.org*

This is intentional — no secrets are required to preview the redesign.

### Useful commands

```bash
npm run build   # Production build (CI / pre-deploy check)
npm run start   # Serve production build locally
npm run lint    # ESLint
```

---

## 2. Stripe Setup

Stripe Checkout handles all card data. Your server never sees PANs, CVVs, or raw card numbers (PCI scope stays minimal).

### Step 2.1 — Create a Stripe account

1. Go to [https://dashboard.stripe.com/register](https://dashboard.stripe.com/register)
2. Complete business verification when ready for live payments (test mode works immediately)

### Step 2.2 — Get API keys

1. Open [Stripe Dashboard → Developers → API keys](https://dashboard.stripe.com/test/apikeys)
2. Copy the **Secret key** (starts with `sk_test_` in test mode)
3. Add to `.env.local`:

```env
STRIPE_SECRET_KEY=sk_test_your_key_here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Security:** Never commit `.env.local`. Never expose `STRIPE_SECRET_KEY` to the client or prefix it with `NEXT_PUBLIC_`.

### Step 2.3 — Test donations

1. Restart the dev server after changing `.env.local`
2. Go to **http://localhost:3000/shop**
3. Select a preset ($10–$40) or enter a custom amount
4. Choose frequency (one-time, weekly, monthly, etc.)
5. Click **Donate** — you should redirect to Stripe Checkout
6. Use test card: `4242 4242 4242 4242`, any future expiry, any CVC

### Step 2.4 — Test product purchases

1. On the Shop page, click **Add to Cart** on a guidebook
2. Complete Checkout with the same test card
3. You should return to `/shop?success=true`

### Step 2.5 — Go live

1. Toggle Stripe to **Live mode**
2. Copy the live secret key (`sk_live_...`)
3. Set live key in your hosting provider's environment variables (not in git)
4. Update `NEXT_PUBLIC_SITE_URL` to `https://www.lazarusprojectministries.org`

### API routes involved

| Route | Purpose |
|-------|---------|
| `POST /api/donate` | Creates Checkout session for one-time or recurring donations |
| `POST /api/checkout` | Creates Checkout session for guidebook purchases |

### Adjusting products or prices

Edit `src/data/products.ts` — prices are in **cents** (e.g. `2499` = $24.99).

---

## 3. Deployment (Netlify)

This prototype includes a `netlify.toml` at the repo root. [Netlify supports Next.js 16 with zero extra configuration](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/) via the OpenNext adapter — API routes (`/api/donate`, `/api/checkout`) run as serverless functions automatically.

### Step 3.1 — Push to GitHub

```bash
git add .
git commit -m "Add Next.js prototype for Lazarus Project website"
git push origin main
```

Remote: `https://github.com/KevinDennyII/lazurusprojectministries.git`

### Step 3.2 — Create the Netlify site

1. Go to [https://app.netlify.com/start](https://app.netlify.com/start)
2. **Import from Git** → choose GitHub → select `lazurusprojectministries`
3. Netlify should auto-detect **Next.js**. Build settings (from `netlify.toml`):
   - **Build command:** `npm run build`
   - **Node version:** 20
4. Click **Deploy** (no env vars required for the prototype browse-only deploy)

### Step 3.3 — Environment variables (when ready)

In Netlify → **Site configuration → Environment variables**:

| Variable | Value | Required for prototype? |
|----------|-------|-------------------------|
| `NEXT_PUBLIC_SITE_URL` | `https://YOUR-SITE.netlify.app` (then your custom domain) | Optional now; required for Stripe redirects |
| `STRIPE_SECRET_KEY` | `sk_test_...` or `sk_live_...` | No — shop shows a friendly message until set |

After adding variables, trigger **Deploys → Trigger deploy → Clear cache and deploy**.

### Step 3.4 — Custom domain

1. Netlify → **Domain management → Add a domain**
2. Add `www.lazarusprojectministries.org` (and apex if desired)
3. Update DNS at your registrar with the records Netlify provides
4. SSL is provisioned automatically

### Step 3.5 — Cut over from Squarespace

1. Verify the Netlify `.netlify.app` URL first — all 5 pages, mobile nav, images
2. Lower DNS TTL a day before migration
3. Point domain DNS from Squarespace to Netlify
4. Update `NEXT_PUBLIC_SITE_URL` to your production domain
5. Keep Squarespace until email/forms are fully migrated

### Alternative: Vercel

Vercel also works with zero config for this project. Same env vars apply in the Vercel dashboard.

### Pre-deploy checklist

- [ ] `npm run build` passes locally
- [ ] All 18 images present in `public/images/`
- [ ] `STRIPE_SECRET_KEY` set in hosting dashboard
- [ ] `NEXT_PUBLIC_SITE_URL` matches production domain
- [ ] Test donation + purchase in Stripe test mode on preview URL
- [ ] Update social links in `src/components/Footer.tsx`
- [ ] Verify product prices in `src/data/products.ts`

---

## 4. Coffee Waitlist — Email Service

The coffee page (`/coffee`) has a **Notify Me** form. It currently shows a success message client-side only — emails are **not** persisted or sent anywhere yet.

### Option A — Resend (recommended for simplicity)

Good for transactional email and small lists.

1. Create account at [https://resend.com](https://resend.com)
2. Verify your domain (`lazarusprojectministries.org`)
3. Install SDK: `npm install resend`
4. Add to `.env.local`:

```env
RESEND_API_KEY=re_your_key_here
COFFEE_WAITLIST_TO=info@lazarusprojectministries.org
```

5. Create `src/app/api/coffee-waitlist/route.ts`:

```typescript
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const schema = z.object({
  email: z.string().email().max(254),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  await resend.emails.send({
    from: "Lazarus Coffee <coffee@lazarusprojectministries.org>",
    to: process.env.COFFEE_WAITLIST_TO!,
    subject: "New coffee waitlist signup",
    text: `New signup: ${parsed.data.email}`,
  });

  return NextResponse.json({ ok: true });
}
```

6. Update `CoffeeNotifyForm.tsx` to `POST` to `/api/coffee-waitlist` instead of local-only state.

### Option B — Mailchimp / ConvertKit

Better if you want a full marketing list with automations.

1. Create an audience/list in your provider
2. Use their API or embedded form endpoint
3. Add API key to env vars (server-side only)
4. POST subscriber email from `/api/coffee-waitlist`

### Option C — Database + admin export

For full ownership of subscriber data.

1. Add [Vercel Postgres](https://vercel.com/storage/postgres), Supabase, or PlanetScale
2. Store `{ email, created_at }` in a `coffee_waitlist` table
3. Export CSV from dashboard when coffee launches

### Security notes (GRC-aligned)

- Validate email with Zod on the server — never trust client input
- Rate-limit `/api/coffee-waitlist` (e.g. Vercel middleware or Upstash Redis)
- Do not log full email addresses in production stdout
- Use HTTPS only in production
- Add honeypot field or Turnstile if spam becomes an issue

---

## 5. Environment Variable Reference

| Variable | Required | Client-safe? | Description |
|----------|----------|--------------|-------------|
| `STRIPE_SECRET_KEY` | For payments | **No** | Stripe secret key |
| `NEXT_PUBLIC_SITE_URL` | For Stripe redirects | Yes | Canonical site URL |
| `RESEND_API_KEY` | For waitlist (Option A) | **No** | Resend API key |
| `COFFEE_WAITLIST_TO` | For waitlist (Option A) | **No** | Inbox for new signups |

---

## 6. Support

- **Ministry contact:** info@lazarusprojectministries.org
- **Stripe docs:** [https://docs.stripe.com/checkout](https://docs.stripe.com/checkout)
- **Next.js deployment:** [https://nextjs.org/docs/app/getting-started/deploying](https://nextjs.org/docs/app/getting-started/deploying)
