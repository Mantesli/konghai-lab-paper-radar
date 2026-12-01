# 空海Lab · 论文检索雷达 (`konghai-lab-paper-radar`)

极简轻量的多视图前沿论文与开源生态雷达，只读复用 `ai-frontier-paper-scout` 多源检索引擎与四源官方会议核验能力，并融合 4 大赛道高质量 Awesome 仓库同步、Hugging Face 热议、GitHub Stars / 7 日升温与自动周报。

## 核心特性

1. **双轨论文检索与融合**：
   - 复用 `ai-frontier-paper-scout`（arXiv + OpenAlex + Semantic Scholar + 可选 OpenReview）扫描 4 大核心赛道（世界模型与 JEPA、后训练/RLVR/RSI、多 Agent 协同、无人机/人形/四足+具身 AI）并识别跨赛道交叉亮点；
   - 同步 10 个 4 赛道精选 Awesome GitHub 仓库（配置于 `config/awesome_sources.json`），批量通过 `export.arxiv.org` 核验真实首次公开日并反向补全官方代码仓库链接。
2. **严谨的时间、会议与生态指标**：
   - 时间轴以 `earliest_verified_first_public_date` 为准，缺失首次公开日核验的候选严格隔离；
   - 四级发表会议核验（官方核验录用 / OpenReview 在审与撤稿 / 待核验线索 / 预印本），作者自述绝不混入官方录用；
   - 接入 Hugging Face Daily Papers 近 14 天热议票数、GitHub 公开 API（支持免费环境变量 `GITHUB_TOKEN` 将限额从 60 提升至 5,000 次/小时，绝不落盘保存）统计总 Stars、License、活跃度与 7 日升温增量，并按 ISO 周次自动聚合周报。
3. **空海极简 8 视图前端 & 混合部署**：
   - 纯静态站点构建输出至 `dist/`（含 `file://` 离线兜底的 `dist/data/index.js`），可直接双击打开或部署至 GitHub Pages / EdgeOne；
   - 内置轻量本地 FastAPI 服务（`konghai_radar.cli serve`），支持网页内一键触发扫描、单篇/批量实时四源会议核验与 JSON/CSV/BibTeX 导出。

## 快速上手

### 1. 可选配置免费 GitHub Token（推荐，5,000 次/小时）
```powershell
setx GITHUB_TOKEN "你的GitHub个人只读Token"
```
> 只需 Public Repositories 只读权限；程序仅在运行时读取环境变量，严禁写入数据库或导出文件。

### 2. 运行测试
```powershell
$env:PYTHONPATH="src"
python -m pytest tests/ -v
```

### 3. 执行全量扫描与静态构建
```powershell
$env:PYTHONPATH="src"
python -m konghai_radar.cli scan --window-months 3 --budget-per-track 20 --verify-limit 12 --awesome-limit-per-repo 12 --github-repo-limit 60
```
构建完成后可直接双击打开 `dist/index.html`，或启动本地 FastAPI 服务：
```powershell
$env:PYTHONPATH="src"
python -m konghai_radar.cli serve --host 127.0.0.1 --port 8000
```
浏览器访问 `http://127.0.0.1:8000/` 即可使用完整交互功能。
