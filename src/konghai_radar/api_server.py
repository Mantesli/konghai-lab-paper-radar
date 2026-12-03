"""Lightweight local FastAPI server serving the static radar site and live scan/verify APIs."""

from __future__ import annotations

from copy import deepcopy
from datetime import UTC, datetime
import json
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import FileResponse, PlainTextResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from . import pipeline, scout_bridge, site_builder
from .signals import build_weekly_digests
from .store import RadarStore, check_no_credentials
from .venue_analysis import analyze_venue


_PROJECT_ROOT = Path(__file__).resolve().parents[2]


class ScanRequest(BaseModel):
    tracks: list[str] | None = None
    window_months: int = Field(default=3, ge=1, le=24)
    channel: str = Field(default="all")
    budget_per_track: int = Field(default=15, ge=1, le=60)
    verify_limit: int = Field(default=12, ge=0, le=50)
    sync_awesome: bool = True
    awesome_limit_per_repo: int = Field(default=12, ge=0)
    fetch_signals: bool = True
    github_repo_limit: int | None = Field(default=None, ge=0)
    no_network: bool = False
    as_of: str | None = None


class VerifyVenueRequest(BaseModel):
    work_id: str | None = None
    title: str | None = None
    arxiv_id: str | None = None
    doi: str | None = None
    no_network: bool = False


class VerifyBatchRequest(BaseModel):
    verify_limit: int = Field(default=12, ge=1, le=50)
    no_network: bool = False


def _load_current_index(data_dir: Path, dist_dir: Path) -> dict[str, Any] | None:
    payload = None
    if (data_dir / "radar.sqlite3").is_file():
        with RadarStore(data_dir, read_only=True) as store:
            payload = store.load_latest_healthy_snapshot()
    if payload is None or not payload.get("verified_papers"):
        static_index = dist_dir / "data" / "index.json"
        if static_index.is_file():
            static_payload = json.loads(static_index.read_text(encoding="utf-8"))
            if static_payload.get("verified_papers") or payload is None:
                payload = static_payload
    if payload is not None:
        pipeline.assert_no_score_fields(payload)
        check_no_credentials(payload)
    return payload


def _recompute_index_stats(index_payload: dict[str, Any]) -> dict[str, Any]:
    verified = index_payload.get("verified_papers") or []
    isolated = index_payload.get("date_unverified_papers") or []
    window = index_payload.get("window") or {}
    end_date = (
        pipeline._day(window.get("end"))
        or pipeline._day(index_payload.get("generated_at"))
        or datetime.now(UTC).date()
    )
    index_payload["stats"] = pipeline._aggregate(verified, len(isolated), end_date)
    index_payload["weekly_digests"] = build_weekly_digests(verified)
    index_payload["generated_at"] = datetime.now(UTC).isoformat()
    pipeline.assert_no_score_fields(index_payload)
    check_no_credentials(index_payload)
    return index_payload


def create_app(
    *,
    data_dir: Path | None = None,
    dist_dir: Path | None = None,
    frontend_dir: Path | None = None,
    scanner_fn=None,
    verifier_fn=None,
) -> FastAPI:
    resolved_data_dir = (Path(data_dir) if data_dir is not None else _PROJECT_ROOT / "data" / "runtime").resolve()
    resolved_dist_dir = (Path(dist_dir) if dist_dir is not None else _PROJECT_ROOT / "dist").resolve()
    resolved_frontend_dir = (Path(frontend_dir) if frontend_dir is not None else _PROJECT_ROOT / "frontend").resolve()

    app = FastAPI(
        title="空海Lab · 论文检索雷达 API",
        version="0.1.0",
        description="只读复用 ai-frontier-paper-scout 的本地文献雷达 API，严禁学术评分。",
    )

    @app.get("/api/health")
    def health() -> dict[str, Any]:
        return {
            "status": "ok",
            "brand": "空海Lab · 论文检索雷达",
            "mode": "local_fastapi",
            "data_dir": str(resolved_data_dir),
            "dist_ready": (resolved_dist_dir / "index.html").is_file(),
        }

    @app.get("/api/index")
    def get_index() -> dict[str, Any]:
        payload = _load_current_index(resolved_data_dir, resolved_dist_dir)
        if payload is None:
            raise HTTPException(status_code=404, detail="尚未生成雷达索引，请先运行扫描或构建。")
        return payload

    @app.get("/api/signals")
    def get_signals() -> dict[str, Any]:
        return get_index().get("signals") or {"hf_trending": [], "rising_repos": [], "top_repos": []}

    @app.post("/api/scan")
    def trigger_scan(req: ScanRequest) -> dict[str, Any]:
        try:
            if scanner_fn is not None:
                index_payload = scanner_fn(req, resolved_data_dir)
            else:
                index_payload = pipeline.run_full_scan(
                    tracks=req.tracks,
                    window_months=req.window_months,
                    channel=req.channel,
                    budget_per_track=req.budget_per_track,
                    verify_limit=req.verify_limit,
                    no_network=req.no_network,
                    data_dir=resolved_data_dir,
                    as_of=req.as_of,
                    sync_awesome=req.sync_awesome,
                    awesome_limit_per_repo=req.awesome_limit_per_repo,
                    fetch_signals=req.fetch_signals,
                    github_repo_limit=req.github_repo_limit,
                )
            build_summary = site_builder.build_static_site(
                index_payload,
                output_dir=resolved_dist_dir,
                frontend_dir=resolved_frontend_dir,
            )
            return {
                "status": "ok",
                "summary": {
                    "verified_count": build_summary["verified_count"],
                    "date_unverified_count": build_summary["date_unverified_count"],
                    "verification_summary": index_payload.get("verification_summary", {}),
                    "window": index_payload.get("window", {}),
                },
                "index_payload": index_payload,
            }
        except Exception as exc:
            raise HTTPException(status_code=500, detail=f"扫描执行失败: {exc}") from exc

    @app.post("/api/verify-venue")
    def verify_single_venue(req: VerifyVenueRequest) -> dict[str, Any]:
        if not any((req.title, req.arxiv_id, req.doi, req.work_id)):
            raise HTTPException(status_code=400, detail="至少需要提供 work_id、title、arxiv_id 或 doi 之一。")

        current = _load_current_index(resolved_data_dir, resolved_dist_dir)
        target_paper = None
        if current and req.work_id:
            for pool_key in ("verified_papers", "date_unverified_papers"):
                for paper in current.get(pool_key) or []:
                    if paper.get("work_id") == req.work_id:
                        target_paper = paper
                        break
                if target_paper is not None:
                    break

        query = {
            "title": req.title or (target_paper or {}).get("title"),
            "arxiv_id": req.arxiv_id or (target_paper or {}).get("arxiv_id"),
            "doi": req.doi or (target_paper or {}).get("doi"),
            "no_network": req.no_network,
        }
        query = {k: v for k, v in query.items() if v is not None}
        if not any(query.get(k) for k in ("title", "arxiv_id", "doi")):
            raise HTTPException(status_code=404, detail="未找到可核验的论文元数据。")

        try:
            raw_result = (
                verifier_fn(query)
                if verifier_fn is not None
                else scout_bridge.verify_paper_venue(query, data_dir=resolved_data_dir)
            )
        except Exception as exc:
            raise HTTPException(status_code=502, detail=f"四源会议核验失败: {exc}") from exc

        cleaned_result = pipeline._strip_score_fields(raw_result)
        check_no_credentials(cleaned_result)
        venue_info = analyze_venue(target_paper or {}, cleaned_result)

        updated_index = None
        if current is not None and target_paper is not None:
            updated_index = deepcopy(current)
            with RadarStore(resolved_data_dir) as store:
                if req.work_id:
                    store.save_venue_cache(req.work_id, cleaned_result)
                for pool_key in ("verified_papers", "date_unverified_papers"):
                    for paper in updated_index.get(pool_key) or []:
                        if paper.get("work_id") == req.work_id:
                            paper["venue"] = pipeline._strip_score_fields(analyze_venue(paper, cleaned_result))
                            if cleaned_result.get("formal_publication_date") and paper["venue"]["is_official_verified"]:
                                paper["publication_date"] = cleaned_result["formal_publication_date"]
                _recompute_index_stats(updated_index)
                store.save_snapshot(updated_index)
            site_builder.build_static_site(
                updated_index,
                output_dir=resolved_dist_dir,
                frontend_dir=resolved_frontend_dir,
            )

        return {
            "status": "ok",
            "venue": venue_info,
            "raw_verification": cleaned_result,
            "index_payload": updated_index,
        }

    @app.post("/api/verify-batch")
    def verify_batch(req: VerifyBatchRequest) -> dict[str, Any]:
        current = _load_current_index(resolved_data_dir, resolved_dist_dir)
        if current is None:
            raise HTTPException(status_code=404, detail="尚未生成雷达索引，请先执行扫描。")

        updated = deepcopy(current)
        verified = updated.get("verified_papers") or []
        isolated = updated.get("date_unverified_papers") or []
        active_verifier = verifier_fn or (
            lambda paper: scout_bridge.verify_paper_venue(
                {k: paper[k] for k in ("title", "arxiv_id", "doi") if paper.get(k)},
                data_dir=resolved_data_dir,
            )
        )

        with RadarStore(resolved_data_dir) as store:
            results, summary = pipeline.incremental_verify_venues(
                [*verified, *isolated],
                store,
                active_verifier,
                verify_limit=req.verify_limit,
                no_network=req.no_network,
            )
            for paper in [*verified, *isolated]:
                wid = paper.get("work_id")
                if wid in results:
                    paper["venue"] = pipeline._strip_score_fields(analyze_venue(paper, results[wid]))
            updated["verification_summary"] = summary
            _recompute_index_stats(updated)
            store.save_snapshot(updated)

        site_builder.build_static_site(
            updated,
            output_dir=resolved_dist_dir,
            frontend_dir=resolved_frontend_dir,
        )
        return {
            "status": "ok",
            "verification_summary": summary,
            "index_payload": updated,
        }

    @app.get("/api/export")
    def export_data(fmt: str = Query(default="json", pattern="^(json|csv|bib)$")) -> Response:
        payload = _load_current_index(resolved_data_dir, resolved_dist_dir)
        if payload is None:
            raise HTTPException(status_code=404, detail="尚未生成雷达索引。")
        papers = payload.get("verified_papers") or []
        if fmt == "csv":
            content = site_builder.export_csv(papers).encode("utf-8-sig")
            return Response(content=content, media_type="text/csv; charset=utf-8")
        if fmt == "bib":
            return PlainTextResponse(site_builder.export_bibtex(papers), media_type="application/x-bibtex; charset=utf-8")
        return Response(
            content=json.dumps(payload, ensure_ascii=False, indent=2).encode("utf-8"),
            media_type="application/json; charset=utf-8",
        )

    @app.get("/")
    def serve_root():
        index_html = resolved_dist_dir / "index.html"
        if not index_html.is_file():
            index_html = resolved_frontend_dir / "index.html"
        if not index_html.is_file():
            raise HTTPException(status_code=404, detail="前端页面尚未构建，请先运行 build。")
        return FileResponse(index_html)

    if (resolved_dist_dir / "assets").is_dir():
        app.mount("/assets", StaticFiles(directory=str(resolved_dist_dir / "assets")), name="dist_assets")
    elif (resolved_frontend_dir / "assets").is_dir():
        app.mount("/assets", StaticFiles(directory=str(resolved_frontend_dir / "assets")), name="frontend_assets")

    if (resolved_dist_dir / "data").is_dir():
        app.mount("/data", StaticFiles(directory=str(resolved_dist_dir / "data")), name="dist_data")

    return app
