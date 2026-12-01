# i18n 过程中发现的 EN 源缺陷（待修，不在翻译批处理）

Phase 1 子代理报告汇总。修复时单独 commit，修 EN + 各语 overlay 同步。

## 内容类（优先）
1. **ztrx.json**：`seo.title` 与 `short_description` 仍写 "first verified in-mission kill"，与 2026-11-26 审计降级 E3（未独立复现）矛盾——"verified" 措辞需降级为 reviewed/reported。
2. **updates.json / victory-fork-opening-room**：正文已更正为 7–8 FPS，但 `seo.title`/`seo.description` 仍引用已撤回的 2–5 FPS。
3. **cgbj.json**：`description` 写 ~20 FPS average，`verification.verified_milestone` 写 ~4 FPS——同一文件两个 FPS 数字，需核对场景后统一或拆分。
4. **victory-fork.json**：short_description ~7–8 FPS（更正后）vs description 引用 README 8–10 FPS——两个"当前值"，需注明口径。
5. **ztrx.json**：`verification_type` 写 "E3 · Community Reported"（无连字符），其他 E3 项目用 "Community-Reported"。
6. **victory-fork stage_history**（2026-11-25）只记录 2–5 FPS，更正只存在于 verification.note。

## 代码类
7. **projects/index.astro `activityRanges` bucket 数学**：`span <= 7 ? 7 : span <= 30 ? 15 : 15`——90 天范围与 30 天同为 15 桶，最后一个 15 疑似应为更大值（es 版已照抄）。
8. **lib/data.ts `lastActivity()`** 按 EN 前缀 "Evidence audit" 过滤 stage_history notes——若未来 overlay 翻译 stage_history 会静默失效（当前未翻译，安全）。
9. **es 模板复现告警判断**：EN 用 `startsWith("Not"/"Nothing")`，es 模板已扩展 `/^(Not|Nothing|No )/`；EN 侧若翻译 verification 文本会 break。
10. **Min–Max 列**：min/max 均 null 时渲染 "—–—"。
11. **index.astro**：`EVIDENCE` import 未使用；"Nov 19, 2026" 主机发售日硬编码在标记里（应来自 releaseStatus 数据）。
12. **源 ID 体系分裂**：stage_history 用 `source-portwatch-tracker`，项目级用 `src-portwatch-*`——两套命名并存。

## From Phase 3 Waves A/B (subagent-reported, 2026-11-28)
- sources.json entry 1 has both `notes` and `note` fields — `note` is dead data and contradicts `notes`
- sources.json `published_at` mixes partial ("2025-11") and full ISO dates
- typeLabel fallbacks (`?? s.type`) print raw English enums on unknown values (sources, updates category chips)
- updates.astro per-entry chip uses raw `u.category.replace("_"," ")` vs proper filter labels — inconsistent
- port-progress: hardcoded claims "1–20 FPS" / "30+ minute" in markup go stale; page orphaned from nav
- pc-release-date: "November 19, 2026" / "Q1 2027" hand-typed ×3 instead of data-driven
- privacy date long-form vs ISO elsewhere
- remote-play: title uses "GTA 6" vs H1 "GTA VI"; title/H1 near-duplicate
- safety/fake-downloads + several pages: hardcoded internal hrefs instead of localizedPath (breaks future locales)
- corrections: no victory-fork retraction row despite plan; Belobug row references Methodology without link

## From ru Waves 1–2 (subagent-reported, 2026-12-01)
- cgbj.json: FPS contradiction — description claims ~20 FPS avg, verification.verified_milestone says ~4 FPS
- victory-fork.json: short_description "corrected ~7–8 FPS" appears nowhere in body (body cites 3/2–5/8–10)
- belobug.json: short_description ~8 FPS vs README 5–7 FPS in same file
- projects/index.astro: dead bucket branch (30D/90D both 15); donut center labels semantics swapped-ish
- index.astro: hardcoded "Updated" instead of ui.common.updated; GPU stats card bare "without"
- gpu/index.astro: unused Chips import + cardPhoto const (also copied into es)
- fps.astro: table links /gpu/${g?.slug}/ have no null guard (renders /gpu/undefined/ on miss)
- system-requirements.astro: dead import sourceById
- EN title/H1 branding mix "GTA 6" vs "GTA VI" across pages
- es overlays inherited stale victory-fork SEO (2–5 FPS) — fix EN first, then sync es+ru
