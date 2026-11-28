import type { Project, Gpu, Benchmark, Update, Source, Faq, ReleaseStatus } from "./types";

const projectFiles = import.meta.glob<{ default: Project }>("../data/projects/*.json", { eager: true });
const gpuFiles = import.meta.glob<{ default: Gpu }>("../data/gpu/*.json", { eager: true });
import benchmarksJson from "../data/benchmarks/benchmarks.json";
import updatesJson from "../data/updates/updates.json";
import sourcesJson from "../data/sources/sources.json";
import faqJson from "../data/faq/faq.json";
import releaseStatusJson from "../data/official/release-status.json";

export const projects: Project[] = Object.values(projectFiles)
  .map((m) => m.default)
  .sort((a, b) => a.name.localeCompare(b.name));

export const gpus: Gpu[] = Object.values(gpuFiles)
  .map((m) => m.default)
  .sort((a, b) => a.name.localeCompare(b.name));

export const benchmarks: Benchmark[] = benchmarksJson as Benchmark[];
export const updates: Update[] = (updatesJson as Update[]).sort((a, b) =>
  b.published_at.localeCompare(a.published_at),
);
export const sources: Source[] = sourcesJson as Source[];
export const faqs: Faq[] = faqJson as Faq[];
export const releaseStatus: ReleaseStatus = releaseStatusJson as ReleaseStatus;

export const projectById = new Map(projects.map((p) => [p.id, p]));
export const gpuById = new Map(gpus.map((g) => [g.id, g]));
export const sourceById = new Map(sources.map((s) => [s.id, s]));

export function benchmarksForProject(projectId: string): Benchmark[] {
  return benchmarks.filter((b) => b.project_id === projectId);
}
export function benchmarksForGpu(gpuId: string): Benchmark[] {
  return benchmarks.filter((b) => b.gpu_id === gpuId);
}

/* ---- chart data helpers (all derived from real records) ---- */

const STAGE_COLORS: Record<string, string> = {
  S0: "#718096", S1: "#56A8F5", S2: "#E9A23B", S3: "#B48CE8", S4: "#E5A93D", S5: "#35C58A",
};
const EVIDENCE_COLORS: Record<string, string> = {
  E1: "#35C58A", E2: "#56A8F5", E3: "#E9A23B", E4: "#718096", E5: "#E45D68",
};

export function stageDistribution() {
  const counts: Record<string, number> = {};
  for (const p of projects) counts[p.current_stage] = (counts[p.current_stage] ?? 0) + 1;
  return Object.entries(STAGES)
    .filter(([code]) => counts[code])
    .map(([code, s]) => ({ label: `${code} ${s.name}`, value: counts[code], color: STAGE_COLORS[code] }));
}

export function evidenceDistribution() {
  const counts: Record<string, number> = {};
  for (const p of projects) counts[p.evidence_level] = (counts[p.evidence_level] ?? 0) + 1;
  return Object.entries(EVIDENCE)
    .filter(([code]) => counts[code])
    .map(([code, e]) => ({ label: `${code} ${e.name}`, value: counts[code], color: EVIDENCE_COLORS[code] }));
}

/** Publicly reported events per day (updates + stage history), real dates only. */
export function activityTimeline(): { label: string; value: number }[] {
  const days = new Map<string, number>();
  const bump = (d: string) => days.set(d, (days.get(d) ?? 0) + 1);
  for (const u of updates) bump(u.published_at.slice(0, 10));
  for (const p of projects) for (const h of p.stage_history ?? []) bump(h.date.slice(0, 10));
  return [...days.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([d, v]) => ({ label: d.slice(5), value: v }));
}

export function gpuFpsRows() {
  const best = (b: Benchmark) => b.average_fps ?? b.fps_reported ?? b.maximum_fps ?? b.minimum_fps ?? -1;
  return benchmarks
    .filter((b) => !b.menu_only) // menu/screen FPS is not gameplay performance — never chart it
    .slice()
    .sort((a, b) => best(b) - best(a))
    .map((b) => {
      const gpu = gpuById.get(b.gpu_id);
      const proj = projectById.get(b.project_id);
      return {
        label: gpu?.name ?? b.gpu_id,
        sub: proj?.name,
        min: b.minimum_fps,
        max: b.maximum_fps,
        avg: b.average_fps ?? b.fps_reported,
        reportedOnly: b.average_fps == null && b.fps_reported != null,
        href: gpu ? `/gpu/${gpu.slug}/` : undefined,
      };
    });
}
export function updatesForProject(projectId: string): Update[] {
  return updates.filter((u) => u.related_project_ids?.includes(projectId));
}

/* Stage & evidence metadata — single source of truth for labels */
export const STAGES: Record<string, { name: string; desc: string }> = {
  S0: { name: "Not Booting", desc: "No reliable boot evidence yet" },
  S1: { name: "Bootable", desc: "Program starts to a recognizable running state" },
  S2: { name: "Visual Output", desc: "Stable, recognizable picture output" },
  S3: { name: "Interactive", desc: "Menus or interface respond to input" },
  S4: { name: "In-Game Movement", desc: "Enters the scene and the character moves" },
  S5: { name: "Sustained Session", desc: "30+ min public test run without a crash" },
};

export const EVIDENCE: Record<string, { name: string; desc: string }> = {
  E1: { name: "Confirmed", desc: "Independently reproduced public evidence, human-reviewed" },
  E2: { name: "Developer Reported", desc: "Traceable test or demo from the developer" },
  E3: { name: "Community Reported", desc: "Public test report from community users" },
  E4: { name: "Unverified", desc: "Claim or lead that cannot be verified yet" },
  E5: { name: "Disputed", desc: "Conflicting sources or contested evidence" },
};

export const PROJECT_STATUS: Record<string, string> = {
  active: "Active",
  inactive: "Inactive",
  paused: "Paused",
  archived: "Archived",
  discontinued: "Discontinued",
  unknown: "Unknown",
};

export function stageChipClass(s: string): string {
  return s === "S0" ? "chip chip-e4" : "chip chip-s";
}
export function evidenceChipClass(e: string): string {
  const map: Record<string, string> = { E1: "chip chip-e1", E2: "chip chip-e2", E3: "chip chip-e3", E4: "chip chip-e4", E5: "chip chip-e5" };
  return map[e] ?? "chip chip-neutral";
}

export function fmtDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = iso.slice(0, 10);
  return d;
}

export function fmtDateLong(iso: string | null | undefined, locale = "en-US"): string {
  if (!iso) return "—";
  const d = new Date(iso.length === 10 ? iso + "T00:00:00Z" : iso);
  return d.toLocaleDateString(locale, { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

/* Derived tracker stats — computed from real data only */
export function trackerStats() {
  const tracked = projects.length;
  const active = projects.filter((p) => p.status === "active").length;
  const bootable = projects.filter((p) => p.current_stage !== "S0").length;
  const inGame = projects.filter((p) => ["S4", "S5"].includes(p.current_stage)).length;
  const gpuTested = gpus.filter((g) => benchmarksForGpu(g.id).length > 0).length;
  const benchCount = benchmarks.length;
  const e1 = projects.filter((p) => p.evidence_level === "E1").length;
  const benchWithFps = benchmarks.filter((b) => b.average_fps != null || b.fps_reported != null || b.minimum_fps != null || b.maximum_fps != null).length;
  return { tracked, active, bootable, inGame, gpuTested, benchCount, benchWithFps, e1 };
}

/** Last real project activity: latest public test report or non-audit stage change. */
export function lastActivity(p: Project): string | null {
  const dates = [
    ...updatesForProject(p.id).map((u) => u.published_at),
    ...p.stage_history.filter((h) => !h.notes.startsWith("Evidence audit")).map((h) => h.date),
  ];
  return dates.length ? dates.sort().at(-1)! : null;
}
