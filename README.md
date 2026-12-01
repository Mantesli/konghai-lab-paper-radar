# 空海Lab · 论文检索雷达 (`konghai-lab-paper-radar`)

仿照 [Embodied AI Radar](https://embodied-ai-radar.com/) 的多视图文献雷达交互形态，严格继承 `ai-frontier-paper-scout` 的学术严谨约束构建的混合形态网页文献雷达。

## 核心设计约束

1. **零学术评分**：全站数据索引、卡片、统计与导出均不展示任何学术评分、星级或推荐分；排序仅依据首次公开日、跨赛道命中数、会议官方核验等级或机构发现通道优先级。
2. **机构发现通道与质量解耦**：保留 `primary` / `expanded` / `breakthrough` 机构发现通道标签，明确声明仅作发现优先级，不对学术质量加分。
3. **时间轴严格核验与隔离**：以 `earliest_verified_first_public_date` 作为默认时间轴与统计口径；缺乏首次公开日核验的候选严格隔离于独立隔离区，不混入默认最新论文流与主 KPI。
4. **四级发表会议核验 + 增量缓存**：
   - `official_verified`：仅 Crossref / OpenReview / DBLP 官方核验通过（严格排除 `CoRR`/arXiv 镜像）；
   - `under_review_or_withdrawn`：OpenReview 在审或撤稿；
   - `unverified_claim`：arXiv `comment` 作者自述或 Semantic Scholar 未核验线索（虚线独立提示，**绝不计入官方录用**）；
   - `preprint`：仅预印本。
5. **零 GitHub API 纯静态开源分析**：仅从摘要、注释及多源元数据只读正则提取 GitHub/GitLab/Gitee 代码仓、Hugging Face 模型/数据集/Space、项目主页及“预告开源”线索，严格不调用 GitHub API、不克隆运行第三方仓库，并声明“公开代码/链接不等于可独立复现”。
6. **只读复用原 Skill**：通过 `scout_bridge.py` 只读加载 `ai-frontier-paper-scout` 检索与四源核验逻辑，零修改原 Skill 核心脚本与权重。

## 快速上手

### 1. 离线探针与测试
```powershell
$env:PYTHONPATH="src"
python -m pytest tests/ -v
```

### 2. 执行多赛道扫描并构建静态网页雷达（默认近 3 个月 4 赛道）
```powershell
$env:PYTHONPATH="src"
python -m konghai_radar.cli scan --window-months 3 --budget-per-track 15 --verify-limit 12
```
构建产物输出到 `dist/`：
- 可直接双击打开 `dist/index.html`（内置 `data/index.js` 离线兜底，无 `file://` CORS 报错）；
- 也可将 `dist/` 直接部署至 GitHub Pages / EdgeOne 等任意静态托管平台。

### 3. 启动轻量本地 FastAPI 服务（解锁页面内一键扫描与实时四源核验）
```powershell
$env:PYTHONPATH="src"
python -m konghai_radar.cli serve --host 127.0.0.1 --port 8000
```
浏览器访问 `http://127.0.0.1:8000/` 即可看到顶部自动切换为「本地服务已连接」，在「本地控制台」一键触发扫描/批量核验，或在论文详情抽屉单篇实时四源核验。
