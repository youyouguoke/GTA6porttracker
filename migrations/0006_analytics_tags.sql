-- Shipsite site settings: the analytics tags served from the D1 bound as DB.
-- Mirrors migrations/0002_analytics_settings.sql: the value lives in the
-- site_settings table (created by 0002 if it does not exist yet), never in a
-- checked-in config file. Idempotent: re-running keeps the same stored tags.
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

INSERT INTO site_settings (key, value, updated_at) VALUES (
  'analyticsTags',
  '{"ga4":"G-K9DE909FK2","clarity":"zr7nx7er7o","cloudflare":"7007157b30124724ad1f779bcc349155","gtm":"GTM-MD2ZZRTX","plausible":{"src":"https://plausible.shipsolo.io/js/script.js","domain":"gta6porttracker.app"}}',
  '2025-01-01T00:00:00.000Z'
) ON CONFLICT(key) DO UPDATE SET
  value = excluded.value,
  updated_at = excluded.updated_at;
