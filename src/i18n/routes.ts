// Single source of truth for which routes have translated versions.
// RULE: a matrix row lands in the SAME commit as its translated page(s).
// Never pre-declare a locale — hreflang pointing at a 404 invalidates the cluster.
export type Locale = "en" | "es";

export const LOCALES: Locale[] = ["en", "es"];

/** EN path (Astro trailing-slash form, e.g. "/projects/") -> locales with a live translation. */
export const ROUTE_LOCALES: Record<string, Locale[]> = {
  "/": ["es"],
  "/projects/": ["es"],
  "/projects/americas-recomp/": ["es"],
  "/projects/belobug/": ["es"],
  "/projects/cgbj/": ["es"],
  "/projects/dexnom-victory/": ["es"],
  "/projects/leonida/": ["es"],
  "/projects/tuxbox/": ["es"],
  "/projects/victory/": ["es"],
  "/projects/victory-7900xtx/": ["es"],
  "/projects/victory-fork/": ["es"],
  "/projects/vitoriabr/": ["es"],
  "/projects/xcl/": ["es"],
  "/projects/ztrx/": ["es"],
};

export function esUrl(enPath: string): string {
  return enPath === "/" ? "/es/" : `/es${enPath}`;
}

/** Localized href for navigation: translated version when it exists, EN fallback otherwise. */
export function localizedPath(enPath: string, locale: Locale): string {
  if (locale === "en") return enPath;
  return ROUTE_LOCALES[enPath]?.includes(locale) ? esUrl(enPath) : enPath;
}

export function stripEsPrefix(pathname: string): string {
  if (pathname === "/es" || pathname === "/es/") return "/";
  return pathname.replace(/^\/es(?=\/)/, "");
}

/** Language-switcher target: counterpart page when translated, otherwise the other language's home. */
export function switcherHref(enPath: string, target: Locale): string {
  if (target === "en") return enPath;
  return ROUTE_LOCALES[enPath]?.includes(target) ? esUrl(enPath) : esUrl("/");
}
