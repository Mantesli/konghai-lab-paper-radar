"""Command-line entry point for 空海Lab · 论文检索雷达."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys
from typing import Sequence

from . import pipeline, scout_bridge, site_builder
from .store import RadarStore


_PROJECT_ROOT = Path(__file__).resolve().parents[2]


def _default_output_dir() -> Path:
    return _PROJECT_ROOT / "dist"


def _cmd_scan(args: argparse.Namespace) -> int:
    data_dir = Path(args.data_dir) if args.data_dir else None
    out_dir = Path(args.output_dir) if args.output_dir else _default_output_dir()

    raw_payload = None
    if args.offline_fixture:
        raw_payload = json.loads(Path(args.offline_fixture).read_text(encoding="utf-8"))
        if not isinstance(raw_payload, dict):
            raise ValueError("离线扫描夹具必须是 JSON 对象。")
    tracks = [t.strip() for t in args.tracks.split(",") if t.strip()] if args.tracks else None
    index_payload = pipeline.run_full_scan(
        tracks=tracks,
        window_months=args.window_months,
        channel=args.channel,
        budget_per_track=args.budget_per_track,
        verify_limit=args.verify_limit,
        no_network=args.no_network or raw_payload is not None,
        data_dir=data_dir,
        as_of=args.as_of,
        radar_payload=raw_payload,
        sync_awesome=args.sync_awesome,
        awesome_limit_per_repo=args.awesome_limit_per_repo,
        fetch_signals=args.fetch_signals,
        github_repo_limit=args.github_repo_limit,
    )

    build_info = site_builder.build_static_site(index_payload, output_dir=out_dir)
    print(
        json.dumps(
            {
                "status": "ok",
                "brand": index_payload["brand"],
                "window": index_payload.get("window"),
                "stats": index_payload.get("stats"),
                "verification_summary": index_payload.get("verification_summary"),
                "output_dir": build_info["output_dir"],
            },
            ensure_ascii=False,
            indent=2,
        )
    )
    return 0


def _cmd_build(args: argparse.Namespace) -> int:
    data_dir = Path(args.data_dir) if args.data_dir else None
    out_dir = Path(args.output_dir) if args.output_dir else _default_output_dir()

    if args.input_json:
        raw = json.loads(Path(args.input_json).read_text(encoding="utf-8"))
        if "verified_papers" in raw and "stats" in raw:
            index_payload = raw
        else:
            index_payload = pipeline.build_index_from_radar_payload(raw, no_network=True)
    else:
        with RadarStore(data_dir) as store:
            index_payload = store.load_latest_snapshot()
        if index_payload is None:
            print("错误：尚未找到历史雷达快照，请先运行 scan 或通过 --input-json 指定输入。", file=sys.stderr)
            return 2

    build_info = site_builder.build_static_site(index_payload, output_dir=out_dir)
    print(json.dumps({"status": "ok", **build_info}, ensure_ascii=False, indent=2))
    return 0


def _cmd_verify(args: argparse.Namespace) -> int:
    req = {
        k: v
        for k, v in (
            ("title", args.title),
            ("arxiv_id", args.arxiv_id),
            ("doi", args.doi),
            ("no_network", args.no_network),
        )
        if v is not None
    }
    if not any(req.get(k) for k in ("title", "arxiv_id", "doi")):
        print("错误：verify 需要至少提供 --title、--arxiv-id 或 --doi。", file=sys.stderr)
        return 2
    data_dir = Path(args.data_dir) if args.data_dir else None
    result = scout_bridge.verify_paper_venue(req, data_dir=data_dir)
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0


def _cmd_serve(args: argparse.Namespace) -> int:
    import uvicorn

    from .api_server import create_app

    data_dir = Path(args.data_dir) if args.data_dir else None
    dist_dir = Path(args.output_dir) if args.output_dir else _default_output_dir()
    app = create_app(data_dir=data_dir, dist_dir=dist_dir)
    uvicorn.run(app, host=args.host, port=args.port)
    return 0


def _cmd_pilot(args: argparse.Namespace) -> int:
    fixture = Path(args.fixture) if args.fixture else (_PROJECT_ROOT / "tests" / "fixtures" / "pilot_radar_fixture.json")
    raw = json.loads(fixture.read_text(encoding="utf-8"))
    index_payload = pipeline.build_index_from_radar_payload(raw, no_network=True)
    out_path = Path(args.output) if args.output else (_PROJECT_ROOT / "_ag_process" / "cache_and_logs" / "pilot_probe_output.json")
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(index_payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(
        json.dumps(
            {
                "status": "ok",
                "output": str(out_path),
                "verified_papers": len(index_payload["verified_papers"]),
                "date_unverified_papers": len(index_payload["date_unverified_papers"]),
            },
            ensure_ascii=False,
            indent=2,
        )
    )
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="konghai-radar", description="空海Lab · 论文检索雷达 CLI")
    sub = parser.add_subparsers(dest="command", required=True)

    p_scan = sub.add_parser("scan", help="运行多赛道雷达扫描、增量四源核验并构建静态站点")
    p_scan.add_argument("--tracks", default=None, help="逗号分隔赛道 ID，留空则扫描 Skill 全部 4 大赛道")
    p_scan.add_argument("--window-months", type=int, default=3, help="时间窗口月数（默认 3）")
    p_scan.add_argument("--channel", default="all", choices=("all", "curated", "primary", "expanded", "breakthrough"))
    p_scan.add_argument("--budget-per-track", type=int, default=15, help="单赛道候选上限（默认 15）")
    p_scan.add_argument("--verify-limit", type=int, default=12, help="本轮增量四源会议核验预算上限（默认 12）")
    awesome = p_scan.add_mutually_exclusive_group()
    awesome.add_argument("--sync-awesome", dest="sync_awesome", action="store_true", help="同步 Awesome 仓库（默认开启）")
    awesome.add_argument("--no-awesome", dest="sync_awesome", action="store_false", help="跳过 Awesome 仓库同步")
    p_scan.add_argument("--awesome-limit-per-repo", type=int, default=12, help="每个 Awesome 仓库的论文同步上限（默认 12）")
    p_scan.add_argument("--github-repo-limit", type=int, default=None, help="GitHub 仓库请求上限（有令牌默认 45，无令牌默认 18）")
    p_scan.add_argument("--skip-signals", dest="fetch_signals", action="store_false", help="跳过 HF 与 GitHub 生态信号")
    p_scan.set_defaults(sync_awesome=True, fetch_signals=True)
    p_scan.add_argument("--as-of", default=None, help="基准日期 YYYY-MM-DD")
    p_scan.add_argument("--offline-fixture", default=None, help="离线夹具 JSON 路径（用于无网测试）")
    p_scan.add_argument("--no-network", action="store_true", help="禁用网络请求")
    p_scan.add_argument("--data-dir", default=None, help="运行数据目录（默认 data/runtime）")
    p_scan.add_argument("--output-dir", default=None, help="静态站点输出目录（默认 dist）")
    p_scan.set_defaults(func=_cmd_scan)

    p_build = sub.add_parser("build", help="从最新快照或指定 JSON 重建静态站点 dist/")
    p_build.add_argument("--input-json", default=None, help="雷达快照或原始输出 JSON 路径")
    p_build.add_argument("--data-dir", default=None)
    p_build.add_argument("--output-dir", default=None)
    p_build.set_defaults(func=_cmd_build)

    p_verify = sub.add_parser("verify", help="对单篇论文执行四源官方会议核验")
    p_verify.add_argument("--title", default=None)
    p_verify.add_argument("--arxiv-id", default=None)
    p_verify.add_argument("--doi", default=None)
    p_verify.add_argument("--no-network", action="store_true")
    p_verify.add_argument("--data-dir", default=None)
    p_verify.set_defaults(func=_cmd_verify)

    p_serve = sub.add_parser("serve", help="启动轻量本地 FastAPI 服务（托管静态页并开放扫描/核验 API）")
    p_serve.add_argument("--host", default="127.0.0.1")
    p_serve.add_argument("--port", type=int, default=8000)
    p_serve.add_argument("--data-dir", default=None)
    p_serve.add_argument("--output-dir", default=None)
    p_serve.set_defaults(func=_cmd_serve)

    p_pilot = sub.add_parser("pilot", help="在离线样本上执行小尺度探针验证")
    p_pilot.add_argument("--fixture", default=None)
    p_pilot.add_argument("--output", default=None)
    p_pilot.set_defaults(func=_cmd_pilot)

    return parser


def main(argv: Sequence[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    return int(args.func(args))


if __name__ == "__main__":
    raise SystemExit(main())
