// Shared site event helper: one place that reports every event of the plan.
// Each event goes to Clarity (so recordings can be filtered by funnel step)
// and to the site's own Worker at /api/_site/events, which keeps it in D1.

interface EventProps {
  [key: string]: string | number | boolean | null | undefined;
}

function post(body: unknown) {
  const payload = JSON.stringify(body);
  try {
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      navigator.sendBeacon(
        "/api/_site/events",
        new Blob([payload], { type: "application/json" })
      );
      return;
    }
  } catch {
    /* fall through to fetch */
  }
  fetch("/api/_site/events", {
    method: "POST",
    body: payload,
    keepalive: true,
  })
    .then((r) => r.body?.cancel())
    .catch(() => {
      /* never let analytics break the page */
    });
}

/** Report one event, at the moment it happens. */
export function trackEvent(name: string, props?: EventProps) {
  try {
    window.clarity?.("event", name);
    window.clarity?.("set", "funnel_step", name);
  } catch {
    /* never let analytics break the page */
  }
  post({ name, path: location.pathname, props: props ?? {} });
}

/** page_view: once per page view. Fires only when called, never on import. */
export function trackPageView() {
  const props: EventProps = {};
  const nav = performance.getEntriesByType?.("navigation")?.[0] as
    | { type?: string }
    | undefined;
  const entrance = !document.referrer || (nav && nav.type !== "reload");
  if (entrance) {
    props.entrance = true;
    if (document.referrer) {
      try {
        props.referrer = new URL(document.referrer).hostname;
      } catch {
        /* not a usable referrer */
      }
    }
    const utm = new URLSearchParams(location.search).get("utm_source");
    if (utm) props.utm_source = utm;
  }
  trackEvent("page_view", props);
}
