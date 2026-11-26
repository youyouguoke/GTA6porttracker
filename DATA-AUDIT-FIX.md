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

---

# Round 2 — Consistency + SEO audit (2026-11-26, second external review)

## P0 — Cross-page contradictions (fixed)

| # | Item | Before | After |
|---|------|--------|-------|
| 1 | Homepage Latest Updates | Belobug + ztrx updates chipped E1, contradicting project pages (E3) and Methodology | Updates regraded E3 / E2; "tracker verified the kill" rewritten to "clip reviewed by tracker; reproduction pending" |
| 2 | GPU chart | Range-only records (7900 XTX x2, RTX 4070) rendered as "no FPS recorded" | RangeBars renders min-max ranges; stats now consistent |
| 3 | victory-fork figure | Update said 2-5 FPS; GPU page said corrected to 7-8 | Update rewritten: developer withdrew 2-5, corrected notes 7-8 FPS |
| 4 | Misleading chart | Menu/intro-cinematic 30 FPS (RX 6700 XT) charted beside in-game FPS | `menu_only` flag; menu/screen records excluded from all charts, labeled in tables |
| 5 | "Verified" stage wording | "best verified capability", "Verified stage changes" | "publicly reported capability", "Recorded stage changes" |

## P0/P1 — Sources + originality

- PortWatch citations now point to specific per-project record pages (/project-history#record-slug), not the homepage.
- "Rockstar Games on X" (account homepage) replaced with the official GTA VI: Out Now page; Take-Two launch press release added.
- TuxBox / ztrx / Leonida-DMCA / victory-fork update summaries rewritten in own words (facts unchanged, phrasing independent).
- External links already carry rel="nofollow noopener" (verified). Dead-repo auto-flagging deferred (P2).

## P1 — SEO

- Homepage title shortened to "Is GTA 6 on PC? Port Tracker, Status + GPU FPS"; H1 uses "GTA 6" (search term), body keeps "GTA VI".
- Release page title no longer embeds a "Last Checked" date; footer freshness is generated from data files.
- GPU pages with fewer than 2 records ship noindex,follow (6 of 7 today); they auto-index once a second record lands.
- Per-page OG images: homepage skyline, release panorama, GPU hero.
- New pages: /fps/ (all records + menu-FPS explainer), /system-requirements/ (official UNKNOWN + real test environments), /safety/fake-downloads/, /remote-play/.

## P2 — noted, no code action

- Trademark/backup-domain plan, image licensing provenance, and the "checked daily" promise are operational risks managed outside the codebase.
