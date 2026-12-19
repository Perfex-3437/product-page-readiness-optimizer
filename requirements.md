# Product requirements

The MVP audits a public product page or pasted HTML/text and returns a deterministic 0–100 readiness score. It supports apparel, electronics, and skincare categories; 12 weighted checks; a free result view; and a paid Gumroad-unlocked fix pack.

The app does not require store login, Shopify credentials, customer data, or an LLM. URL fetches must reject private/local hosts, credential-bearing URLs, oversized responses, and non-HTML/text responses. Missing facts must produce placeholders rather than invented claims.
