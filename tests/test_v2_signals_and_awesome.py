from contextvars import ContextVar
from csv import DictReader
from datetime import UTC, date, datetime, timedelta
from io import BytesIO
import json
from pathlib import Path
from shutil import rmtree
import socket
import sqlite3
from tempfile import gettempdir
from unittest.mock import Mock
from urllib.error import HTTPError, URLError
import urllib.request
from uuid import uuid4

from fastapi.testclient import TestClient
import pytest

from konghai_radar import awesome_sync, cli, pipeline, scout_bridge, signals, store as store_module
from konghai_radar.api_server import create_app
from konghai_radar.store import RadarStore, check_no_credentials


@pytest.fixture(autouse=True)
def deny_network(monkeypatch):
    deny = Mock(side_effect=AssertionError("V2 tests must run offline"))
    original_socketpair = socket.socketpair
    original_connect = socket.socket.connect
    building_socketpair = ContextVar("building_socketpair", default=False)

    def local_socketpair(*args, **kwargs):
        # Windows uses a private loopback pair for the asyncio self-pipe.
        token = building_socketpair.set(True)
        try:
            return original_socketpair(*args, **kwargs)
        finally:
            building_socketpair.reset(token)

    def guarded_connect(sock, address):
        if building_socketpair.get() and address[0] in ("127.0.0.1", "::1"):
            return original_connect(sock, address)
        return deny(address)

    monkeypatch.setattr(urllib.request, "urlopen", deny)
    monkeypatch.setattr(urllib.request.OpenerDirector, "open", deny)
    monkeypatch.setattr(socket, "getaddrinfo", deny)
    monkeypatch.setattr(socket, "socketpair", local_socketpair)
    monkeypatch.setattr(socket.socket, "connect", guarded_connect)
    monkeypatch.setattr(socket.socket, "connect_ex", deny)
    yield
    deny.assert_not_called()


@pytest.fixture
def scratch_dir():
    root = Path(gettempdir()).resolve()
    directory = root / f"konghai-v2-{uuid4().hex}"
    directory.mkdir()
    try:
        yield directory
    finally:
        assert directory.resolve().parent == root
        rmtree(directory)


@pytest.fixture
def clock(monkeypatch):
    clock = Mock(wraps=datetime)
    clock.now.return_value = datetime(2026, 11, 24, 8, tzinfo=UTC)
    monkeypatch.setattr(store_module, "datetime", clock)
    return clock


def test_awesome_configuration_and_readme_parser():
    config = awesome_sync.load_awesome_sources()
    assert config["version"] == "1.0"
    assert len(config["repositories"]) == 10
    assert len({repo["repo"].lower() for repo in config["repositories"]}) == 10
    assert {repo["track_id"] for repo in config["repositories"]} == {
        "world_models", "robot_ai", "post_training_rsi", "multi_agent",
    }
    assert all(repo["enabled"] and repo["default_branches"] == ["main", "master"] for repo in config["repositories"])
    cfg = config["repositories"][0]
    readme = f"""
## Humanoid Control
- [Walking Policies](https://arxiv.org/abs/2611.00001v2) (NeurIPS 2026) [Code](https://github.com/Lab/Walk/tree/main) [Project](https://walk.example.net/)
* [Only a code repo](https://github.com/Lab/Unrelated)

### Benchmarks
| Title | Paper | Code | Project |
| --- | --- | --- | --- |
| Walking Policies | [arXiv](https://arxiv.org/pdf/2611.00001v3.pdf) | [Code](https://github.com/Lab/Walk.git) [Mirror](https://gitlab.com/Lab/Robots/Walk/-/tree/main) [Awesome](https://github.com/{cfg['repo']}) | [Project](https://walk.example.net/) |
| Training Agents | [arXiv](https://arxiv.org/abs/2611.00002) | [Code](https://gitee.com/AgentLab/Training/tree/main) | [Project](https://agent.example.net/demo) |
"""
    entries = awesome_sync.parse_awesome_readme(readme, cfg)
    assert [entry["arxiv_id"] for entry in entries] == ["2611.00001", "2611.00002"]
    assert entries[0]["title_hint"] == "Walking Policies"
    assert entries[0]["section"] == "Humanoid Control"
    assert entries[0]["code_repos"] == ["https://github.com/Lab/Walk", "https://gitlab.com/Lab/Robots/Walk"]
    assert entries[0]["project_pages"] == ["https://walk.example.net"]
    assert entries[1]["code_repos"] == ["https://gitee.com/AgentLab/Training"]
    assert entries[1]["project_pages"] == ["https://agent.example.net/demo"]


def test_awesome_sync_batches_unique_ids_and_preserves_arxiv_evidence():
    cfg = awesome_sync.load_awesome_sources()
    cfg["repositories"] = cfg["repositories"][:2]
    first, second = cfg["repositories"]
    ids = [f"2611.{index:05d}" for index in range(1, 52)]

    def fetch(repo, **kwargs):
        assert kwargs["no_network"] is True
        if repo == first["repo"]:
            return "\n".join(f"- [Accepted to NeurIPS 2026](https://arxiv.org/abs/{aid}v2)" for aid in ids)
        return f"- [Duplicate paper](https://arxiv.org/abs/{ids[0]}) [Code](https://github.com/Lab/Walk)"

    def arxiv_lookup(batch):
        return [
            {
                "arxiv_id": aid, "title": f"arXiv title {aid}", "authors": ["Author"],
                "abstract": "arXiv abstract", "arxiv_categories": ["cs.RO"],
                "first_public_date": "2026-11-23", "date_verified": True,
                "author_claimed_note": "arXiv author comment",
            }
            for aid in batch if aid != ids[-1]
        ]

    lookup = Mock(side_effect=arxiv_lookup)
    result = awesome_sync.sync_awesome_repositories(
        cfg, no_network=True, fetch_fn=fetch, arxiv_batch_lookup_fn=lookup, limit_per_repo=60,
    )
    assert [call.args[0] for call in lookup.call_args_list] == [ids[:50], ids[50:]]
    by_id = {paper["arxiv_id"]: paper for paper in result["papers"]}
    assert len(by_id) == len(result["papers"]) == 51
    shared = by_id[ids[0]]
    assert shared["title"] == f"arXiv title {ids[0]}"
    assert shared["first_public_date"] == "2026-11-23"
    assert shared["arxiv_categories"] == ["cs.RO"]
    assert shared["author_claimed_note"] == "arXiv author comment"
    assert shared["discovery_origin"] == "awesome_sync"
    assert shared["extra_code_repos"] == ["https://github.com/Lab/Walk"]
    assert shared["awesome_sources"] == [first["repo"], second["repo"]]
    assert by_id[ids[-1]]["first_public_date"] is None
    assert [item["synced_count"] for item in result["repo_summaries"]] == [50, 1]


def test_awesome_readme_branch_fallback_and_cache(scratch_dir, clock, monkeypatch):
    repo = "Lab/Awesome"
    base_url = f"https://raw.githubusercontent.com/{repo}"
    body = "- [Learning Control](https://arxiv.org/abs/2611.00001)"

    def serve_readme(request, **kwargs):
        if request.full_url == f"{base_url}/main/README.md":
            raise HTTPError(request.full_url, 404, "missing branch", {}, None)
        assert request.full_url == f"{base_url}/master/README.md"
        return BytesIO(body.encode())

    opener = Mock(side_effect=serve_readme)
    monkeypatch.setattr(awesome_sync, "urlopen", opener)
    with RadarStore(scratch_dir) as store:
        assert awesome_sync.fetch_awesome_readme(repo, store=store) == body
        assert awesome_sync.fetch_awesome_readme(repo, store=store, no_network=True) == body
        clock.now.return_value += timedelta(hours=12)
        assert awesome_sync.fetch_awesome_readme(repo, store=store, no_network=True) is None
        assert opener.call_count == 2


def test_dual_discovery_merges_links_tracks_and_only_verified_dates():
    radar = {
        "all_candidates": [{
            "work_id": "canonical-radar-work", "arxiv_id": "2611.00001v5", "title": "Radar title",
            "first_public_date": "2026-11-29", "matched_tracks": ["world_models"],
            "matched_track_labels": ["世界模型"],
        }],
        "all_date_unverified_candidates": [{
            "work_id": "date-unverified", "arxiv_id": "2611.00002", "title": "Isolated radar title",
            "first_public_date": "2026-11-20", "date_status": "date_unverified",
        }],
        "tracks_scanned": [{"track_id": "world_models", "label_zh": "世界模型"}],
    }
    repo = "Example/Awesome-Robotics"
    combined = {
        "arxiv_id": "2611.00001", "work_id": "awesome-work", "title": "arXiv title",
        "first_public_date": "2026-11-23", "matched_tracks": ["robot_ai"],
        "matched_track_labels": ["机器人"], "awesome_sources": [repo],
        "extra_code_repos": ["https://github.com/Lab/Walk", "https://github.com/lab/walk"],
        "extra_project_pages": ["https://project.example.net/walk"],
        "readme_note": "Accepted to NeurIPS 2026", "venue_name": "NeurIPS 2026", "venue_verified": True,
        "venue_track": "main", "venue_sources": [{"source": "openreview", "uri": "https://example.net/claim"}],
    }
    promoted = {
        "arxiv_id": "2611.00002", "work_id": "new-work", "first_public_date": "2026-11-26",
        "date_status": "verified", "matched_tracks": ["robot_ai"], "awesome_sources": [repo],
    }
    result = {"papers": [combined, promoted, {"arxiv_id": "2611.00003", "work_id": "unresolved"}]}
    payload = pipeline.build_index_from_radar_payload(radar, awesome_result=result, no_network=True)
    indexed = {paper["work_id"]: paper for paper in payload["verified_papers"]}
    assert set(indexed) == {"canonical-radar-work", "date-unverified"}
    merged = indexed["canonical-radar-work"]
    assert merged["first_public_date"] == "2026-11-23"
    assert merged["arxiv_id"] == "2611.00001"
    assert merged["matched_tracks"] == ["world_models", "robot_ai"]
    assert merged["cross_track_count"] == 2
    assert merged["open_source"]["status"] == "has_code"
    assert merged["open_source"]["code_repos"] == ["https://github.com/Lab/Walk"]
    assert merged["open_source"]["project_pages"] == ["https://project.example.net/walk"]
    assert merged["discovery_origin"] == "radar_and_awesome"
    assert merged["awesome_sources"] == [repo]
    assert merged["venue"]["venue_tier"] == "preprint"
    assert indexed["date-unverified"]["first_public_date"] == "2026-11-26"
    assert indexed["date-unverified"]["date_status"] == "verified"
    assert [paper["work_id"] for paper in payload["date_unverified_papers"]] == ["unresolved"]
    assert {track["track_id"] for track in payload["tracks"]} == {"world_models", "robot_ai"}
    pipeline.assert_no_score_fields(payload)
    check_no_credentials(payload)


def test_store_v2_cache_history_and_credential_guards(scratch_dir, clock):
    saved_at = clock.now.return_value
    repo = "Lab/Walk"
    secret = "fixed-private-test-value"
    with RadarStore(scratch_dir) as store:
        store.save_http_cache("readme", "## Research papers", ttl_seconds=60)
        store.save_repo_stats(repo, {"github_stars": 50}, ttl_seconds=60)
        assert store.get_http_cache("readme") == "## Research papers"
        assert store.get_repo_stats("lab/walk") == {"github_stars": 50}
        clock.now.return_value = saved_at + timedelta(seconds=60)
        assert store.get_http_cache("readme") is None
        assert store.get_repo_stats(repo) is None

        store.record_repo_stars(repo, "2026-11-24", 50)
        assert store.get_repo_star_gain_7d(repo, 50, date(2026, 11, 24)) is None
        store.record_repo_stars(repo, "2026-11-26", 61)
        store.record_repo_stars(repo, "2026-12-01", 80)
        store.record_repo_stars(repo, "2026-12-02", 90)
        assert store.get_repo_star_gain_7d("lab/walk", 80, "2026-12-01") == 30
        assert store.get_repo_star_gain_7d(repo, 80, "2026-11-30") == 30
        store.record_repo_stars(repo, "2026-11-24", 55)
        assert store.get_repo_star_gain_7d(repo, 45, "2026-12-01") == -10

        with pytest.raises(ValueError, match="Credentials must be removed"):
            store.save_http_cache("bad", json.dumps({"api_key": secret}))
        with pytest.raises(ValueError, match="Credentials must be removed"):
            store.save_repo_stats(repo, {"github_token": secret})
        with pytest.raises(ValueError, match="Credentials must be removed"):
            store.record_repo_stars(f"lab/walk?token={secret}", "2026-11-24", 55)
        assert secret.encode() not in store.path.read_bytes()


def test_hf_daily_papers_cache_dates_and_failure(scratch_dir, clock):
    daily = [
        {"paper": {"id": "2611.00001v2", "upvotes": 25}, "publishedAt": "2026-11-24T00:00:00Z"},
        {"id": "2611.00002", "upvotes": 4, "publishedAt": "2026-11-22T00:00:00Z"},
        {"paper": {"id": "2610.00003", "upvotes": 99}, "publishedAt": "2026-10-18T00:00:00Z"},
    ]
    http_get = Mock(return_value=daily)
    with RadarStore(scratch_dir) as store:
        indexed = signals.fetch_hf_daily_papers(store=store, as_of="2026-11-24", http_get_fn=http_get)
        assert set(indexed) == {"2611.00001", "2611.00002"}
        assert indexed["2611.00001"]["hf_upvotes"] == 25
        assert indexed["2611.00001"]["hf_url"] == "https://huggingface.co/papers/2611.00001"
        assert http_get.call_args.args[0].startswith("https://huggingface.co/api/daily_papers")
        assert signals.fetch_hf_daily_papers(store=store, as_of="2026-11-24", no_network=True) == indexed
        assert http_get.call_count == 1
        clock.now.return_value += timedelta(hours=6)
        assert signals.fetch_hf_daily_papers(store=store, as_of="2026-11-24", no_network=True) == {}
    assert signals.fetch_hf_daily_papers(http_get_fn=Mock(side_effect=URLError("unavailable"))) == {}


def test_github_cache_observation_rate_limit_and_token_handling(scratch_dir, clock, monkeypatch, caplog):
    monkeypatch.delenv("GITHUB_TOKEN", raising=False)
    monkeypatch.delenv("GH_TOKEN", raising=False)
    assert signals.extract_github_repo_slug("https://www.github.com/Lab/Walk.git/tree/main?q=x") == "lab/walk"
    assert signals.extract_github_repo_slug("https://github.com.example.net/Lab/Walk") is None
    assert signals.fetch_github_repo_stats([], no_network=True)[1]["limit"] == 18
    token = "private-v2-fixture-token"
    monkeypatch.setenv("GH_TOKEN", token)
    responses = {
        "https://api.github.com/repos/lab/walk": {
            "full_name": "Lab/Walk", "html_url": "https://github.com/Lab/Walk", "stargazers_count": 55,
            "forks_count": 3, "license": {"spdx_id": "MIT"}, "description": "Robot control",
        },
    }

    def github_get(url, *, headers):
        assert headers["Authorization"] == f"Bearer {token}"
        assert headers["Accept"] == "application/vnd.github+json"
        assert headers["User-Agent"] == "konghai-lab-paper-radar/0.2"
        if url not in responses:
            raise HTTPError(url, 429, f"sensitive error {token}", {}, None)
        return responses[url]

    http_get = Mock(side_effect=github_get)
    with RadarStore(scratch_dir) as store:
        store.record_repo_stars("lab/walk", "2026-11-17", 40)
        metrics, status = signals.fetch_github_repo_stats(
            ["lab/walk", "lab/limited", "lab/skipped"], store=store, as_of="2026-11-24", http_get_fn=http_get,
        )
        assert status["rate_limited"] is True
        assert status["limit"] == 45
        assert http_get.call_count == 2
        assert set(metrics) == {"lab/walk"}
        assert metrics["lab/walk"]["repo"] == "Lab/Walk"
        assert metrics["lab/walk"]["github_stars"] == 55
        assert metrics["lab/walk"]["stars_7d_gain"] == 15
        assert metrics["lab/walk"]["is_baseline"] is False
        assert metrics["lab/walk"]["license"] == "MIT"
        cached, status = signals.fetch_github_repo_stats(
            ["Lab/Walk"], store=store, as_of="2026-11-25", no_network=True, http_get_fn=http_get,
        )
        assert status["cache_hits"] == 1
        assert cached["lab/walk"]["github_stars"] == 55
        assert http_get.call_count == 2
        assert store.get_repo_star_gain_7d("lab/walk", 60, "2026-12-02") == 5
        assert token.encode() not in store.path.read_bytes()
    assert token not in json.dumps(metrics)
    assert token not in json.dumps(status)
    assert token not in caplog.text
    pipeline.assert_no_score_fields(metrics)
    check_no_credentials(metrics)


def test_signals_and_weekly_digests_use_verified_papers_and_iso_week():
    first = {
        "work_id": "first", "arxiv_id": "2412.00001v2", "title": "Cross-track paper",
        "first_public_date": "2024-12-30", "matched_tracks": ["robot_ai", "world_models"],
        "cross_track_count": 2, "venue": {"is_official_verified": True},
        "open_source": {"status": "has_code", "code_repos": ["https://github.com/Lab/Rising"]},
    }
    second = {
        "work_id": "second", "arxiv_id": "2412.00002", "title": "Earlier paper",
        "first_public_date": "2024-12-29", "matched_tracks": ["robot_ai"], "cross_track_count": 1,
        "venue": {"is_official_verified": False}, "open_source": {
            "status": "has_code", "code_repos": ["https://github.com/Lab/Popular", "https://github.com/Lab/Active"],
        },
    }
    sources = [{"repo": "Lab/Awesome", "url": "https://github.com/Lab/Awesome", "track_id": "robot_ai"}]
    hf_map = {
        "2412.00001": {"hf_upvotes": 40, "hf_url": "https://huggingface.co/papers/2412.00001"},
        "2412.00002": {"hf_upvotes": 5, "hf_url": "https://huggingface.co/papers/2412.00002"},
        "2412.00003": {"hf_upvotes": 500, "hf_url": "https://huggingface.co/papers/2412.00003"},
    }
    repo_stats = {
        f"lab/{name.lower()}": {
            "repo": f"Lab/{name}", "url": f"https://github.com/Lab/{name}", "github_stars": stars,
            "stars_7d_gain": gain, "pushed_at": pushed, "license": "MIT", "language": "Python",
        }
        for name, stars, gain, pushed in [
            ("Rising", 50, 0, "2024-11-15"), ("Popular", 300, None, "2024-11-15"),
            ("Active", 20, None, "2025-01-04"), ("Awesome", 500, None, "2024-11-15"),
        ]
    }
    papers = [first, second]
    result, weekly = signals.build_signals_and_weekly(
        papers, sources, hf_map=hf_map, repo_stats_map=repo_stats, as_of="2025-01-04",
    )
    assert [item["work_id"] for item in result["hf_trending"]] == ["first", "second"]
    assert [item["repo"] for item in result["rising_repos"]][:2] == ["Lab/Rising", "Lab/Active"]
    assert [item["has_7d_delta"] for item in result["rising_repos"]][:2] == [True, False]
    assert [item["repo"] for item in result["top_repos"]] == ["Lab/Awesome", "Lab/Popular", "Lab/Rising", "Lab/Active"]
    assert result["top_repos"][1]["paper_work_id"] == "second"
    assert papers[0]["hf_upvotes"] == 40
    assert papers[0]["open_source"]["max_github_stars"] == 50
    assert papers[0]["open_source"]["max_stars_7d_gain"] == 0
    assert [week["week_id"] for week in weekly] == ["2025-W01", "2024-W52"]
    assert weekly[0]["week_start"] == "2024-12-30"
    assert weekly[0]["week_end"] == "2025-01-05"
    assert weekly[0]["total"] == weekly[0]["has_code"] == weekly[0]["official_verified"] == weekly[0]["cross_track"] == 1
    assert weekly[0]["by_track"] == {"robot_ai": 1, "world_models": 1}
    assert weekly[0]["highlight_work_ids"] == ["first"]
    assert weekly[0]["summary_zh"]
    payload = {"signals": result, "weekly_digests": weekly, "verified_papers": papers, "awesome_repositories": sources}
    pipeline.assert_no_score_fields(payload)
    check_no_credentials(payload)


def test_scan_api_persists_v2_enrichment_and_exports(scratch_dir, monkeypatch):
    radar_payload = {"all_candidates": [{
        "work_id": "paper", "arxiv_id": "2611.00001", "title": "A walking policy",
        "first_public_date": "2026-11-25", "matched_tracks": ["robot_ai"],
    }]}
    repo = "Lab/Awesome"
    awesome_result = {
        "papers": [{"arxiv_id": "2611.00001", "awesome_sources": [repo],
                    "extra_code_repos": ["https://github.com/Lab/Walk"]}],
        "repo_summaries": [{"repo": repo, "url": "https://github.com/Lab/Awesome", "track_id": "robot_ai"}],
    }
    radar = Mock(return_value=radar_payload)
    sync = Mock(return_value=awesome_result)
    hf = Mock(return_value={"2611.00001": {"hf_upvotes": 42, "hf_url": "https://huggingface.co/papers/2611.00001"}})
    github = Mock(return_value=(
        {"lab/walk": {"repo": "Lab/Walk", "github_stars": 12, "stars_7d_gain": 3}},
        {"rate_limited": True},
    ))
    monkeypatch.setattr(scout_bridge, "run_radar", radar)
    monkeypatch.setattr(awesome_sync, "sync_awesome_repositories", sync)
    monkeypatch.setattr(signals, "fetch_hf_daily_papers", hf)
    monkeypatch.setattr(signals, "fetch_github_repo_stats", github)
    dist_dir = scratch_dir / "dist"
    app = create_app(data_dir=scratch_dir / "data", dist_dir=dist_dir, verifier_fn=lambda _: {
        "venue_verified": True, "venue_name": "CoRL 2026", "venue_track": "main",
        "venue_sources": [{"source": "openreview", "uri": "https://openreview.net/forum?id=verified"}],
    })
    client = TestClient(app)
    response = client.post("/api/scan", json={
        "no_network": True, "as_of": "2026-11-30", "sync_awesome": True,
        "awesome_limit_per_repo": 3, "fetch_signals": True, "github_repo_limit": 9,
    })
    assert response.status_code == 200
    payload = response.json()["index_payload"]
    assert radar.call_args.args[0]["no_network"] is True
    assert sync.call_args.kwargs["limit_per_repo"] == 3
    assert sync.call_args.kwargs["no_network"] is True
    assert hf.call_args.kwargs["no_network"] is True
    assert github.call_args.args[0] == ["lab/awesome", "lab/walk"]
    assert github.call_args.kwargs["limit"] == 9
    assert github.call_args.kwargs["no_network"] is True
    assert any("限流" in warning for warning in payload["quota_warnings"])
    assert payload["signals"]["hf_trending"][0]["hf_upvotes"] == 42
    assert client.get("/api/signals").json() == payload["signals"]
    assert client.get("/api/index").json() == payload
    assert json.loads((dist_dir / "data" / "index.json").read_text(encoding="utf-8")) == payload
    curated = json.loads((dist_dir / "data" / "curated.json").read_text(encoding="utf-8"))
    assert curated["verified_papers"][0]["hf_upvotes"] == 42
    assert client.get("/api/export?fmt=json").json() == payload
    csv_content = client.get("/api/export?fmt=csv").text.lstrip("\ufeff")
    assert next(DictReader(csv_content.splitlines()))["max_stars_7d_gain"] == "3"
    pipeline.assert_no_score_fields(payload)
    check_no_credentials(payload)

    verified = client.post("/api/verify-venue", json={"work_id": "paper", "no_network": True})
    assert verified.status_code == 200
    updated = verified.json()["index_payload"]
    assert updated["weekly_digests"][0]["official_verified"] == 1
    assert updated["signals"] == payload["signals"]


def test_cli_v2_opt_out_skips_both_fetch_phases(scratch_dir, monkeypatch):
    sync = Mock(side_effect=AssertionError("Awesome sync was disabled"))
    hf = Mock(side_effect=AssertionError("HF requests were disabled"))
    github = Mock(side_effect=AssertionError("GitHub requests were disabled"))
    monkeypatch.setattr(awesome_sync, "sync_awesome_repositories", sync)
    monkeypatch.setattr(signals, "fetch_hf_daily_papers", hf)
    monkeypatch.setattr(signals, "fetch_github_repo_stats", github)

    fixture = Path(__file__).parent / "fixtures" / "pilot_radar_fixture.json"
    dist_dir = scratch_dir / "dist"
    assert cli.main([
        "scan", "--offline-fixture", str(fixture), "--data-dir", str(scratch_dir / "data"),
        "--output-dir", str(dist_dir), "--no-awesome", "--skip-signals", "--awesome-limit-per-repo", "0",
        "--github-repo-limit", "0",
    ]) == 0
    payload = json.loads((dist_dir / "data" / "index.json").read_text(encoding="utf-8"))
    assert payload["awesome_repositories"] == []
    assert payload["weekly_digests"]
    assert payload["signals"] == {"hf_trending": [], "rising_repos": [], "top_repos": []}
    sync.assert_not_called()
    hf.assert_not_called()
    github.assert_not_called()


def test_api_signals_does_not_migrate_a_v1_snapshot(scratch_dir):
    db_path = scratch_dir / "radar.sqlite3"
    connection = sqlite3.connect(db_path)
    try:
        with connection:
            connection.execute("CREATE TABLE snapshots (created_at TEXT, payload TEXT)")
            connection.execute("INSERT INTO snapshots VALUES ('2026-11-30', '{}')")
    finally:
        connection.close()
    client = TestClient(create_app(data_dir=scratch_dir, dist_dir=scratch_dir / "dist"))
    original_bytes = db_path.read_bytes()
    assert client.get("/api/signals").json() == {"hf_trending": [], "rising_repos": [], "top_repos": []}
    assert db_path.read_bytes() == original_bytes


def test_degraded_empty_scan_preserves_previous_healthy_snapshot(scratch_dir):
    data_dir = scratch_dir / "data"
    healthy = {
        "schema_version": "1.0",
        "brand": "空海Lab · 论文检索雷达",
        "window": {"start": "2026-09-01", "end": "2026-12-01"},
        "verified_papers": [{"work_id": "w1", "title": "Healthy Paper", "first_public_date": "2026-11-30"}],
        "date_unverified_papers": [],
        "warnings": [],
    }
    degraded_empty = {
        "schema_version": "1.0",
        "brand": "空海Lab · 论文检索雷达",
        "window": {"start": "2026-09-02", "end": "2026-12-02"},
        "verified_papers": [],
        "date_unverified_papers": [{"work_id": "w2", "title": "Quarantined Paper"}],
        "warnings": [],
    }
    with RadarStore(data_dir) as store:
        store.save_snapshot(healthy)
        store.save_snapshot(degraded_empty)
        loaded = store.load_latest_healthy_snapshot()
        assert loaded is not None
        assert len(loaded["verified_papers"]) == 1
        assert loaded["verified_papers"][0]["work_id"] == "w1"

    # run_full_scan with degraded empty radar_payload must preserve healthy snapshot
    preserved = pipeline.run_full_scan(
        data_dir=data_dir,
        radar_payload={"all_candidates": [], "all_date_unverified_candidates": [], "by_track": {}},
        sync_awesome=False,
        fetch_signals=False,
        no_network=True,
    )
    assert preserved.get("degraded_scan_preserved_previous") is True
    assert len(preserved["verified_papers"]) == 1
    assert any("保留上次健康快照" in w for w in preserved.get("warnings", []))


def test_awesome_title_hint_strips_malformed_markdown_and_dates():
    md = """
| Date | Title | Links |
| --- | --- | --- |
| arXiv 2024.02 | [[Paper]](https://arxiv.org/abs/2402.12345)[[Project]](https://example.org)[[Code]](https://github.com/org/repo) | |
| 2024.03 | **Real Humanoid Policy Title** | [arXiv](https://arxiv.org/abs/2403.54321) |
"""
    parsed = awesome_sync.parse_awesome_readme(md, {"repo": "owner/list"})
    by_id = {e["arxiv_id"]: e for e in parsed}
    assert by_id["2402.12345"]["title_hint"] is None
    assert by_id["2403.54321"]["title_hint"] == "Real Humanoid Policy Title"
