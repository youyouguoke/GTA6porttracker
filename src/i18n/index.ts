import type { Locale } from "./routes";
import type { UiDict } from "./types";
import { en } from "./en";
import { es } from "./es";
import { ru } from "./ru";

const DICTS: Record<Locale, UiDict> = { en, es, ru };

export function getUi(locale: Locale): UiDict {
  return DICTS[locale] ?? en;
}
