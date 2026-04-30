# Analytics Event Plan (Homepage + Conversion Funnel)

This project now captures first-party events through a unified client tracker.

## Event Pipeline

1. UI element with `data-analytics-*` is clicked or submitted.
2. `AnalyticsTracker` listens globally and calls `trackEvent()`.
3. `trackEvent()` forwards to:
   - `window.dataLayer` (if present)
   - `window.gtag` (if present)
   - `window.plausible` (if present)
   - local endpoint `/api/analytics` for first-party ingestion
4. `/api/analytics` normalizes payload and logs in development.

## Core Event Names

- `page_view`
- `navigation_click`
- `cta_click`
- `product_click`
- `inventory_finder_submit`
- `lead_start_quote`
- `lead_submit_quote_form`

## Standard Payload Keys

- `section`: page zone (hero, header, buyer_paths, featured_inventory, etc.)
- `label`: action label
- `type`: primary, secondary, form, navigation, text
- `destination`: URL or channel (whatsapp, email, phone)
- `value`: optional object identifier (e.g. product slug)

## Recommended Next Step for Admin + AI Intelligence

Create a persistent table in Supabase (example: `website_events`) and write from `/api/analytics` so the admin dashboard can query:

- funnel conversion rates by section
- top CTA performance by channel
- buyer-role path performance
- product-level quote starts

Suggested table columns:

- `id uuid primary key`
- `event_name text`
- `section text`
- `label text`
- `event_type text`
- `destination text`
- `value text`
- `path text`
- `query text`
- `user_agent text`
- `referer text`
- `ip_hint text`
- `created_at timestamptz`
