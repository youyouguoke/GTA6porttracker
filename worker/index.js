// Cloudflare Worker entry point (wrangler.jsonc "main": "worker/index.js").
// Serves the built site from the ASSETS binding and records the site's own
// events in the D1 database bound as DB, table shipsite_events
// (migrations/0001_shipsite_events.sql).

const NAME_RE = /^[a-z][a-z0-9_]{1,39}$/;
// Only the Worker's own code (payment webhook) may write these; a browser
// request carrying one of them is refused with a 400 and stores nothing.
const RESERVED = new Set(["purchase", "refund", "checkout_started", "checkout_completed"]);

function hexId(prefix) {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return prefix + Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function normalizeProps(props) {
  if (!props || typeof props !== "object" || Array.isArray(props)) return {};
  const out = {};
  for (const [k, v] of Object.entries(props)) {
    if (typeof k !== "string" || k.length > 64) continue;
    if (v === null || ["string", "number", "boolean"].includes(typeof v)) {
      if (typeof v === "string" && v.length > 200) continue;
      out[k] = v;
    }
  }
  return out;
}

async function handleEvents(request, env) {
  if (request.method !== "POST") {
    return json({ error: "method_not_allowed" }, 405);
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "bad_json" }, 400);
  }
  if (!body || typeof body !== "object") {
    return json({ error: "bad_body" }, 400);
  }
  const name = typeof body.name === "string" ? body.name : "";
  if (!NAME_RE.test(name)) {
    return json({ error: "bad_name" }, 400);
  }
  if (RESERVED.has(name)) {
    return json({ error: "reserved_name" }, 400);
  }
  const path = typeof body.path === "string" ? body.path.slice(0, 2048) : "/";
  // The visit id only in "session" mode after consent; empty otherwise.
  const sid = typeof body.sid === "string" && /^[0-9a-f]{16}$/.test(body.sid) ? body.sid : "";
  const props = JSON.stringify(normalizeProps(body.props));
  const id = hexId("evt_");
  const occurredAt = new Date().toISOString();

  if (env.DB) {
    try {
      await env.DB.prepare(
        "INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)"
      )
        .bind(id, name, path, props, occurredAt, sid)
        .run();
    } catch (err) {
      // A table made before sid existed gets the column.
      try {
        await env.DB.prepare("ALTER TABLE shipsite_events ADD COLUMN sid TEXT").run();
        await env.DB.prepare(
          "INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)"
        )
          .bind(id, name, path, props, occurredAt, sid)
          .run();
      } catch (err2) {
        return json({ error: "store_failed" }, 500);
      }
    }
    // Rows older than 90 days are deleted; never let that break the response.
    env.DB.prepare(
      "DELETE FROM shipsite_events WHERE occurred_at < ?"
    )
      .bind(new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString())
      .run()
      .catch(() => {});
  }

  return json({ ok: true, id });
}

// The analytics tags (Clarity included) are served from the site's own
// settings in D1 (migrations/0002_analytics_settings.sql), never from a
// checked-in config file.
async function handleSettings(request, env) {
  if (request.method !== "GET") {
    return json({ error: "method_not_allowed" }, 405);
  }
  if (!env.DB) {
    return json({ error: "not_configured" }, 503);
  }
  try {
    const row = await env.DB.prepare(
      "SELECT value FROM site_settings WHERE key = ?"
    )
      .bind("analyticsTags")
      .first();
    if (!row || !row.value) {
      return json({ error: "not_stored" }, 503);
    }
    const analyticsTags =
      row.value && typeof JSON.parse(row.value) === "object" && !Array.isArray(JSON.parse(row.value))
        ? JSON.parse(row.value)
        : {};
    // The Clarity project id is stored in site_settings (migrations/0004_clarity_settings.sql)
    // and served inside analyticsTags as the raw id plus a ready-to-inject loader
    // tag, so the live page loads Clarity from the site's own settings.
    try {
      const clarityRow = await env.DB.prepare(
        "SELECT value FROM site_settings WHERE key = ?"
      )
          .bind("clarity")
          .first();
      if (clarityRow && clarityRow.value) {
        const clarityId = String(JSON.parse(clarityRow.value)).replace(/[^a-z0-9]/gi, "");
        if (clarityId) {
          analyticsTags.clarity = clarityId;
          analyticsTags.clarityTag = `<script type="text/javascript" src="https://www.clarity.ms/tag/${clarityId}"></script>`;
        }
      }
    } catch {
      // Optional: an older database without the clarity row still serves the tags.
    }
    // Adsterra settings (Social Bar script URL, 728x90 banner key, Smartlink,
    // 320x50 banner and Native Banner) are stored the same way
    // (migrations/0003_ads_settings.sql, migrations/0007_adsterra_native_banner.sql);
    // optional so an older database without that row still serves analytics tags.
    let adSettings = null;
    try {
      const adRow = await env.DB.prepare(
        "SELECT value FROM site_settings WHERE key = ?"
      )
        .bind("adSettings")
        .first();
      if (adRow && adRow.value) adSettings = JSON.parse(adRow.value);
    } catch {
      adSettings = null;
    }
    return json({ analyticsTags, adSettings }, 200);
  } catch {
    return json({ error: "settings_failed" }, 500);
  }
}

// The analytics tags (GA4, GTM, Clarity, Cloudflare, Plausible) read from D1
// (migrations/0006_analytics_tags.sql) for the page script to fetch.
async function handleSiteConfig(request, env) {
  if (request.method !== "GET") {
    return json({ error: "method_not_allowed" }, 405);
  }
  if (!env.DB) {
    return json({ error: "not_configured" }, 503);
  }
  try {
    const row = await env.DB.prepare(
      "SELECT value FROM site_settings WHERE key = ?"
    )
      .bind("analyticsTags")
      .first();
    if (!row || !row.value) {
      return json({ error: "not_stored" }, 503);
    }
    const analyticsTags = JSON.parse(row.value);
    if (!analyticsTags || typeof analyticsTags !== "object" || Array.isArray(analyticsTags)) {
      return json({ error: "not_stored" }, 503);
    }
    return json({ analyticsTags }, 200);
  } catch {
    return json({ error: "settings_failed" }, 500);
  }
}

// Adsterra ad hosts (Social Bar and 320x50 banner on bauval.org, Smartlink on
// araplhn.org, 728x90 banner loader on www.highperformanceformat.com) plus the
// existing analytics hosts (GTM/GA4, Clarity, Cloudflare Insights, Plausible).
const AD_HOSTS = "https://bauval.org https://araplhn.org https://www.highperformanceformat.com";
const ANALYTICS_HOSTS =
  "https://www.googletagmanager.com https://www.clarity.ms https://static.cloudflareinsights.com https://plausible.shipsolo.io";
const CSP = [
  "default-src * data: blob: 'unsafe-inline' 'unsafe-eval'",
  `script-src 'self' 'unsafe-inline' 'unsafe-eval' ${AD_HOSTS} ${ANALYTICS_HOSTS}`,
  `script-src-elem 'self' 'unsafe-inline' ${AD_HOSTS} ${ANALYTICS_HOSTS} https://www.google-analytics.com`,
  `connect-src 'self' ${AD_HOSTS} ${ANALYTICS_HOSTS} https://www.google-analytics.com https://api.github.com`,
  `frame-src 'self' ${AD_HOSTS} ${ANALYTICS_HOSTS} https://www.googletagmanager.com`,
  `frame-ancestors 'self'`,
  "img-src 'self' data: blob: https:",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
].join("; ");

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    // /gta-port-tracker was merged into /gta-6-port-tracker (strat-2026-12-25-f276bc54);
    // exact match including the trailing-slash variant, everything else unaffected.
    if (url.pathname === "/gta-port-tracker" || url.pathname === "/gta-port-tracker/") {
      return new Response(null, {
        status: 301,
        headers: { Location: "https://gta6porttracker.app/gta-6-port-tracker/" },
      });
    }
    if (url.pathname === "/api/_site/events") {
      return handleEvents(request, env);
    }
    if (url.pathname === "/api/_site/settings") {
      return handleSettings(request, env);
    }
    if (url.pathname === "/api/_site/config") {
      return handleSiteConfig(request, env);
    }
    const response = await env.ASSETS.fetch(request);
    if (!response || !response.headers) return response;
    const headers = new Headers(response.headers);
    headers.set("Content-Security-Policy", CSP);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
