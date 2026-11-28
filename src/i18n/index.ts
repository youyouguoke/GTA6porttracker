import type { Locale } from "./routes";
import type { UiDict } from "./types";
import { en } from "./en";
import { es } from "./es";

const DICTS: Record<Locale, UiDict> = { en, es };

export function getUi(locale: Locale): UiDict {
  return DICTS[locale] ?? en;
}
