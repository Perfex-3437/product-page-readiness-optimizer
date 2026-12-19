# Architecture and design

## Design direction

The interface uses a quiet editorial dashboard style: cream canvas, dark ink typography, muted green signal color, and a single lime accent. The layout uses a wide reading column with a compact audit panel rather than a generic centered SaaS grid.

The score card is the visual signature. Red, amber, and green states make a silent screen recording understandable without narration. Small mono labels create a diagnostic-tool feel while the body typography stays readable for operators.

## Technical architecture

Next.js App Router serves the dashboard and two route handlers. `lib/audit.ts` parses HTML with Cheerio, evaluates the twelve rules, extracts product facts, and creates a deterministic fix pack. `/api/audit` owns URL fetching, SSRF checks, response limits, and an in-memory IP throttle. `/api/verify-license` calls Gumroad server-side and returns only a boolean state. There is no database in v1.
