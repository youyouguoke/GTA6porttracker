-- Shipsite site settings: the Adsterra ad settings served from the D1 bound as DB.
-- Mirrors migrations/0002_analytics_settings.sql: the Social Bar script URL and
-- the 728x90 banner key live in site_settings, never in a checked-in config file.
INSERT INTO site_settings (key, value, updated_at) VALUES (
  'adSettings',
  '{"socialBar":"https://bauval.org/14/34a3b78d28dd4bc8a4876f2389b0f9eb","banner":{"key":"6049b0eb5eaaa46e1a77de890e5a2f27","format":"iframe","height":90,"width":728,"src":"https://www.highperformanceformat.com/6049b0eb5eaaa46e1a77de890e5a2f27/invoke.js"}}',
  '2025-01-01T00:00:00.000Z'
) ON CONFLICT(key) DO UPDATE SET
  value = excluded.value,
  updated_at = excluded.updated_at;
