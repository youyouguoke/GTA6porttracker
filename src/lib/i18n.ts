// Localized data accessors: EN JSON is the single source of facts (numbers,
// dates, stages, evidence). Translation overlays carry ONLY translatable
// strings, keyed by slug; missing keys fall back to EN.
import { projects, gpus, updates, faqs, releaseStatus } from "./data";
import type { Project, Gpu, Update, Faq, ReleaseStatus } from "./types";
import type { Locale } from "../i18n/routes";

type Overlay = Record<string, unknown>;

const projectOverlays = import.meta.glob<Overlay>("../i18n/es/projects/*.json", { eager: true, import: "default" });
const gpuOverlays = import.meta.glob<Overlay>("../i18n/es/gpu/*.json", { eager: true, import: "default" });
const updateOverlays = import.meta.glob<Overlay>("../i18n/es/updates/*.json", { eager: true, import: "default" });
const faqOverlays = import.meta.glob<Overlay>("../i18n/es/faq/*.json", { eager: true, import: "default" });
const officialOverlays = import.meta.glob<Overlay>("../i18n/es/official/*.json", { eager: true, import: "default" });

function findOverlay(map: Record<string, Overlay>, key: string): Overlay | undefined {
  const entry = Object.entries(map).find(([path]) => path.endsWith(`/${key}.json`));
  return entry?.[1];
}

function mergeOverlay<T extends Record<string, unknown>>(base: T, ov: Overlay | undefined): T {
  if (!ov) return base;
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(ov)) {
    if (v == null) continue;
    if (k === "seo" && typeof v === "object" && typeof base.seo === "object" && base.seo != null) {
      out.seo = { ...(base.seo as Record<string, unknown>), ...(v as Record<string, unknown>) };
    } else {
      out[k] = v;
    }
  }
  return out as T;
}

export function localizedProjects(locale: Locale): Project[] {
  if (locale === "en") return projects;
  return projects.map((p) => mergeOverlay(p as unknown as Record<string, unknown>, findOverlay(projectOverlays, p.slug)) as unknown as Project);
}

export function localizedProject(slug: string, locale: Locale): Project | undefined {
  return localizedProjects(locale).find((p) => p.slug === slug);
}

export function localizedGpus(locale: Locale): Gpu[] {
  if (locale === "en") return gpus;
  return gpus.map((g) => mergeOverlay(g as unknown as Record<string, unknown>, findOverlay(gpuOverlays, g.slug)) as unknown as Gpu);
}

export function localizedUpdates(locale: Locale): Update[] {
  if (locale === "en") return updates;
  return updates.map((u) => mergeOverlay(u as unknown as Record<string, unknown>, findOverlay(updateOverlays, u.slug)) as unknown as Update);
}

export function localizedFaqs(locale: Locale): Faq[] {
  if (locale === "en") return faqs;
  return faqs.map((f) => mergeOverlay(f as unknown as Record<string, unknown>, findOverlay(faqOverlays, f.slug)) as unknown as Faq);
}

export function localizedReleaseStatus(locale: Locale): ReleaseStatus {
  if (locale === "en") return releaseStatus;
  const ov = findOverlay(officialOverlays, "release-status");
  if (!ov) return releaseStatus;
  const base = releaseStatus as unknown as Record<string, unknown>;
  const out: Record<string, unknown> = { ...base };
  if (typeof ov.summary === "string") out.summary = ov.summary;
  if (ov.rumor && typeof ov.rumor === "object" && base.rumor && typeof base.rumor === "object") {
    out.rumor = { ...(base.rumor as Record<string, unknown>), ...(ov.rumor as Record<string, unknown>) };
  }
  return out as unknown as ReleaseStatus;
}
