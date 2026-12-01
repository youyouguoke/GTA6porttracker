# 西语翻译术语表（红线）

## 永不翻译
- 项目名：VIctory、ztrx、Belobug、CGBJ、DexNom、Leonida、TuxBox、VItoriaBr、XCL、americas-recomp、victory-fork、victory-7900xtx
- 游戏名：GTA VI / GTA 6（正文可并用，与 EN 一致）
- 厂商与型号：NVIDIA、AMD、Intel、GeForce RTX 4070、Radeon RX 7900 XTX 等
- 公司名：Rockstar Games、Take-Two Interactive
- 技术名词：GitHub、README、DMCA、RSS、FAQ（西语通用）

## 固定译法
- PC port → "port a PC" / "adaptación a PC"（标题用 port，正文可换 adaptación）
- tracker → "tracker"（西语社区通用，不译 rastreador）
- compatibility layer → "capa de compatibilidad"
- recompilation → "recompilación"
- benchmark / test record → "registro de prueba"
- evidence level → "nivel de evidencia"
- stage → "etapa"
- frame rate / FPS → FPS（不译）
- menu-only → "solo menú"
- leaked build → "versión filtrada"（负面语境限定，不做标题）
- "No downloads, no leaks" → "Sin descargas, sin filtraciones"

## 证据标签（与全站图标体系一致）
✓ E1 CONFIRMADO / E2 REPORTADO POR EL DESARROLLADOR / E3 REPORTADO POR LA COMUNIDAD / △ E4 SIN VERIFICAR / E5 DISPUTADO

## 阶段标签
S0 No arranca / S1 Arrancable / S2 Salida visual / S3 Interactivo / S4 Movimiento en el juego / S5 Sesión sostenida

## 页脚复核句（逐字，禁止变体）
"Datos verificados por última vez el {YYYY-MM-DD}." —— 日期取该页面上线当天，由数据文件驱动，不手写。

## 文体
- 用 tú 不用 usted（游戏社区语气）
- 数字、FPS 值、日期格式与 EN 完全一致（2026-11-26 ISO 格式保留）

## Data-key rule (learned Phase 3)
Fields used for grouping/filtering (e.g. faq `category`, updates `category`) are KEYS, not display text — overlays must copy them verbatim from EN. Display labels live in the page template's label maps.

## Russian (ru) additions
- Register: «вы» (lowercase), neutral tech-info tone — not «ты».
- Never translate: project names (VIctory, ztrx, Belobug, XCL, Leonida, TuxBox, CGBJ…), GPU models, GTA VI/GTA 6, Rockstar Games, Take-Two, GitHub, DMCA, Proton, Steam Deck.
- E-grade names: E1 «Подтверждено», E2 «Сообщено разработчиком», E3 «Сообщено сообществом», E4 «Не проверено», E5 «Оспаривается» — never upgrade (сообщество ≠ подтверждено).
- Stage names: S1 «Запускается», S2 «Есть изображение», S3 «Интерактивность», S4 «Движение в игре», S5 «Длительная сессия».
- Dates: «26 ноября 2026 г.» via fmtDateLong(x, "ru-RU"); partial dates stay as-is.
- Numbers/FPS/stages/dates always interpolated from EN data, never hand-typed.
- Grouping keys (faq category etc.) stay EN verbatim — display labels live in templates.

## Chinese (zh) additions
- Register: 你 (not 您), neutral tech-info tone.
- Never translate: project names (VIctory, ztrx, Belobug, XCL, Leonida, TuxBox, CGBJ…), GPU/CPU models, GTA VI/GTA 6, Rockstar Games, Take-Two, GitHub, DMCA, Proton, Steam Deck, PS5, Xbox.
- E-grade names: E1 已确认, E2 开发者报告, E3 社区报告, E4 未验证, E5 有争议 — never upgrade (社区报告 ≠ 已确认).
- Stage names: S0 无法启动, S1 可启动, S2 有画面, S3 可交互, S4 游戏内移动, S5 持续会话.
- Dates: fmtDateLong(x, "zh-CN") → 2026年11月26日; partial dates stay as-is.
- No plural inflection: "N 条记录/个项目" — no helper needed.
- Grouping keys (faq category etc.) stay EN verbatim.

## German (de) additions
- Register: du (lowercase), gaming-tech tone — not Sie.
- Never translate: project names, GPU/CPU models, GTA VI/GTA 6, Rockstar Games, Take-Two, GitHub, DMCA, Proton, Steam Deck, PS5, Xbox.
- E-grade names: E1 Bestätigt, E2 Vom Entwickler gemeldet, E3 Von der Community gemeldet, E4 Nicht verifiziert, E5 Umstritten — never upgrade.
- Stage names: S0 Startet nicht, S1 Startfähig, S2 Bildausgabe, S3 Interaktiv, S4 Bewegung im Spiel, S5 Dauersession.
- Dates: fmtDateLong(x, "de-DE") → 26. November 2026.
- Quotes: German „…" allowed in prose; inside JS/TS double-quoted strings make sure the closing quote is the typographic “ not ASCII " (breaks the string — build error at line end).
- Plurals: two-way (1 Eintrag / N Einträge) — simple ternary fine.
- Grouping keys (faq category etc.) stay EN verbatim.

## French (fr) additions
- Register: vous, neutral tech-info tone — not tu.
- Never translate: project names (VIctory, ztrx, Belobug, XCL, Leonida, TuxBox, CGBJ…), GPU/CPU models, GTA VI/GTA 6, Rockstar Games, Take-Two, GitHub, DMCA, Proton, Steam Deck, PS5, Xbox.
- E-grade names: E1 Confirmé, E2 Rapporté par le développeur, E3 Rapporté par la communauté, E4 Non vérifié, E5 Contesté — never upgrade (communauté ≠ confirmé).
- Stage names: S0 Ne démarre pas, S1 Démarre, S2 Affichage, S3 Interactif, S4 Mouvement en jeu, S5 Session prolongée.
- Dates: fmtDateLong(x, "fr-FR") → 26 novembre 2026; partial dates stay as-is.
- Quotes: guillemets « … » in prose; typographic apostrophe ' (U+2019) in prose; JS strings always double-quoted — an ASCII ' inside a single-quoted JS string breaks the build.
- Numbers: French thousands separator is a space — write 3 007 (not 3,007); FPS/dates always interpolated from EN data.
- Plurals: two-way (1 entrée / N entrées) — simple ternary fine.
- Grouping keys (faq category etc.) stay EN verbatim — display labels live in templates.
