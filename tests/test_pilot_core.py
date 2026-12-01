from datetime import date
import json
from pathlib import Path
import socket
import sys
import urllib.request

import pytest

from konghai_radar import scout_bridge
from konghai_radar.code_analysis import analyze_open_source
from konghai_radar.taxonomy import classify_paper_tags, load_taxonomy
from konghai_radar.venue_analysis import analyze_venue, normalize_venue_series


_ROOT = Path(__file__).resolve().parents[1]
_FIXTURE = _ROOT / "tests" / "fixtures" / "pilot_radar_fixture.json"
_PROBE = _ROOT / "_ag_process" / "cache_and_logs" / "pilot_probe_output.json"
_TRACKS = {"world_models", "post_training_rsi", "multi_agent", "robot_ai"}
_SCORING_KEYS = {"score", "rating", "stars", "academic_score", "reading_score", "relevance_score"}
_DISCLAIMER = "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）"


@pytest.fixture
def no_network(monkeypatch):
    attempts = []

    def deny(*args, **kwargs):
        attempts.append(True)
        raise AssertionError("Pilot attempted an external network request")

    monkeypatch.setattr(urllib.request, "urlopen", deny)
    monkeypatch.setattr(socket, "getaddrinfo", deny)
    monkeypatch.setattr(socket.socket, "connect", deny)
    monkeypatch.setattr(socket.socket, "connect_ex", deny)
    yield
    assert attempts == []


def _skill_snapshot(skill_dir):
    snapshot = {}
    for path in (skill_dir, *skill_dir.rglob("*")):
        metadata = path.stat()
        snapshot[path.relative_to(skill_dir)] = (metadata.st_size, metadata.st_mtime_ns)
    return snapshot


def test_bridge_reads_config_and_dispatches_offline(monkeypatch, no_network):
    original_path = sys.path.copy()
    original_bytecode_setting = sys.dont_write_bytecode
    skill_dir = scout_bridge.resolve_skill_dir()
    original_skill_files = _skill_snapshot(skill_dir)
    config = scout_bridge.load_skill_config()
    tracks = config["tracks"]["tracks"]
    assert len(tracks) == 4
    assert {track["track_id"] for track in tracks} == _TRACKS
    assert scout_bridge.get_tracks() == tracks

    from paper_scout import discovery

    client_factory = discovery.HttpClient
    runtime_dirs = []

    def record_client(data_dir, config, no_network):
        runtime_dirs.append(data_dir)
        return client_factory(data_dir, config, no_network)

    monkeypatch.setattr(discovery, "HttpClient", record_client)
    monkeypatch.setenv("PAPER_SCOUT_DATA_DIR", str(skill_dir))
    radar = scout_bridge.run_radar({"no_network": True, "as_of": "2026-11-30"})
    venue = scout_bridge.verify_paper_venue({"title": "Konghai synthetic probe", "no_network": True})
    assert {track["track_id"] for track in radar["tracks_scanned"]} == _TRACKS
    assert radar["summary"]["total_requests"] == 0
    assert venue["mode"] == "verify-venue"
    assert venue["query"]["title"] == "Konghai synthetic probe"
    assert runtime_dirs == [_ROOT / "data" / "runtime"] * 2
    assert sys.path == original_path
    assert sys.dont_write_bytecode == original_bytecode_setting
    for entry in (scout_bridge.run_radar, scout_bridge.verify_paper_venue):
        with pytest.raises(ValueError, match="outside the Skill"):
            entry({}, skill_dir / "cache")
    assert _skill_snapshot(skill_dir) == original_skill_files


def test_bridge_resolves_override_and_fallback(monkeypatch):
    installed = scout_bridge.resolve_skill_dir()
    missing = _ROOT / "missing-scout-installation"
    monkeypatch.setattr(scout_bridge, "_DEFAULT_SKILL_DIR", missing)
    monkeypatch.setattr(scout_bridge, "_FALLBACK_SKILL_DIR", missing)
    monkeypatch.setenv("PAPER_SCOUT_SKILL_DIR", str(installed))
    assert scout_bridge.resolve_skill_dir() == installed

    monkeypatch.setenv("PAPER_SCOUT_SKILL_DIR", str(missing))
    monkeypatch.setattr(scout_bridge, "_FALLBACK_SKILL_DIR", installed)
    assert scout_bridge.resolve_skill_dir() == installed


def _json_keys(value):
    if isinstance(value, dict):
        yield from value
        for child in value.values():
            yield from _json_keys(child)
    elif isinstance(value, list):
        for child in value:
            yield from _json_keys(child)


def test_fixture_analysis_and_probe(no_network):
    fixture = json.loads(_FIXTURE.read_text(encoding="utf-8"))
    taxonomy = load_taxonomy()

    def analyze(paper):
        return {
            "work_id": paper["work_id"],
            "title": paper["title"],
            "abstract": paper["abstract"],
            "first_public_date": paper["first_public_date"],
            "date_status": paper["date_status"],
            "matched_tracks": paper["matched_tracks"],
            "cross_track_count": paper["cross_track_count"],
            **classify_paper_tags(paper, taxonomy),
            "venue": analyze_venue(paper, fixture["venue_verifications"].get(paper["work_id"])),
            "open_source": analyze_open_source(paper),
        }

    verified = [analyze(paper) for paper in fixture["all_candidates"]]
    isolated = [analyze(paper) for paper in fixture["all_date_unverified_candidates"]]
    assert len(verified) == 5
    assert len(isolated) == 1
    for paper in verified:
        assert paper["date_status"] == "verified"
        assert date.fromisoformat(paper["first_public_date"]).isoformat() == paper["first_public_date"]
    assert isolated[0]["date_status"] == "date_unverified"
    assert isolated[0]["first_public_date"] is None
    assert {paper["work_id"] for paper in verified}.isdisjoint(
        paper["work_id"] for paper in isolated
    )

    papers = {paper["work_id"]: paper for paper in [*verified, *isolated]}
    assert len(papers) == 6
    assert {track for paper in verified for track in paper["matched_tracks"]} == _TRACKS
    cross_track = [paper for paper in papers.values() if paper["cross_track_count"] >= 2]
    assert [paper["work_id"] for paper in cross_track] == ["pilot-quadruped-jepa"]
    assert len(cross_track[0]["matched_tracks"]) == 2
    assert {tag["id"] for tag in cross_track[0]["method_tags"]} == {"jepa", "world_model"}
    assert {tag["id"] for tag in cross_track[0]["carrier_tags"]} == {"quadruped"}
    assert "JEPA" in next(tag for tag in cross_track[0]["method_tags"] if tag["id"] == "jepa")["matched_terms"]
    assert cross_track[0]["institution_channel"]["matched_institutions"] == ["ETH Zurich"]
    assert {paper["institution_channel"]["channel"] for paper in papers.values()} == {"primary", "expanded", "breakthrough"}
    assert all(
        paper["institution_channel"]["non_scoring_note"] == "机构仅代表发现通道优先级，绝不代表学术质量加分"
        for paper in papers.values()
    )

    claim = papers["pilot-neurips-claim"]["venue"]
    assert claim["venue_tier"] == "unverified_claim"
    assert claim["is_official_verified"] is False
    assert claim["claimed_venue_hint"] == "NeurIPS 2026"
    assert claim["claim_source"] == "source_records"
    official = papers["pilot-corl-verified"]["venue"]
    assert official["venue_tier"] == "official_verified"
    assert official["is_official_verified"] is True
    assert official["venue_series"] == "CoRL"
    evidence = fixture["venue_verifications"]["pilot-corl-verified"]
    for field in ("venue_name", "venue_year", "venue_track", "venue_sources", "verified_at"):
        assert official[field] == evidence[field]
    assert papers["pilot-preprint"]["venue"]["venue_tier"] == "preprint"
    assert isolated[0]["venue"]["venue_tier"] == "under_review_or_withdrawn"
    assert isolated[0]["venue"]["is_official_verified"] is False

    assert {work_id: paper["open_source"]["status"] for work_id, paper in papers.items()} == {
        "pilot-quadruped-jepa": "has_code",
        "pilot-neurips-claim": "announced_soon",
        "pilot-corl-verified": "project_page_only",
        "pilot-agent-dataset": "weights_or_dataset_only",
        "pilot-preprint": "not_found",
        "pilot-date-unverified": "not_found",
    }
    links = papers["pilot-quadruped-jepa"]["open_source"]
    assert links["code_repos"] == ["https://github.com/konghai-pilot-fixture/terrain-jepa"]
    assert {link["type"] for link in links["hf_resources"]} == {"model", "dataset"}
    hf_only = papers["pilot-agent-dataset"]["open_source"]
    assert {link["type"] for link in hf_only["hf_resources"]} == {"model", "dataset"}
    assert hf_only["code_repos"] == hf_only["project_pages"] == []
    project_only = papers["pilot-corl-verified"]["open_source"]
    assert project_only["project_pages"] == ["https://aerial-pilot.example.org/docking"]
    assert project_only["code_repos"] == project_only["hf_resources"] == []
    announced = papers["pilot-neurips-claim"]["open_source"]
    assert announced["code_repos"] == announced["hf_resources"] == announced["project_pages"] == []
    for paper in papers.values():
        assert paper["open_source"]["status_label_zh"]
        assert paper["open_source"]["reproducibility_disclaimer"] == _DISCLAIMER

    output = {
        "schema_version": fixture["schema_version"],
        "data_origin": fixture["data_origin"],
        "verified_papers": verified,
        "date_unverified_papers": isolated,
    }
    assert _SCORING_KEYS.isdisjoint(key.casefold() for key in _json_keys(output))
    _PROBE.parent.mkdir(parents=True, exist_ok=True)
    _PROBE.write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    assert json.loads(_PROBE.read_text(encoding="utf-8")) == output


def test_venue_boundary_cases():
    assert normalize_venue_series("NeurIPS 2026 Oral") == "NeurIPS"
    assert normalize_venue_series("IEEE Robotics and Automation Letters") == "RA-L"
    for name in ("CoRR", "arXiv preprint arXiv:2611.10000", ""):
        fields = {"venue_name": name, "venue_verified": True, "venue_track": "main"}
        assert analyze_venue(fields)["venue_tier"] == "preprint"
    for note, expected in (("ICLR 2026", "ICLR 2026"), ("To appear in ICRA 2026", "ICRA 2026"), ("CoRL 2026", "CoRL 2026")):
        venue = analyze_venue({"source_records": [{"comment": note}]})
        assert venue["venue_tier"] == "unverified_claim"
        assert venue["claimed_venue_hint"] == expected
        assert venue["is_official_verified"] is False
    assert analyze_venue({"author_claimed_note": "Submitted to ICLR 2026"})["venue_tier"] == "preprint"
    assert analyze_venue({"venue_status": "s2_indexed_unverified", "venue_name": "NeurIPS 2026"})["claim_source"] == "semanticscholar"
    assert analyze_venue({"venue_name": "NeurIPS", "venue_track": "main", "venue_verified": "true"})["venue_tier"] == "preprint"
    claim_only = {
        "venue_name": "NeurIPS 2026",
        "venue_track": "main",
        "venue_verified": True,
        "venue_sources": [{"source": "arxiv", "uri": "https://arxiv.org/abs/2611.00000"}],
        "author_claimed_note": "Accepted to NeurIPS 2026",
    }
    assert analyze_venue(claim_only)["venue_tier"] == "unverified_claim"
    del claim_only["venue_sources"]
    assert analyze_venue(claim_only)["is_official_verified"] is False


def test_taxonomy_matches_only_whole_terms():
    tags = classify_paper_tags(
        {"title": "nonJEPA and GRPOv2 across a uavTracker", "abstract": "JEPA, jepa, and a UAV using sim-to-real."},
        load_taxonomy(),
    )
    assert {tag["id"]: tag["matched_terms"] for tag in tags["method_tags"]} == {
        "jepa": ["JEPA"],
        "sim_to_real": ["sim-to-real"],
    }
    assert {tag["id"]: tag["matched_terms"] for tag in tags["carrier_tags"]} == {"aerial_uav": ["UAV"]}


def test_open_source_boundaries(no_network):
    analysis = analyze_open_source({
        "abstract": "Project homepage: https://sites.google.com/view/konghai-fixture. "
                    "Code: https://gitlab.com/team/subgroup/radar/-/tree/main and https://gitee.com/team/radar);]",
        "source_records": [{
            "links": ["https://github.com/", "https://github.com/topics/robotics", "https://github.com/team",
                      "https://huggingface.co/spaces/team/radar-demo/", "https://doi.org/10.0000/konghai",
                      "https://openalex.org/W0000", "https://semanticscholar.org/paper/konghai"],
            "project_pdf": "https://aerial-pilot.example.org/docking.pdf?download=1",
        }],
    })
    assert analysis["code_repos"] == ["https://gitlab.com/team/subgroup/radar", "https://gitee.com/team/radar"]
    assert analysis["hf_resources"] == [{"url": "https://huggingface.co/spaces/team/radar-demo", "type": "space"}]
    assert analysis["project_pages"] == ["https://sites.google.com/view/konghai-fixture"]
    project = analyze_open_source({
        "abstract": "Code will be released soon. Project homepage: https://sites.google.com/view/konghai-fixture.",
    })
    assert project["status"] == "project_page_only"
