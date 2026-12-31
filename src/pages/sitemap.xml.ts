import type { APIRoute } from "astro";
import { projects, gpus, updates, benchmarksForGpu } from "../lib/data";
import { ROUTE_LOCALES, localeUrl } from "../i18n/routes";

const site = "https://gta6porttracker.app";

// Single-file sitemap (replaces @astrojs/sitemap's index + sitemap-0.xml split).
// noindexed pages (thin GPU pages) are excluded — a sitemap must only list indexable URLs.

const staticPages = [
  "/",
  "/gta-6-port-tracker/",
  "/cgbj-victory-based/",
  "/gpu/",
  "/fps/",
  "/updates/",
  "/pc-release-date/",
  "/port-progress/",
  "/system-requirements/",
  "/remote-play/",
  "/safety/fake-downloads/",
  "/faq/",
  "/methodology/",
  "/sources/",
  "/corrections/",
  "/about/",
  "/privacy/",
];

const lastmod = projects
  .flatMap((p) => [p.verified_at, p.last_data_change].filter(Boolean) as string[])
  .map((d) => d.slice(0, 10))
  .sort()
  .at(-1)!;

// Timeline entries come from updates and stage-history dates — its lastmod is the newest of those.
const timelineLastmod = [
  ...updates.map((u) => (u.updated_at ?? u.published_at).slice(0, 10)),
  ...projects.flatMap((p) => (p.stage_history ?? []).map((h) => h.date.slice(0, 10))),
].sort().at(-1)!;

const urls: { loc: string; lastmod?: string }[] = [
  ...staticPages.map((p) => ({ loc: `${site}${p}`, lastmod })),
  { loc: `${site}/projects/`, lastmod },
  { loc: `${site}/timeline/`, lastmod: timelineLastmod },
  ...projects.map((p) => ({
    loc: `${site}/projects/${p.slug}/`,
    lastmod: (p.last_data_change ?? p.verified_at ?? lastmod).slice(0, 10),
  })),
  ...gpus
    .filter((g) => benchmarksForGpu(g.id).length >= 2) // matches the noindex rule on GPU pages
    .map((g) => ({ loc: `${site}/gpu/${g.slug}/`, lastmod: g.updated_at?.slice(0, 10) ?? lastmod })),
];

// Localized URLs mirror the EN sitemap exactly: only matrix rows whose EN page is
// indexable (listed here) get a localized entry — noindexed GPU pages stay out of
// the sitemap in every locale.
const enPathSet = new Set(urls.map((u) => u.loc.replace(site, "")));
const localizedUrls = Object.entries(ROUTE_LOCALES).flatMap(([enPath, locales]) =>
  enPathSet.has(enPath)
    ? locales.map((l) => ({ loc: `${site}${localeUrl(enPath, l)}`, lastmod }))
    : []
);

const allUrls = [...urls, ...localizedUrls];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join("\n")}
</urlset>
`;

export const GET: APIRoute = () =>
  new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
