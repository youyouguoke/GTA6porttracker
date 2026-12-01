// Single source of truth for which routes have translated versions.
// RULE: a matrix row lands in the SAME commit as its translated page(s).
// Never pre-declare a locale — hreflang pointing at a 404 invalidates the cluster.
export type Locale = "en" | "es" | "ru" | "zh" | "de" | "fr";

export const LOCALES: Locale[] = ["en", "es", "ru", "zh", "de", "fr"];

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  es: "Español",
  ru: "Русский",
  zh: "中文",
  de: "Deutsch",
  fr: "Français",
};

/** EN path (Astro trailing-slash form, e.g. "/projects/") -> locales with a live translation. */
export const ROUTE_LOCALES: Record<string, Locale[]> = {
  "/": ["es", "ru", "zh", "de", "fr"],
  "/projects/": ["es", "ru", "zh", "de", "fr"],
  "/projects/americas-recomp/": ["es", "ru", "zh", "de", "fr"],
  "/projects/belobug/": ["es", "ru", "zh", "de", "fr"],
  "/projects/cgbj/": ["es", "ru", "zh", "de", "fr"],
  "/projects/dexnom-victory/": ["es", "ru", "zh", "de", "fr"],
  "/projects/leonida/": ["es", "ru", "zh", "de", "fr"],
  "/projects/tuxbox/": ["es", "ru", "zh", "de", "fr"],
  "/projects/victory/": ["es", "ru", "zh", "de", "fr"],
  "/projects/victory-7900xtx/": ["es", "ru", "zh", "de", "fr"],
  "/projects/victory-fork/": ["es", "ru", "zh", "de", "fr"],
  "/projects/vitoriabr/": ["es", "ru", "zh", "de", "fr"],
  "/projects/xcl/": ["es", "ru", "zh", "de", "fr"],
  "/projects/ztrx/": ["es", "ru", "zh", "de", "fr"],
  "/gpu/": ["es", "ru", "zh", "de", "fr"],
  "/gpu/rtx-3050/": ["es", "ru", "zh", "de", "fr"],
  "/gpu/rtx-3060/": ["es", "ru", "zh", "de", "fr"],
  "/gpu/rtx-4070/": ["es", "ru", "zh", "de", "fr"],
  "/gpu/rtx-4070-ti-super/": ["es", "ru", "zh", "de", "fr"],
  "/gpu/rx-6700-xt/": ["es", "ru", "zh", "de", "fr"],
  "/gpu/rx-7900-xtx/": ["es", "ru", "zh", "de", "fr"],
  "/gpu/rx-9070-xt/": ["es", "ru", "zh", "de", "fr"],
  "/fps/": ["es", "ru", "zh", "de", "fr"],
  "/system-requirements/": ["es", "ru", "zh", "de", "fr"],
  "/pc-release-date/": ["es", "ru", "zh", "de", "fr"],
  "/faq/": ["es", "ru", "zh", "de", "fr"],
  "/methodology/": ["es", "ru", "zh", "de", "fr"],
  "/sources/": ["es", "ru", "zh", "de", "fr"],
  "/corrections/": ["es", "ru", "zh", "de", "fr"],
  "/updates/": ["es", "ru", "zh", "de", "fr"],
  "/port-progress/": ["es", "ru", "zh", "de", "fr"],
  "/remote-play/": ["es", "ru", "zh", "de", "fr"],
  "/safety/fake-downloads/": ["es", "ru", "zh", "de", "fr"],
  "/about/": ["es", "ru", "zh", "de", "fr"],
  "/privacy/": ["es", "ru", "zh", "de", "fr"],
};

export function localeUrl(enPath: string, locale: Locale): string {
  if (locale === "en") return enPath;
  return enPath === "/" ? `/${locale}/` : `/${locale}${enPath}`;
}

/** @deprecated use localeUrl(enPath, "es") — kept for existing es pages */
export function esUrl(enPath: string): string {
  return localeUrl(enPath, "es");
}

/** Localized href for navigation: translated version when it exists, EN fallback otherwise. */
export function localizedPath(enPath: string, locale: Locale): string {
  if (locale === "en") return enPath;
  return ROUTE_LOCALES[enPath]?.includes(locale) ? localeUrl(enPath, locale) : enPath;
}

export function stripLocalePrefix(pathname: string): string {
  for (const l of LOCALES) {
    if (l === "en") continue;
    if (pathname === `/${l}` || pathname === `/${l}/`) return "/";
    if (pathname.startsWith(`/${l}/`)) return pathname.replace(new RegExp(`^\\/${l}(?=\\/)`), "");
  }
  return pathname;
}

/** @deprecated use stripLocalePrefix — kept for existing callers */
export function stripEsPrefix(pathname: string): string {
  return stripLocalePrefix(pathname);
}

/** Language-switcher target: counterpart page when translated, otherwise the other language's home. */
export function switcherHref(enPath: string, target: Locale): string {
  if (target === "en") return enPath;
  return ROUTE_LOCALES[enPath]?.includes(target) ? localeUrl(enPath, target) : localeUrl("/", target);
}

/** Locales that have at least one live translated route (drives the language switcher). */
export function availableLocales(): Locale[] {
  return LOCALES.filter(
    (l) => l === "en" || Object.values(ROUTE_LOCALES).some((rows) => rows.includes(l))
  );
}
