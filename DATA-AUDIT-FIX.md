# Data Audit Fixes — 2026-11-26

Source: external data audit of gta6porttracker.app (public pages). Every fix below is applied,
logged on the public Corrections page, and guarded by `scripts/validate-data.mjs` (`npm run validate`).

## P0 — Applied

| # | Item | Before | After | Reason |
|---|------|--------|-------|--------|
| 1 | Belobug evidence grade | E1 (Confirmed) | E3 (Community Reported) | Tracker reviewed a public video; no independent third-party reproduction exists. E1 requires reproduction per Methodology. |
| 2 | ztrx evidence grade | E1 (Confirmed) | E3 (Community Reported) | First-kill video reviewed by tracker; reproduction on other hardware still pending. |
| 3 | ztrx 90-minute session | Merged into E1 conclusion | Separate developer-reported (E2) record; S5 explicitly not awarded | Developer-reported stability log must not be merged with video evidence; S5 requires independently verifiable public session evidence. |
| 4 | RX 7900 XTX benchmark | One record: avg 14, min 6, max 17, scenario "On foot outdoors / street chases" | Two records: on-foot outdoors 11–17; busy street chases 6–10. No average. | 14 was the midpoint of 11–17, not a measured average; different scenes must never be merged. |
| 5 | FPS field semantics | Column "Avg FPS"; point values stored in `average_fps` | Column "Reported FPS"; new `fps_reported` field for source-reported point values; `average_fps` reserved for measured averages | Menu-only figures (RX 6700 XT 30, RTX 3060 30) and clip figures (9070 XT 8, 3050 2) are not measured averages. |
| 6 | Compatibility table labels | "Verified" for all reached capabilities | Confirmed (E1) / Developer Reported (E2) / Community Reported (E3) / Unverified (E4); "Not Verified" → "Not Reached" | "Verified" on E2/E3 projects implied independent verification that never happened. |
| 7 | Homepage GPU stats | "GPUs with Valid Tests: 7" | "GPUs Tracked: 7" + "N sourced records · X with FPS · Y without" | Old wording implied every GPU had comparable performance results. |

## P1 — Applied

| # | Item | Fix |
|---|------|-----|
| 8 | CGBJ | Verification note: private movement test and public visual clip are two separate runs; public video does not prove movement claims; no independent reproduction. |
| 9 | TuxBox | Verification note: S2 is provisional — brief first-frame output + 9m41s session ending in crash; sustained visual stability not yet demonstrated. |
| 10 | XCL | Verification note: S3 = interactive language-selection menu only; in-world input not demonstrated (world load stalls/crashes). |
| 11 | Leonida | Verification note: S1 is historical best capability; project discontinued, repository offline; not a currently runnable state. |
| 12 | Date fields | Split into Last Activity (latest public test report or non-audit stage change), Last Verified (`verified_at`), Last Data Change (`last_data_change`, from git history / audit date). Shown on every project page. |
| 13 | Methodology | E1-A / E1-B verification types documented; explicit note that as of 2026-11-26 no project holds E1. |

## Deferred (P2)

- Unique Evidence IDs per claim with full provenance chain (original source, first observed, review date).
- Project history snapshots for stage/evidence/benchmark changes (stage_history already records stage changes).
- More original-source links (developer reports, GitHub issues) alongside tracker articles.

## Validation rules (enforced by scripts/validate-data.mjs)

1. E1 projects must have a verification block whose reproduction text does not start with "Not".
2. Every benchmark with any FPS value must have a `test_scenario`.
3. `average_fps` must be null when the value is a reported (not measured) figure — use `fps_reported`.
4. A benchmark must not carry both `average_fps` and `fps_reported`.
5. min ≤ max when both present; average (when present) must lie within [min, max].
6. Missing FPS stays null — never estimated.
7. Every project must have a verification block and `last_data_change`.
8. Stage history entries must have date, stage, evidence level and notes.
9. S5 projects must have a benchmark/record with test_duration_minutes ≥ 30 (no project is S5 today).
