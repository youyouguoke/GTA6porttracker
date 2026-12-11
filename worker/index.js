// Cloudflare Worker: serves the Astro static output (ASSETS) and the site's event route.
// POST /api/_site/events stores one event in the D1 bound as DB, table shipsite_events.

// Names only the Worker's own payment code may write (with an "evs_" id).
const RESERVED_NAMES = new Set(["purchase", "refund", "checkout_started", "checkout_completed"]);
const NAME_RE = /^[a-z][a-z0-9_]{1,39}$/;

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

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/api/_site/events") {
      if (request.method !== "POST") {
        return json({ error: "method_not_allowed" }, 405);
      }

      let body;
      try {
        body = await request.json();
      } catch {
        return json({ error: "bad_json" }, 400);
      }

      const name = typeof body?.name === "string" ? body.name : "";
      if (RESERVED_NAMES.has(name)) {
        // Only the Worker's own payment handlers write these; a page's report is no payment.
        return json({ error: "reserved_name" }, 400);
      }
      if (!NAME_RE.test(name)) {
        return json({ error: "bad_name" }, 400);
      }

      const path = typeof body.path === "string" ? body.path.slice(0, 512) : "/";
      const sid = typeof body.sid === "string" && /^[0-9a-f]{16}$/.test(body.sid) ? body.sid : "";
      const props = {};
      if (body.props && typeof body.props === "object" && !Array.isArray(body.props)) {
        const entries = Object.entries(body.props).slice(0, 8);
        for (const [k, v] of entries) {
          if (v === null || ["string", "number", "boolean"].includes(typeof v)) {
            props[k] = typeof v === "string" ? v.slice(0, 100) : v;
          }
        }
      }

      try {
        await env.DB.prepare(
          "DELETE FROM shipsite_events WHERE occurred_at < ?"
        )
          .bind(new Date(Date.now() - 90 * 86400_000).toISOString())
          .run();

        await env.DB.prepare(
          "INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)"
        )
          .bind(
            hexId("evt_"),
            name,
            path,
            JSON.stringify(props),
            new Date().toISOString(),
            sid
          )
          .run();
      } catch (err) {
        if (String(err).includes("no such table: shipsite_events")) {
          return json({ error: "events_table_missing" }, 503);
        }
        return json({ error: "db_error" }, 500);
      }

      return json({ ok: true }, 202);
    }

    return env.ASSETS.fetch(request);
  },
};
