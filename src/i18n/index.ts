import type { Locale } from "./routes";
import type { UiDict } from "./types";
import { en } from "./en";
import { es } from "./es";
import { ru } from "./ru";
import { zh } from "./zh";
import { de } from "./de";
import { fr } from "./fr";

const DICTS: Record<Locale, UiDict> = { en, es, ru, zh, de, fr };

export function getUi(locale: Locale): UiDict {
  return DICTS[locale] ?? en;
}
