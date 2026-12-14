#!/usr/bin/env node
/**
 * Data validation for gta6porttracker.app — enforces the rules in DATA-AUDIT-FIX.md.
 * Run: npm run validate  (also runs as part of `npm run build` via prebuild)
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// fileURLToPath keeps this correct on Windows too: URL.pathname gives
// "/C:/..." there, which join() turns into a doubled, missing path.
const base = fileURLToPath(new URL("../src/data", import.meta.url));
const projects = readdirSync(join(base, "projects")).filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync(join(base, "projects", f), "utf8")));
const benchmarks = JSON.parse(readFileSync(join(base, "benchmarks", "benchmarks.json"), "utf8"));

let errors = 0;
const fail = (msg) => { errors++; console.error(`✗ ${msg}`); };

// 1. E1 requires independent reproduction
for (const p of projects) {
  if (p.evidence_level === "E1") {
    const rep = p.verification?.reproduction ?? "";
    if (!p.verification || /^(not|nothing)/i.test(rep)) {
      fail(`${p.slug}: E1 but verification.reproduction indicates no independent reproduction`);
    }
  }
}

// 2-6. Benchmark rules
for (const b of benchmarks) {
  const hasFps = b.average_fps != null || b.fps_reported != null || b.minimum_fps != null || b.maximum_fps != null;
  if (hasFps && !b.test_scenario) fail(`${b.id}: FPS value without test_scenario`);
  if (b.average_fps != null && b.fps_reported != null) fail(`${b.id}: both average_fps and fps_reported set`);
  if (b.minimum_fps != null && b.maximum_fps != null && b.minimum_fps > b.maximum_fps)
    fail(`${b.id}: min ${b.minimum_fps} > max ${b.maximum_fps}`);
  if (b.average_fps != null && b.minimum_fps != null && b.maximum_fps != null &&
      (b.average_fps < b.minimum_fps || b.average_fps > b.maximum_fps))
    fail(`${b.id}: average ${b.average_fps} outside [${b.minimum_fps}, ${b.maximum_fps}]`);
}

// 7. Verification block + last_data_change on every project
for (const p of projects) {
  if (!p.verification?.verification_type) fail(`${p.slug}: missing verification block`);
  if (!p.last_data_change) fail(`${p.slug}: missing last_data_change`);
}

// 8. Stage history shape
for (const p of projects) {
  for (const h of p.stage_history ?? []) {
    if (!h.date || !h.stage || !h.evidence_level || !h.notes)
      fail(`${p.slug}: malformed stage_history entry ${JSON.stringify(h).slice(0, 80)}`);
  }
}

// 9. S5 requires a ≥30min public session record
for (const p of projects.filter((x) => x.current_stage === "S5")) {
  const ok = benchmarks.some((b) => b.project_id === p.id && (b.test_duration_minutes ?? 0) >= 30);
  if (!ok) fail(`${p.slug}: S5 without a ≥30-minute session record`);
}

if (errors) { console.error(`\n${errors} data validation error(s)`); process.exit(1); }
console.log(`✓ data validation passed (${projects.length} projects, ${benchmarks.length} benchmarks)`);
