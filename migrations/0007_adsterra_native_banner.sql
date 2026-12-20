-- Shipsite site settings: Adsterra Native Banner settings served from the D1
-- bound as DB. Mirrors migrations/0005_adsterra_update.sql: the value lives in
-- the site_settings table, never in a checked-in config file. Adds the Native
-- Banner (async loader on bauval.org) alongside the existing Social Bar,
-- Smartlink and the two banners, which are kept exactly as they were.
-- Idempotent: re-running keeps the same stored settings.
INSERT INTO site_settings (key, value, updated_at) VALUES (
  'adSettings',
  '{"socialBar":"https://bauval.org/14/34a3b78d28dd4bc8a4876f2389b0f9eb","banner":{"key":"6049b0eb5eaaa46e1a77de890e5a2f27","format":"iframe","height":90,"width":728,"src":"https://www.highperformanceformat.com/6049b0eb5eaaa46e1a77de890e5a2f27/invoke.js"},"smartlink":"https://araplhn.org/4/99034cde3df8ebbc330cd697ea769c01","banner320x50":{"key":"e4672b99ea393636b0447db5f783abb0","format":"iframe","height":50,"width":320,"src":"https://bauval.org/22/e4672b99ea393636b0447db5f783abb0"},"nativeBanner":{"enable":true,"key":"0fb8a6a7d44c9772b4e82a72ec2fc214","containerId":"container-0fb8a6a7d44c9772b4e82a72ec2fc214","src":"https://bauval.org/21/0fb8a6a7d44c9772b4e82a72ec2fc214/invite.js"}}',
  '2025-01-01T00:00:00.000Z'
) ON CONFLICT(key) DO UPDATE SET
  value = excluded.value,
  updated_at = excluded.updated_at;
