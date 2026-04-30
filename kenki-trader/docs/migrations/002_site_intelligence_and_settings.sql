-- ============================================================
-- Migration 002: site_intelligence + site_settings tables
-- Run in Supabase SQL Editor (Dashboard → SQL Editor → New query)
-- ============================================================

-- ─── 1. site_intelligence ────────────────────────────────────
-- Stores all visitor tracking events from VisitorTracker.tsx
-- and the /api/analytics route handler.

CREATE TABLE IF NOT EXISTS site_intelligence (
  id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  fingerprint_id  TEXT,                          -- browser fingerprint (FingerprintJS)
  session_id      TEXT,                          -- sessionStorage session UUID
  event_name      TEXT        NOT NULL,          -- e.g. "page_view", "chat_query"
  path            TEXT,                          -- URL path
  product_slug    TEXT,                          -- extracted from /inventory/[slug]
  referrer        TEXT,                          -- document.referrer
  country         TEXT,                          -- from ipapi.co
  city            TEXT,
  region          TEXT,
  ip              TEXT,
  user_agent      TEXT,
  payload         JSONB,                         -- event-specific data (chat queries, etc.)
  lead_id         UUID,                          -- FK to leads/contacts if applicable
  query           TEXT,                          -- search query text if relevant
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_si_path          ON site_intelligence (path);
CREATE INDEX IF NOT EXISTS idx_si_fingerprint   ON site_intelligence (fingerprint_id);
CREATE INDEX IF NOT EXISTS idx_si_session       ON site_intelligence (session_id);
CREATE INDEX IF NOT EXISTS idx_si_product_slug  ON site_intelligence (product_slug) WHERE product_slug IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_si_country       ON site_intelligence (country) WHERE country IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_si_created_at    ON site_intelligence (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_si_event_name    ON site_intelligence (event_name);

-- Enable RLS
ALTER TABLE site_intelligence ENABLE ROW LEVEL SECURITY;

-- Anon can INSERT (VisitorTracker runs in the browser with anon key)
CREATE POLICY "anon_insert_site_intelligence" ON site_intelligence
  FOR INSERT TO anon
  WITH CHECK (true);

-- Authenticated admins have full access
CREATE POLICY "auth_full_site_intelligence" ON site_intelligence
  FOR ALL TO authenticated
  USING (true)
  WITH CHECK (true);


-- ─── 2. site_settings ────────────────────────────────────────
-- Key-value store for admin-configurable settings:
--   "global_config" → company info, AI keys, WhatsApp
--   "seo_config"    → title template, OG image, verification codes
--   "page_seo_*"    → per-page SEO overrides

CREATE TABLE IF NOT EXISTS site_settings (
  key         TEXT        PRIMARY KEY,
  value       JSONB       NOT NULL,
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Authenticated admins can read/write all settings
CREATE POLICY "auth_full_site_settings" ON site_settings
  FOR ALL TO authenticated
  USING (true)
  WITH CHECK (true);

-- Anon can read public settings (SEO config, page metadata)
-- Comment out if you want settings fully private:
CREATE POLICY "anon_read_site_settings" ON site_settings
  FOR SELECT TO anon
  USING (true);


-- ─── 3. Verify ───────────────────────────────────────────────
SELECT
  table_name,
  (SELECT COUNT(*) FROM information_schema.columns c WHERE c.table_name = t.table_name AND c.table_schema = 'public') AS column_count
FROM information_schema.tables t
WHERE table_schema = 'public'
  AND table_name IN ('site_intelligence', 'site_settings')
ORDER BY table_name;
