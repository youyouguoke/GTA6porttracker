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

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/_site/events") {
      return handleEvents(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
