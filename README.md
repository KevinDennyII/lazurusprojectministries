# The Lazarus Project — Website Redesign

A modern rebuild of [lazarusprojectministries.org](https://www.lazarusprojectministries.org/), preserving the original brand colors and imagery while replacing the Squarespace platform with a fast, secure Next.js application.

## Platform Analysis (Original Site)

| Aspect | Finding |
|--------|---------|
| **CMS / Hosting** | [Squarespace](https://www.squarespace.com/) — not Shopify |
| **CDN** | `images.squarespace-cdn.com` |
| **Commerce** | Squarespace Commerce with built-in cart (`/cart`) |
| **Payments** | Squarespace processes payments (typically Stripe on the backend) |
| **Donations** | Preset amounts ($10–$40), custom amount, recurring (weekly/monthly/quarterly/annual), 3% fee coverage |
| **Fonts** | Archivo Black (headings), Space Grotesk (body) |
| **Color Palette** | Gold accent `hsl(48, 98%, 58%)`, charcoal `hsl(220, 3%, 23%)`, bronze `hsl(31, 70%, 48%)` |

### Pages (5)

1. **Home** — Hero, origin story, four pillars, Lazarus Commitment (Creed, Covenant, Coin)
2. **Resources** — Discipleship materials in Available / Coming Soon / In Development
3. **Get Involved** — Partnership and volunteer imagery
4. **Shop** — Guidebooks + donation form (primary ecommerce today)
5. **Coffee** — Four pillar roasts (Courage, Discipline, Faith, Integrity) — coming soon

## Tech Stack

- **Next.js 16** (App Router, React 19)
- **TypeScript** — explicit types, validated API inputs
- **Tailwind CSS v4** — utility layout + CSS custom properties for design tokens
- **Stripe Checkout** — PCI-compliant payments (card data never touches our server)
- **Zod** — request validation at API boundaries

## Design Philosophy

Inspired by [Josh Comeau](https://www.joshwcomeau.com/) — fluid typography, meaningful motion with `prefers-reduced-motion` respect, accessible focus states, and design tokens over magic numbers.

Engineering practices from *Clean Code* and *The Pragmatic Programmer* — small focused modules, clear naming, server/client separation, and configuration over hardcoding.

Security aligned with [Steve Gibson](https://www.grc.com/) / Security Now principles:

- Security headers (CSP, HSTS, X-Frame-Options, etc.)
- Secrets stay server-side only (`STRIPE_SECRET_KEY`)
- Input validation on all API routes
- No sensitive data in client bundles
- HTTPS enforced in production

## Getting Started

```bash
# Install dependencies
npm install

# Download brand images from Squarespace CDN (one-time)
bash scripts/download-images.sh

# Copy environment template and add your Stripe keys
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Full walkthrough:** see [docs/NEXT_STEPS.md](docs/NEXT_STEPS.md) for local setup, Stripe, deployment, and coffee waitlist integration.

## Cleanup Script

Run the full health check anytime (lint, build, security scans):

```bash
npm run cleanup
```

This applies principles from [Joy of React](https://courses.joshwcomeau.com/joy-of-react) / [CSS for JS Devs](https://www.joshwcomeau.com/css-for-js-devs/), *Clean Code*, *The Pragmatic Programmer*, and [Steve Gibson](https://www.grc.com/) security guidance. See [docs/CLEANUP.md](docs/CLEANUP.md) for details.

## Stripe Setup

1. Create a [Stripe account](https://dashboard.stripe.com/register)
2. Copy your **test** secret key to `.env.local`
3. Set `NEXT_PUBLIC_SITE_URL` to your deployment URL
4. Donations and product purchases will redirect to Stripe Checkout

Without Stripe configured, the shop gracefully shows a contact message.

## Project Structure

```
src/
├── app/              # Pages and API routes
├── components/       # Reusable UI components
├── data/             # Content data (resources, coffee, products)
└── lib/              # Site config, Stripe, validation
public/images/        # Brand assets (downloaded from original site)
```

## Deployment

**Primary host: [Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/)** — `netlify.toml` is included. Import the GitHub repo and deploy.

**Step-by-step:** [docs/NEXT_STEPS.md § Deployment](docs/NEXT_STEPS.md#3-deployment-netlify)

## Roadmap

| Item | Status | Doc |
|------|--------|-----|
| Local dev | Ready | [§ 1 Run Locally](docs/NEXT_STEPS.md#1-run-locally-start-here) |
| Stripe payments | Needs `STRIPE_SECRET_KEY` | [§ 2 Stripe Setup](docs/NEXT_STEPS.md#2-stripe-setup) |
| Production deploy | Ready to deploy | [§ 3 Deployment](docs/NEXT_STEPS.md#3-deployment) |
| Coffee waitlist email | UI only — needs API wiring | [§ 4 Coffee Waitlist](docs/NEXT_STEPS.md#4-coffee-waitlist--email-service) |

## License

Apache 2.0 — see [LICENSE](LICENSE).
