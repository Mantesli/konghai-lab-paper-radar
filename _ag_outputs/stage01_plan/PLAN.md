# 项目协同蓝图与验收契约（AGY Planner & Reviewer × Codex Builder）

- **项目名称**：空海Lab · 论文检索雷达（`konghai-lab-paper-radar`）
- **项目路径**：`E:\work\konghai-lab-paper-radar`
- **Git 远程**：`https://github.com/Mantesli/konghai-lab-paper-radar.git`（仅本地初始化并绑定 `origin`，交付经用户确认后再 `push`）
- **依赖 Skill（只读复用，严禁修改）**：`E:\work\SkillWork\ai-frontier-paper-scout`
- **当前阶段**：`全部验收完成`
- **蓝图版本**：`v1.0`

---

## 一、 全局目标与架构策略（由 AGY 制定）

### 1.1 核心目标与终态定义（Definition of Done）
仿照 [Embodied AI Radar](https://embodied-ai-radar.com/) 的网页文献雷达形态，严格继承 `ai-frontier-paper-scout` 的严谨学术约束，构建 **空海Lab · 论文检索雷达**：
1. **混合运行架构**：
   - 默认构建零后端依赖的纯静态站点 `dist/`（静态 HTML/CSS/JS + `dist/data/index.json` + `curated.{json,csv,bib}`），可直接静态托管或离线打开；
   - 同时提供轻量本地 FastAPI 服务（`konghai_radar.api_server`），挂载同一份前端并提供 `/api/health`、`/api/index`、`/api/scan`、`/api/verify-venue`、`/api/verify-batch`、`/api/export`，页面自动探测本地服务并在连接后解锁“一键触发扫描 / 单篇或批量四源会议核验”控制台。
2. **严格遵守 Skill 严谨约束（硬性红线）**：
   - **零评分展示**：全站、数据索引与排序均**严禁出现任何学术评分、星级、推荐分或 A/B/R 分数**；排序仅允许按首次公开时间、跨赛道命中数、会议官方核验等级、机构发现通道优先级。
   - **机构通道与学术质量彻底解耦**：透传 `ai-frontier-paper-scout` 的 `primary` / `expanded` / `breakthrough` 机构发现通道标签，明确说明仅代表发现通道优先级，不代表论文质量加分。
   - **时间轴严控与隔离**：以 `earliest_verified_first_public_date` 作为默认时间线与统计口径；缺乏首次公开日核验的 `date_unverified` 候选**必须隔离存放**，默认不混入最新时间流，仅在用户主动切换隔离区开关时展示并醒目标注。
   - **发表会议严格四级徽章 + 增量缓存四源核验**：
     1. `official_verified`：仅 Crossref / OpenReview / DBLP 官方核验通过（严格排除 `CoRR`/arXiv 镜像），记录分轨（`main`/`journal`/`findings`/`workshop`/`demo`）、核验来源 URI 与核验时间；
     2. `under_review_or_withdrawn`：OpenReview 在审或撤稿/拒稿；
     3. `unverified_claim`：从 arXiv `author_claimed_note`/`journal_ref_note` 或 Semantic Scholar 索引中解析出的待核验会议线索——**绝不计入官方录用统计或官方会议筛选**，以灰/虚线“待官方核验（作者自述/S2）”样式单独提示；
     4. `preprint`：无官方录用与待核验线索的 arXiv 预印本。
     - 扫描构建时优先复用已有官方字段 + 本地 SQLite 四源核验缓存，对高优/跨赛道候选按可配置上限增量执行 `verify_venue` 并持久化，避免外部 API 限流阻塞。
   - **极简轻量代码开源分析（零 GitHub API 调用）**：
     - 严格只读静态解析 `abstract`、`author_claimed_note`、`journal_ref_note` 及 `source_records` 中的链接与文本，**严禁调用 GitHub API、严禁克隆或执行第三方仓库**；
     - 区分 5 类开源状态：`has_code`（GitHub/GitLab/Gitee 仓库链接）、`weights_or_dataset_only`（Hugging Face 模型/数据集/Space 链接）、`project_page_only`（项目主页）、`announced_soon`（无链接但出现“code will be released / coming soon”等预告）、`not_found`（暂未发现开源链接）；
     - 固定附带提示：“公开代码/链接不等于可独立复现”。
   - **凭据与数据安全**：禁止将任何 API Key/Token 写入 SQLite、日志或静态导出 JSON；只读复用 `ai-frontier-paper-scout`，严禁修改原 Skill 目录下任何文件。
3. **两级可配置分类与标签体系**：
   - **一级赛道**：完整沿用 Skill `config/tracks.yaml` 的 4 大赛道（`world_models`、`post_training_rsi`、`multi_agent`、`robot_ai`）及跨赛道交叉高亮（`cross_track_count >= 2`）；
   - **二级规则标签（配置化 `config/taxonomy.json`）**：确定性正则/词组匹配并保留命中关键词依据（可解释、无黑盒），包含：① 方法范式标签（`JEPA`、`Latent World Model`、`RLVR / GRPO`、`Preference Optimization`、`RSI / Self-Evolution`、`Test-Time Scaling`、`Multi-Agent Swarm`、`VLA`、`Sim-to-Real`、`Diffusion Policy`、`Whole-Body Control`）；② 载体形态标签（`Humanoid 人形`、`Quadruped 四足`、`Aerial 无人机`、`Manipulation 机械臂/灵巧手`、`Software Agent / LLM`）；③ 机构发现通道标签；
   - **可选中文 Takeaway**：支持通过 `config/curated_takeaways.json` 映射（按 `work_id` 或 `arxiv_id`），无配置时完全离线纯规则运行并自然展示英文摘要。
4. **中文多视图网页雷达**：
   - 中文主界面 + 保留英文论文原题与元数据；
   - 视图包含：**总览看板**、**多维检索与筛选**（含中英学术术语同义词扩展）、**按日时间线**、**会议核验统计**、**代码开源分析**、**论文详情抽屉**、**BibTeX / JSON / CSV 一键导出**、**自动+手动浅/深色主题切换**、**本地 FastAPI 控制台**；
   - 交付前执行一次真实的近 3 个月 4 赛道联网扫描，生成真实可浏览的 `dist/` 静态网页雷达并验证本地 FastAPI 服务。

### 1.2 核心架构与目录划分
```text
E:\work\konghai-lab-paper-radar\
├── .gitignore
├── pyproject.toml
├── README.md
├── config/
│   ├── taxonomy.json               # 二级方法范式、载体形态、中英检索同义词配置
│   └── curated_takeaways.json      # 可选中文 Takeaway 映射表（默认空映射结构）
├── src/konghai_radar/
│   ├── __init__.py
│   ├── scout_bridge.py             # 只读加载 ai-frontier-paper-scout 的 config/radar/verify_venue
│   ├── taxonomy.py                 # 二级确定性打标 + 命中证据溯源 + 中英查询扩展词典
│   ├── venue_analysis.py           # 四级会议状态归类 + arXiv comment 线索解析 + 增量缓存四源核验
│   ├── code_analysis.py            # 零 GitHub API 纯静态开源链接提取与 5 类状态归类
│   ├── store.py                    # SQLite 持久化（snapshots, venue_cache, papers）+ 凭据防泄漏校验
│   ├── pipeline.py                 # 检索 -> 标准化 -> 打标 -> 增量核验 -> 开源分析 -> 雷达索引 JSON 汇总
│   ├── site_builder.py             # 静态站点构建：输出 dist/index.html, dist/assets/*, dist/data/{index.json,curated.json,curated.csv,curated.bib}
│   ├── api_server.py               # 轻量 FastAPI 服务（托管 dist/ + /api/* 实时扫描/核验/导出接口）
│   └── cli.py                      # 统一 CLI：pilot / scan / verify / build / serve
├── frontend/
│   ├── index.html
│   └── assets/
│       ├── style.css
│       └── app.js
├── tests/
│   ├── fixtures/pilot_radar_fixture.json
│   ├── test_pilot_core.py
│   ├── test_taxonomy_and_code.py
│   ├── test_venue_analysis.py
│   ├── test_pipeline_and_builder.py
│   └── test_api_server.py
├── data/                           # 本地运行数据（SQLite 与缓存，写入 .gitignore）
├── dist/                           # 静态站点产物（可打开或静态部署）
├── _ag_process/                    # 过程性文件、临时脚本、日志（已写入 .git/info/exclude）
└── _ag_outputs/                    # 受保护阶段性成果与蓝图
```

- **关键约束与边界条件**：
  - 源码主目录：`src/konghai_radar/`、`frontend/`、`config/`、`tests/`
  - 过程性测试数据/临时脚本/日志：严格放入 `_ag_process/`
  - 阶段性与最终成果物：严格放入 `_ag_outputs/`
  - 不使用第三方前端构建工具（零 npm/node 依赖，纯 HTML + CSS + 原生 ES6 JS，仿 Embodied AI Radar 的极致轻量化与可维护性）
  - 严禁修改 `E:\work\SkillWork\ai-frontier-paper-scout` 下任何文件。

---

## 二、 小批量、小尺度蓝图先导验证（Micro-Scale Pilot Spec）

> **目的**：在铺开全量前端与 FastAPI 之前，以最小 6 篇离线代表性样本，验证只读桥接 `ai-frontier-paper-scout`、二级规则打标、严格四级会议分类与零 GitHub API 开源解析的核心契约完全成立（最多 3 轮闭环）。

- **验证目标假设**：
  1. `scout_bridge.py` 能只读导入 `E:\work\SkillWork\ai-frontier-paper-scout` 的 `load_config`、`radar`、`verify_venue` 而不修改 Skill 目录；
  2. 在 6 篇覆盖全边界场景的样本上（含：跨双赛道论文、1 篇 `date_unverified` 隔离论文、1 篇 arXiv comment 宣称 `"Accepted to NeurIPS 2026"` 的作者自述论文、1 篇 Crossref/OpenReview 官方核验录用论文、1 篇含 GitHub+HF 链接论文、1 篇仅写 `"code will be released soon"` 论文），`taxonomy.py` + `venue_analysis.py` + `code_analysis.py` 严格满足 Skill 约束且输出无任何评分字段。
- **小尺度施工范围（Allowed Pilot Scope）**：
  - 允许新建/修改的文件：
    - `config/taxonomy.json`
    - `src/konghai_radar/__init__.py`
    - `src/konghai_radar/scout_bridge.py`
    - `src/konghai_radar/taxonomy.py`
    - `src/konghai_radar/venue_analysis.py`
    - `src/konghai_radar/code_analysis.py`
    - `tests/fixtures/pilot_radar_fixture.json`
    - `tests/test_pilot_core.py`
  - 临时探针输出路径：`_ag_process/cache_and_logs/pilot_probe_output.json`
- **验证执行命令**：
  - `python -m pytest tests/test_pilot_core.py -q`（带 `PYTHONPATH=src`）
- **预期通过标准（Pass Criteria）**：
  1. `pytest tests/test_pilot_core.py` 退出码为 `0`，所有断言通过；
  2. `scout_bridge.load_skill_config()` 成功读取 4 条赛道配置（`world_models`, `post_training_rsi`, `multi_agent`, `robot_ai`）；
  3. 样本中 arXiv comment `"Accepted to NeurIPS 2026"` 被严格判为 `unverified_claim`（`is_official_verified == False`），而官方验证条目判为 `official_verified`；
  4. 5 类开源状态判定准确且零网络请求，包含 `reproducibility_disclaimer`；
  5. 探针输出 `_ag_process/cache_and_logs/pilot_probe_output.json` 中不存在任何 `score` / `rating` / `stars`（学术评分）字段，且 `date_unverified` 样本与已核验样本严格分离。

### Pilot 验证与蓝图调试记录
| 轮次 | 蓝图版本 | Codex SESSION_ID | 实测结果摘要 | 结论 (PASS/FAIL) | AGY 蓝图调优动作 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Round 1 | v1.0 | pilot-r1 | `pytest tests/test_pilot_core.py -v` 6/6 PASSED (0.16s)；4 赛道只读加载、四级会议防伪、5 类零 GitHub API 开源判定、日期隔离与零评分红线全部通过 | PASS | Pilot 通过，自动转入阶段二 Milestone 1（顺手在 M1 为 `analyze_venue` 补充 `venue_tier_label_zh` 字段） |

---

## 三、 全量施工里程碑拆解（Milestones）

### Milestone 1：数据引擎、持久化存储与增量核验编排 — 状态：`[x] DONE`
- **AGY 施工策略指导**：
  - 在 Pilot 核心模块基础上，实现 `config/curated_takeaways.json`、`src/konghai_radar/store.py`（SQLite 持久化：快照表、四源会议核验缓存表含 TTL、论文标准化目录表，强制凭据拦截校验）与 `src/konghai_radar/pipeline.py`（整合 `scout_bridge.run_radar` -> 标准化 -> 二级打标 -> 增量缓存四源 `verify_venue`（仅对高优/跨赛道且未命中缓存的论文按 `verify_limit` 预算核验，遇到来源不可用/限流优雅降级保留原因）-> 零 GitHub API 开源解析 -> 合并可选中文 Takeaway -> 生成结构化 `index_payload`，含 `verified_papers`、`date_unverified_papers`、赛道/标签/时间线/会议/开源/来源状态聚合统计）。
  - 严格隔离 `date_unverified_papers`，禁止其混入主 KPI 计数与默认时间流。
- **允许修改范围（Allowed Scope）**：
  - `config/taxonomy.json`、`config/curated_takeaways.json`
  - `src/konghai_radar/{__init__.py,scout_bridge.py,taxonomy.py,venue_analysis.py,code_analysis.py,store.py,pipeline.py}`
  - `tests/{fixtures/*,test_pilot_core.py,test_taxonomy_and_code.py,test_venue_analysis.py,test_pipeline_core.py}`
- **禁止触碰范围（Out of Scope）**：`E:\work\SkillWork\ai-frontier-paper-scout`、`_ag_outputs/stage01_plan/PLAN.md`
- **客观验收命令（Verification Command）**：
  - `python -m pytest tests/test_pilot_core.py tests/test_taxonomy_and_code.py tests/test_venue_analysis.py tests/test_pipeline_core.py -q`（带 `PYTHONPATH=src`）
- **验收条目**：
  - [ ] 离线全链路 `pipeline.build_index_from_radar_payload` 通过全量单测；
  - [ ] 四源核验缓存命中与增量预算控制生效，异常/限流不崩溃；
  - [ ] 凭据检测阻断含 token/api_key 数据入库；
  - [ ] 完整输出 JSON 绝无学术评分字段且 `date_unverified` 严格隔离。

### Milestone 2：静态站点构建器与多视图中文网页雷达前端 — 状态：`[x] DONE`
- **AGY 施工策略指导**：
  - 实现 `src/konghai_radar/site_builder.py`：将 `index_payload` 渲染输出到 `dist/`（含 `dist/index.html`、`dist/assets/style.css`、`dist/assets/app.js`、`dist/data/index.json`、`dist/data/curated.json`、`dist/data/curated.csv`、`dist/data/curated.bib`），同时在 `dist/index.html` 内嵌或按 `fetch('data/index.json')` 加载（支持直接 `file://` 双击打开时也能通过 `data/index.js` 全局脚本回退，避免本地双击打开触发 CORS 空白页！这是一个关键工程体验优化）。
  - 设计 `frontend/index.html`、`frontend/assets/style.css`、`frontend/assets/app.js`（零第三方前端构建依赖，参考 Embodied AI Radar 的信息密度与精致学术质感，品牌标题 **空海Lab · 论文检索雷达**）：
    1. **顶部导航栏**：品牌 Logo（空海Lab · 论文检索雷达）+ 6 个视图切换（总览看板 / 多维检索 / 按日时间线 / 会议核验 / 代码开源 / 本地控制台）+ 快捷搜索框 + 浅/深色主题切换（默认跟随系统，支持手动切换并 `localStorage` 记忆）+ 连接状态指示灯（静态离线模式 vs 本地 FastAPI 已连接）；
    2. **总览看板**：KPI 统计卡片（已核验论文、近7/30/90天新增、跨赛道亮点、官方核验录用、含代码/模型链接 + 隔离区日期未核验提醒）、**跨赛道交叉亮点区**、4 大赛道卡片网格、二级方法/载体快捷芯片、会议核验分布条、最新已核验论文卡片；
    3. **多维检索与筛选页**：即时搜索（内置中英术语同义词展开，如搜“具身/人形/世界模型/强化学习/后训练/无人机”自动命中对应英文论文）、一级赛道/二级方法/载体形态/机构通道/时间窗（7d/30d/90d/全部）/会议核验等级/具体会议/开源状态多维联动筛选、隔离区 `date_unverified` 显式切换开关、无评分排序（最新首公日 / 跨赛道命中数 / 会议核验等级 / 机构通道）、当前筛选结果一键导出 JSON / CSV / BibTeX；
    4. **按日时间线**：按 `first_public_date` 降序分日折叠/展开展示（每日统计：论文数、官方录用数、含代码数、跨赛道数）；
    5. **会议核验统计视图**：四级状态占比条 + 官方核验会议统计表（按会议+分轨计数，点击跳转筛选）+ 独立“待官方核验线索（作者自述/S2）”警示区；
    6. **代码开源分析视图**：5 类开源状态分布 + 各赛道开源率对比柱条 + 筛选清单（GitHub/GitLab、HF 模型/数据集、项目页、预告开源），页头显式声明“零 GitHub API 纯静态提取，公开链接 ≠ 独立复现”；
    7. **论文详情侧栏（Drawer）**：展示英文原题、作者、机构与通道说明、可选中文 Takeaway、完整摘要、二级标签命中依据、四源会议核验溯源链接与时间戳、开源链接明细、一键复制 BibTeX，以及本地模式下的“单篇实时四源核验”按钮；
    8. **本地控制台视图**：静态模式下显示友好说明与 CLI 命令提示；连接 FastAPI 后可勾选赛道/时间窗/通道/核验预算一键触发实时扫描与批量四源核验，并实时显示来源状态与限流警告。
- **允许修改范围（Allowed Scope）**：
  - `src/konghai_radar/site_builder.py`
  - `frontend/{index.html,assets/style.css,assets/app.js}`
  - `tests/test_site_builder.py`
- **禁止触碰范围（Out of Scope）**：`E:\work\SkillWork\ai-frontier-paper-scout`、`_ag_outputs/stage01_plan/PLAN.md`
- **客观验收命令（Verification Command）**：
  - `python -m pytest tests/test_site_builder.py -q`（带 `PYTHONPATH=src`）且校验生成的 `dist/index.html`、`dist/data/index.json`、`dist/data/index.js`、`dist/data/curated.bib` 完整性与零评分红线。
- **验收条目**：
  - [ ] 静态构建同时生成 `data/index.json` 与 `file://` 兜底的 `data/index.js`，本地双击打开和 HTTP 服务打开均可渲染；
  - [ ] 6 大视图、详情抽屉、中英术语扩展搜索、浅深色切换、BibTeX/JSON/CSV 导出全部实装无占位；
  - [ ] 前端文本与数据中完全不含任何学术评分/星级，且隔离区与作者自述警示清晰。

### Milestone 3：本地 FastAPI 服务、统一 CLI、项目文档与端到端联调 — 状态：`[x] DONE`
- **AGY 施工策略指导**：
  - 实现 `src/konghai_radar/api_server.py`（FastAPI 应用，挂载 `dist/` 静态资源并提供 `/api/health`、`/api/index`、`/api/scan`、`/api/verify-venue`、`/api/verify-batch`、`/api/export`；扫描与核验写回 SQLite 并即时重建 `dist/data/index.json` 与 `index.js`）；
  - 实现 `src/konghai_radar/cli.py`（子命令：`scan`、`verify`、`build`、`serve`、`pilot`，支持 `--offline-fixture`、`--window-months`、`--tracks`、`--channel`、`--verify-limit`、`--host`、`--port`）；
  - 完善 `pyproject.toml`、`.gitignore`（忽略 `data/`、`_ag_process/`、`__pycache__/` 等）与 `README.md`（清晰说明空海Lab · 论文检索雷达的架构、Skill 严谨规则、离线/在线 CLI 与本地服务启动命令）。
- **允许修改范围（Allowed Scope）**：
  - `src/konghai_radar/{api_server.py,cli.py}`
  - `pyproject.toml`、`.gitignore`、`README.md`
  - `tests/test_api_server.py`
- **禁止触碰范围（Out of Scope）**：`E:\work\SkillWork\ai-frontier-paper-scout`、`_ag_outputs/stage01_plan/PLAN.md`
- **客观验收命令（Verification Command）**：
  - `python -m pytest tests/ -q`（全量测试通过，带 `PYTHONPATH=src`）
- **验收条目**：
  - [ ] FastAPI 全端点 `TestClient` 集成测试通过；
  - [ ] CLI `build` / `scan --offline-fixture` / `verify` / `serve --help` 全部通过；
  - [ ] 完成后由 AGY 组织执行真实近 3 个月 4 赛道联网扫描并构建可打开的真实网页雷达，并用真实浏览器/HTTP 探测验收。
