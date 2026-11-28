# GTA6 Port Tracker 多语言方案 v1（西语首发）

目标：为 gta6porttracker.app 增加 /es/ 西语树。**红线：英文版零影响**——EN 页面内容、URL、metadata 一律不变；共享文件（Base.astro / sitemap.xml.ts / lib/data.ts）只做附加式修改。

## 1. 架构（附加式，不重构）

- 新建 `src/pages/es/` 镜像树，Astro 静态生成。EN 树 `src/pages/` 零改动。
- 不做 Astro i18n 路由重构、不动现有路由。回滚 = revert 对应 commit。
- 页面 slug 与 EN 完全一致（项目名/显卡型号是专有名词不翻译）：`/es/projects/ztrx/` ↔ `/projects/ztrx/`。

## 2. 数据翻译策略：overlay 覆盖层（不动 EN 数据）

- 事实字段（FPS、日期、阶段、证据等级、URL、版本号）**只从 EN JSON 读**，西语树绝不复制数值。
- 可翻译字符串（short_description、description、updates 标题/摘要、FAQ 问答等）放 `src/i18n/es/` 下的 overlay JSON（按 slug  keyed），构建时与 EN 数据合并：有译文用译文，无译文回落 EN。
- `src/lib/data.ts` 只新增函数（如 `getProjectsEs()`），不修改现有导出。

## 3. UI 字典与术语表

- `src/i18n/es.ts`：导航、按钮、表头、状态标签等共享串。
- `src/i18n/glossary.md`：术语红线——项目名（VIctory/ztrx/Belobug…）、显卡型号、"GTA VI/GTA 6" 不翻译；证据标签西语集沿用 freak-circus 定稿：✓CONFIRMADO / ◐REPORTADO / △NO VERIFICADO / 🧠TEORÍA；阶段码 S0–S5 保留，标签翻译（S4 In-game 等）。

## 4. hreflang 与 sitemap

- head 标签形态（Base.astro 挂 HreflangLinks 组件），矩阵驱动 `src/i18n/routes.ts`：每行 = EN 路径 + 已有译版语言集合。x-default → EN。
- 矩阵行与译版页面同 commit 落地（不预宣告，避免指向 404 判簇失效）。
- sitemap 保持单文件纯 URL 列表（无 xhtml:link），es 页面在 Phase 4 加入并写数量断言。
- canonical：es 页自引用，绝不 canonical 到 EN。

## 5. 语言切换器

- header 右侧下拉（◍ EN ▾），全站可见含 EN 页；移动端汉堡旁紧凑按钮。复用 freak-circus 定稿形态。

## 6. Phase 划分（每 Phase 单 commit）

- **Phase 0 基础设施**：routes.ts 矩阵 + es.ts 字典 + glossary + overlay 合并函数 + Base.astro（HreflangLinks + 切换器）。EN 页面渲染差异仅限 head 多 hreflang 标签 + 导航多切换器。
- **Phase 1 核心流量页**：es 首页、/es/projects/ 索引、12 个项目详情 overlay + es/[slug] 模板。
- **Phase 2 数据页**：/es/gpu/ 索引 + 7 个 GPU 详情 overlay + /es/fps/ + /es/system-requirements/。
- **Phase 3 信任与长尾页**：pc-release-date、faq、methodology、sources、corrections、updates、port-progress、remote-play、safety/fake-downloads、about、privacy。
- **Phase 4 收口**：sitemap 加 es URL + 数量断言、全矩阵 hreflang 校验、页脚复核日期抽查、西语 metadata 通用名审计。

## 7. 执行方式

- 翻译派子代理（一页/一域一个），规格：只写 `src/pages/es/` 与 `src/i18n/es/` 新文件、不碰 EN、不跑 build、事实数值 import 不硬编码、页脚复核日期句式写死进规格。
- 主线统一 build + 门禁；站内链接一律带引号精确匹配替换（禁裸子串）。
- 子代理并发 ≤10/批。

## 8. 回归门禁（每 Phase 必过）

1. `git status`：EN 页面文件零改动（例外：Base.astro/sitemap.xml.ts/lib/data.ts 的附加式修改）。
2. build 页数 = 36 + 当批 es 页数；EN 关键页签名串（首页直答块、项目页 Evidence Verification、GPU 表）grep 与线上一致。
3. es 页内链扫描：每个 `/es/...` href 必须指向已存在路由（不预造未来页面链接）；EN 回落链接标 (EN)。
4. hreflang 簇校验：矩阵每行每个语言版本 head 标签集合正确；未进矩阵的页零标签。
5. 事实抽查：es 页产物 grep 关键数值（1–17 FPS、版本、日期）与 EN 数据一致；页脚复核日期 = 落地当天。
6. sitemap URL 数断言（Phase 4）。

## 决策点（请逐条确认）

1. **URL 形态**：`/es/` 前缀 + slug 与 EN 相同（推荐）——备选：翻译 slug（SEO 略优但维护翻倍，不推荐）。
2. **数据策略**：overlay 覆盖层（推荐）——备选：整份西语数据副本（漂移风险高，不推荐）。
3. **范围**：全树 29 页一次翻完（推荐，项目/GPU 页是模板驱动成本低）——备选：首发 6 页看数据再扩。
4. **切换器**：header 下拉全站可见（推荐，freak-circus 定稿形态）。
5. **部署门禁**：每 Phase commit 不部署，全树完成后你说"部署"一次上线（推荐）；或每 Phase 部署一次。
