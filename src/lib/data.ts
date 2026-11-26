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

export function fmtDateLong(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso.length === 10 ? iso + "T00:00:00Z" : iso);
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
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
  return { tracked, active, bootable, inGame, gpuTested, benchCount, e1 };
}
