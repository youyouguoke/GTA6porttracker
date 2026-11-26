import type { APIRoute } from "astro";
import { projects, gpus, benchmarksForGpu } from "../lib/data";

const site = "https://gta6porttracker.app";

// Single-file sitemap (replaces @astrojs/sitemap's index + sitemap-0.xml split).
// noindexed pages (thin GPU pages) are excluded — a sitemap must only list indexable URLs.

const staticPages = [
  "/",
  "/projects/",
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

const urls: { loc: string; lastmod?: string }[] = [
  ...staticPages.map((p) => ({ loc: `${site}${p}`, lastmod })),
  ...projects.map((p) => ({
    loc: `${site}/projects/${p.slug}/`,
    lastmod: (p.last_data_change ?? p.verified_at ?? lastmod).slice(0, 10),
  })),
  ...gpus
    .filter((g) => benchmarksForGpu(g.id).length >= 2) // matches the noindex rule on GPU pages
    .map((g) => ({ loc: `${site}/gpu/${g.slug}/`, lastmod: g.updated_at?.slice(0, 10) ?? lastmod })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join("\n")}
</urlset>
`;

export const GET: APIRoute = () =>
  new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
