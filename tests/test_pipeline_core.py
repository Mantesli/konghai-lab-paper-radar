from copy import deepcopy
from datetime import UTC, datetime, timedelta
import json
from pathlib import Path
from shutil import rmtree
import socket
from tempfile import gettempdir
from unittest.mock import Mock, call
import urllib.request
from uuid import uuid4

import pytest

from konghai_radar import pipeline, scout_bridge, store as store_module
from konghai_radar.store import RadarStore, check_no_credentials


@pytest.fixture(autouse=True)
def no_network(monkeypatch):
    deny = Mock(side_effect=AssertionError("Pipeline attempted a network request"))
    monkeypatch.setattr(urllib.request, "urlopen", deny)
    monkeypatch.setattr(socket, "getaddrinfo", deny)
    monkeypatch.setattr(socket.socket, "connect", deny)
    monkeypatch.setattr(socket.socket, "connect_ex", deny)
    yield
    deny.assert_not_called()


@pytest.fixture
def scratch_dir():
    # Inherit the temp directory's ACLs on Windows.
    root = Path(gettempdir()).resolve()
    directory = root / f"konghai-pipeline-{uuid4().hex}"
    directory.mkdir()
    try:
        yield directory
    finally:
        assert directory.resolve().parent == root
        rmtree(directory)


@pytest.fixture
def store_clock(monkeypatch):
    clock = Mock(wraps=datetime)
    clock.now.return_value = datetime(2026, 11, 30, 8, tzinfo=UTC)
    monkeypatch.setattr(store_module, "datetime", clock)
    return clock


def test_store_credential_guard_and_snapshot_roundtrip(scratch_dir, monkeypatch, store_clock):
    credential_fields = [
        {"api_key": "test-value"},
        {"Authorization": "test-value"},
        {"access_token": "test-value"},
        {"secret": "test-value"},
        "Bearer xxx",
        "https://example.invalid/paper?token=abc",
    ]
    for field in credential_fields:
        with pytest.raises(ValueError, match="Credentials must be removed"):
            check_no_credentials({"source_records": [({"metadata": field},)]})
    check_no_credentials({"source_uri": "https://example.invalid/paper?version=1"})

    skill_dir = scratch_dir / "skill"
    skill_dir.mkdir()
    monkeypatch.setattr(scout_bridge, "resolve_skill_dir", lambda: skill_dir)
    with pytest.raises(ValueError, match="outside the Skill"):
        RadarStore(skill_dir)
    with pytest.raises(ValueError, match="outside the Skill"):
        RadarStore(skill_dir / "runtime")
    assert list(skill_dir.iterdir()) == []

    data_dir = scratch_dir / "data"
    first = {"window": {"start": "2026-09-01", "end": "2026-11-29"}, "verified_papers": []}
    latest = {
        "window": {"start": "2026-09-01", "end": "2026-11-30"},
        "verified_papers": [{"work_id": "snapshot-paper", "title": "离线快照"}],
    }
    with RadarStore(data_dir) as store:
        assert store.load_latest_snapshot() is None
        first_id = store.save_snapshot(first)
        assert store.load_latest_snapshot() == first
        # A shared timestamp exercises the insertion-order tie-break.
        latest_id = store.save_snapshot(latest)
        assert first_id and latest_id and first_id != latest_id
        with pytest.raises(ValueError, match="Credentials must be removed"):
            store.save_snapshot({"verified_papers": [{"secret": "test-value"}]})

    with RadarStore(data_dir) as store:
        assert store.load_latest_snapshot() == latest


def test_store_venue_cache_ttl(scratch_dir, store_clock):
    result = {"venue_name": "CoRL 2026", "venue_track": "main", "venue_verified": True}
    saved_at = store_clock.now.return_value

    with RadarStore(scratch_dir / "data") as store:
        assert store.get_venue_cache("paper") is None
        store.save_venue_cache("paper", result, ttl_seconds=60)
        assert store.get_venue_cache("paper") == result
        assert store.get_venue_cache("paper", ttl_seconds=0) is None

        store_clock.now.return_value = saved_at + timedelta(seconds=30)
        assert store.get_venue_cache("paper", ttl_seconds=30) is None
        assert store.get_venue_cache("paper") == result

        store_clock.now.return_value = saved_at + timedelta(seconds=61)
        assert store.get_venue_cache("paper") is None
        store.save_venue_cache("paper", result, ttl_seconds=0)
        assert store.get_venue_cache("paper") is None


def test_incremental_verify_budget_cache_and_fallback(scratch_dir):
    ordinary = {
        "work_id": "ordinary",
        "title": "Ordinary paper",
        "first_public_date": "2026-11-29",
        "source_channel": "expanded",
        "cross_track_count": 1,
    }
    claimed = {
        "work_id": "claim",
        "title": "Paper with a venue claim",
        "first_public_date": "2026-11-28",
        "source_channel": "expanded",
        "cross_track_count": 1,
        "author_claimed_note": "Accepted to NeurIPS 2026",
    }
    primary = {
        "work_id": "primary",
        "title": "Primary-channel paper",
        "doi": "10.0000/offline-primary",
        "first_public_date": "2026-11-02",
        "source_channel": "primary",
        "cross_track_count": 1,
    }
    cross_track = {
        "work_id": "cross-track",
        "title": "Cross-track paper",
        "arxiv_id": "2610.00001",
        "first_public_date": "2026-10-15",
        "source_channel": "expanded",
        "matched_tracks": ["world_models", "robot_ai"],
        "cross_track_count": 2,
    }
    result = {
        "status": "ok",
        "venue_verified": True,
        "venue_name": "CoRL 2026",
        "venue_track": "main",
        "venue_sources": [{"source": "openreview", "uri": "https://example.invalid/primary"}],
    }
    verifier = Mock(side_effect=[RuntimeError("429"), result])
    data_dir = scratch_dir / "data"

    with RadarStore(data_dir) as store:
        results, summary = pipeline.incremental_verify_venues(
            [ordinary, claimed, primary, cross_track], store, verifier, verify_limit=2,
        )
        assert verifier.call_args_list == [
            call({"title": cross_track["title"], "arxiv_id": cross_track["arxiv_id"], "doi": None}),
            call({"title": primary["title"], "arxiv_id": None, "doi": primary["doi"]}),
        ]
        assert summary == {"cache_hits": 0, "live_checked": 1, "live_errors": 1, "skipped_by_budget": 2}
        assert results == {primary["work_id"]: result}
        assert store.get_venue_cache(cross_track["work_id"]) is None

    with RadarStore(data_dir) as store:
        cached_results, summary = pipeline.incremental_verify_venues([primary], store, verifier, verify_limit=2)
        assert cached_results == results
        assert summary == {"cache_hits": 1, "live_checked": 0, "live_errors": 0, "skipped_by_budget": 0}
        assert verifier.call_count == 2


def test_build_index_from_pilot_fixture_invariants(scratch_dir, monkeypatch):
    fixture_path = Path(__file__).parent / "fixtures" / "pilot_radar_fixture.json"
    raw = json.loads(fixture_path.read_text(encoding="utf-8"))
    raw["generated_at"] = "2026-11-30T08:00:00+00:00"
    monkeypatch.setattr(pipeline, "_TAKEAWAYS_PATH", scratch_dir / "missing_takeaways.json")

    payload = pipeline.build_index_from_radar_payload(raw, no_network=True)
    stats = payload["stats"]
    verified = payload["verified_papers"]
    isolated = payload["date_unverified_papers"]
    assert payload["brand"] == "空海Lab · 论文检索雷达"
    assert stats["total_verified"] == len(verified) == 5
    assert stats["date_unverified_count"] == len(isolated) == 1
    assert stats["cross_track_count"] == 1
    assert [paper["work_id"] for paper in isolated] == ["pilot-date-unverified"]
    assert isolated[0]["first_public_date"] is None
    assert isolated[0]["date_verified_bucket"] is False
    assert {row["date"]: row["total"] for row in stats["timeline_by_date"]} == {
        "2026-11-02": 1,
        "2026-10-25": 1,
        "2026-10-03": 1,
        "2026-09-18": 1,
        "2026-09-05": 1,
    }
    assert sum(row["total"] for row in stats["timeline_by_date"]) == 5
    assert stats["by_track"] == {"world_models": 2, "robot_ai": 2, "post_training_rsi": 1, "multi_agent": 1}
    assert {paper["work_id"]: paper["venue"]["venue_tier_label_zh"] for paper in [*verified, *isolated]} == {
        "pilot-quadruped-jepa": "仅预印本",
        "pilot-neurips-claim": "待官方核验线索",
        "pilot-corl-verified": "官方核验录用",
        "pilot-agent-dataset": "仅预印本",
        "pilot-preprint": "仅预印本",
        "pilot-date-unverified": "OpenReview 在审/撤稿",
    }
    assert all(paper["takeaway_zh"] is None for paper in [*verified, *isolated])
    pipeline.assert_no_score_fields(payload)

    annotated_raw = deepcopy(raw)
    preprint = next(paper for paper in annotated_raw["all_candidates"] if paper["work_id"] == "pilot-preprint")
    preprint["source_records"][0]["arxiv_id"] = "2611.00000v2"
    # A populated date still belongs to the date-unverified bucket.
    annotated_raw["all_date_unverified_candidates"][0]["first_public_date"] = "2026-11-15"
    takeaways_cfg = {
        "by_work_id": {"pilot-quadruped-jepa": "比较潜在地形动态与无模型控制。"},
        "by_arxiv_id": {"2611.00000": "比较观测变化下的模型不确定性。"},
    }
    annotated = pipeline.build_index_from_radar_payload(annotated_raw, takeaways_cfg=takeaways_cfg, no_network=True)
    assert annotated["date_unverified_papers"][0]["first_public_date"] == "2026-11-15"
    assert annotated["stats"]["timeline_by_date"] == stats["timeline_by_date"]
    assert annotated["stats"]["by_track"] == stats["by_track"]
    assert {
        paper["work_id"]: paper["takeaway_zh"]
        for paper in [*annotated["verified_papers"], *annotated["date_unverified_papers"]]
    } == {
        "pilot-quadruped-jepa": "比较潜在地形动态与无模型控制。",
        "pilot-neurips-claim": None,
        "pilot-corl-verified": None,
        "pilot-agent-dataset": None,
        "pilot-preprint": "比较观测变化下的模型不确定性。",
        "pilot-date-unverified": None,
    }

    scored_raw = deepcopy(raw)
    scored_raw["all_candidates"][0]["relevance_score"] = 0.9
    with pytest.raises(ValueError, match="relevance_score"):
        pipeline.assert_no_score_fields(scored_raw)
    scored_source = scored_raw["venue_verifications"]["pilot-corl-verified"]["venue_sources"][0]
    scored_source["rating"] = 5
    with pytest.raises(ValueError, match="rating"):
        pipeline.assert_no_score_fields({"venue_sources": [scored_source]})
    sanitized = pipeline.build_index_from_radar_payload(scored_raw, no_network=True)
    pipeline.assert_no_score_fields(sanitized)
    assert sanitized == payload
