# Product Page Readiness & AI-Shopping Optimizer

A Vercel-ready MVP for Shopify, TikTok Shop, and other e-commerce sellers. Paste a public product URL or HTML/text fallback to receive a 0–100 readiness score, a 12-check breakdown, and a deterministic fix pack based on the facts actually present on the page.

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

- `GUMROAD_PRODUCT_ID` — Gumroad product ID used by the server-side license route.
- `LICENSE_SECRET` — reserved for a future signed paid-session cookie.
- `NEXT_PUBLIC_APP_URL` — local or production app URL.

The free audit works without Gumroad configuration. Paid unlock verification remains locked until a valid product ID and license are configured.

## Deploy to Vercel

Import the repository into Vercel, keep the Next.js framework preset, and add the environment variables in Project Settings. Vercel detects the build command from `package.json`; no database is required.

## Scoring

The twelve checks cover title, meta description, description depth, category-specific specs, tables/charts, FAQs, Product JSON-LD, reviews, image alt text, shipping/returns, factual blocks, and social/price clarity. The weights are defined in `lib/rules.ts` and total 100.

## Security boundaries

URL auditing rejects credential-bearing URLs, local and private host patterns, metadata hosts, non-HTML responses, responses larger than 1.5MB, and requests that exceed the in-memory per-IP throttle. The app does not ask for store logins, Shopify keys, customer data, or private product information.

This is a public-page optimization checklist. It is not a guarantee of sales, search ranking, AI shopping placement, or legal/regulatory compliance.
