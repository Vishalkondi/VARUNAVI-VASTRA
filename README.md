# Varunavi — Storefront

A full-stack ethnic-wear e-commerce site built with **Next.js 15 (App Router) + React 19 + TypeScript**,
**Supabase (Postgres + Auth)**, **Razorpay** checkout, and an **AI Saree Stylist** chat widget powered by Claude.

## What's inside

- **Storefront** — hero slider, category grid, New Arrivals & Best Selling carousels, Quick Hits reels, product catalog with filters, product detail pages, trust-badges strip, dismissible promo bar.
- **Reviews** — star ratings on product cards and detail pages, a public review form, and demo reviews out of the box. Admin can moderate (delete) reviews from Admin → Reviews.
- **Cart & Checkout** — Zustand-powered cart (persisted to the browser), address form, Razorpay payment with signature verification.
- **Admin dashboard** (`/admin`) — Supabase-authenticated: manage products (create/edit/delete), view and update order status, moderate reviews, see revenue/stock stats.
- **AI Saree Stylist** — floating chat widget (bottom-right) that recommends products from your live catalog using the Anthropic API.
- **AI Complete the Look** — on every product page, one click generates a styling suggestion plus a complementary product pick from the catalog.
- **AI product descriptions** — in the admin product form, "Generate with AI" drafts a description from the name/category/fabric.
- **AI reply drafting** — in Admin → Enquiries, "AI draft reply" writes a warm WhatsApp-ready response to a customer enquiry, one click to copy or send.
- Runs with **placeholder products and images out of the box** — no setup required to preview the site.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # fill in the keys below
npm run dev
```

Visit `http://localhost:3000`. Without any env vars set, the site runs fully on the built-in placeholder
catalog (`src/lib/data/products.ts`) — good for a first look.

## Connecting real data

### 1. Supabase (Postgres + Auth)
1. Create a project at supabase.com.
2. In the SQL editor, run `supabase/schema.sql` — this creates the `products` and `orders` tables, sets up
   Row Level Security, and seeds six placeholder products.
3. Copy **Project URL**, **anon public key**, and **service_role key** from Settings → API into `.env.local`.
4. Create your admin login under Authentication → Users (email + password) — that account can sign in at `/admin/login`.
5. Replace the seeded placeholder rows with real products and photography (upload images to Supabase Storage
   and paste the public URLs into the product form, or edit `images` directly in the table).

### 2. Razorpay
1. Get your Key ID and Key Secret from the Razorpay dashboard → Settings → API Keys.
2. Add them to `.env.local` as `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET`.
3. Test with Razorpay's test card/UPI numbers before going live.

### 3. AI features (optional)
1. Get an API key from console.anthropic.com.
2. Add it as `ANTHROPIC_API_KEY` in `.env.local`.
3. This one key powers all four AI features — the Saree Stylist, Complete the Look, admin description
   generation, and admin reply drafting. The last two are gated to signed-in admins (they call
   `isAdminRequest()` server-side), so they can't be triggered or abused by anonymous visitors.

## Branding

- Logo lives at `public/logo.png` (your uploaded Varunavi lotus wordmark).
- Color tokens and fonts are defined in `src/app/globals.css` (`--color-*` variables) — deep maroon,
  antique gold, and bottle green, paired with Cinzel (display) and Jost (body).
- The gold dashed motif between sections (`BorderMotif.tsx`) is a nod to a saree's zari border.

## Deploying

Works out of the box on Vercel: connect the repo, add the same environment variables
from `.env.local` in the Vercel project settings, and deploy. `src/proxy.ts` (Next.js's network-boundary
file, formerly named `middleware.ts`) protects `/admin/*` routes automatically.

## CI/CD (GitHub Actions)

Two workflows live in `.github/workflows/`:

### `ci.yml` — runs on every push and pull request to `main`
Installs dependencies, then runs lint → typecheck → build, in that order. This requires **no setup** —
it works immediately on a fresh clone, since the app is designed to build and run without any env vars.
If you *do* want the build step to use your real keys (e.g. to catch a Supabase/Razorpay integration
issue at CI time rather than at runtime), add these as **repository secrets** and the workflow will pick
them up automatically — none are required:

| Secret name | Used for |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key |
| `RAZORPAY_KEY_ID` | Razorpay key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay key secret |
| `ANTHROPIC_API_KEY` | AI Saree Stylist |
| `NEXT_PUBLIC_SITE_URL` | Sitemap/OG image base URL |

### `deploy.yml` — deploys to Vercel on push to `main`
**Opt-in only** — it skips cleanly (no red ✗) until you add a `VERCEL_TOKEN` repository secret, so it
won't get in your way if you're not using Vercel or haven't set it up yet. To enable it:

1. In your Vercel project → Settings → General, copy the **Project ID**.
2. In your Vercel account → Settings, copy the **Team/Org ID**.
3. Create a **Vercel Access Token**: Vercel → Settings → Tokens → Create.
4. In GitHub: Repo → Settings → Secrets and variables → Actions → **New repository secret**, and add:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
5. Push to `main`, or trigger it manually from the **Actions** tab (`Deploy to Vercel` → Run workflow).

If you deploy somewhere other than Vercel (Netlify, your own server, etc.), just delete `deploy.yml` and
keep `ci.yml` for build validation — or swap the deploy steps for your host's CLI/action.

## Project structure

```
src/
  app/                    # routes (App Router)
    admin/(dashboard)/    # protected admin pages
    api/                  # Razorpay + AI stylist route handlers
    products/, cart/, checkout/
  components/             # UI components
  lib/
    actions/              # server actions (product/order CRUD)
    data/products.ts      # data layer (Supabase or placeholder fallback)
    store/cart-store.ts   # Zustand cart
    supabase/             # browser/server/proxy clients
    types.ts
supabase/schema.sql        # DB schema + RLS policies + seed data
.github/workflows/         # CI (lint/typecheck/build) + optional Vercel deploy
```
