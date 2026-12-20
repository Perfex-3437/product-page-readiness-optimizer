# Product Page Readiness & AI-Shopping Optimizer

A Cloudflare Pages-ready MVP for Shopify, TikTok Shop, and other e-commerce sellers. Paste a public product URL or HTML/text fallback to receive a 0–100 readiness score, a 12-check breakdown, and a deterministic fix pack based on the facts actually present on the page.

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Deploy to Cloudflare Pages

1. In Cloudflare, open **Workers & Pages → Create application → Pages → Connect to Git**.
2. Select `Perfex-3437/product-page-readiness-optimizer`.
3. Use these build settings:

```text
Framework preset: Next.js (Static HTML Export)
Build command: npm run build
Build output directory: out
Root directory: /
```

4. Add `GUMROAD_PRODUCT_ID` under **Settings → Environment variables** for Preview and Production.
5. Deploy. Cloudflare Pages automatically detects the `functions/` directory and serves the two API routes at `/api/audit` and `/api/verify-license`.

This version intentionally uses a static Next.js export plus Cloudflare Pages Functions. It does not use Next.js server routes, because those are not part of a static Pages deployment. For a fully server-rendered Next.js deployment, use Cloudflare Workers with the OpenNext adapter instead.

## Environment variables

- `GUMROAD_PRODUCT_ID` — Cloudflare Pages environment variable used by the server-side license function.
- `LICENSE_SECRET` — reserved for a future signed paid-session cookie.
- `NEXT_PUBLIC_APP_URL` — local or production app URL.

The free audit works without Gumroad configuration. Paid unlock verification remains locked until a valid product ID and license are configured.

## Security boundaries

URL auditing rejects credential-bearing URLs, local and private host patterns, metadata hosts, non-HTML responses, redirects to blocked hosts, oversized responses, and requests that exceed the in-memory per-IP throttle. Cloudflare Pages Functions run in the Workers runtime, so hostname/IP filtering is performed at the edge; no Node DNS API is used in the Pages function. The app does not ask for store logins, Shopify keys, customer data, or private product information.

## Scoring

The twelve checks cover title, meta description, description depth, category-specific specs, tables/charts, FAQs, Product JSON-LD, reviews, image alt text, shipping/returns, factual blocks, and social/price clarity. The weights are defined in `lib/rules.ts` and total 100.

This is a public-page optimization checklist. It is not a guarantee of sales, search ranking, AI shopping placement, or legal/regulatory compliance.
