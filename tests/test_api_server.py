import json
from pathlib import Path
from shutil import rmtree
from tempfile import gettempdir
from uuid import uuid4

from fastapi.testclient import TestClient
import pytest

from konghai_radar import cli, pipeline, site_builder
from konghai_radar.api_server import create_app
from konghai_radar.store import RadarStore


@pytest.fixture
def temp_env():
    root = Path(gettempdir()).resolve()
    base = root / f"konghai-api-{uuid4().hex}"
    base.mkdir()
    data_dir = base / "data"
    dist_dir = base / "dist"
    try:
        yield base, data_dir, dist_dir
    finally:
        rmtree(base)


def _pilot_fixture_path() -> Path:
    return Path(__file__).resolve().parent / "fixtures" / "pilot_radar_fixture.json"


def _seed_snapshot(data_dir: Path, dist_dir: Path) -> dict:
    raw = json.loads(_pilot_fixture_path().read_text(encoding="utf-8"))
    with RadarStore(data_dir) as store:
        payload = pipeline.build_index_from_radar_payload(raw, store=store, no_network=True)
        store.save_snapshot(payload)
    site_builder.build_static_site(payload, output_dir=dist_dir)
    return payload


def test_api_health_index_export_and_static_root(temp_env):
    _, data_dir, dist_dir = temp_env
    _seed_snapshot(data_dir, dist_dir)
    app = create_app(data_dir=data_dir, dist_dir=dist_dir)
    client = TestClient(app)

    r_health = client.get("/api/health")
    assert r_health.status_code == 200
    assert r_health.json()["status"] == "ok"
    assert r_health.json()["dist_ready"] is True

    r_root = client.get("/")
    assert r_root.status_code == 200
    assert "空海Lab · 论文检索雷达" in r_root.text

    r_idx = client.get("/api/index")
    assert r_idx.status_code == 200
    idx = r_idx.json()
    assert len(idx["verified_papers"]) == 5
    assert len(idx["date_unverified_papers"]) == 1

    r_csv = client.get("/api/export?fmt=csv")
    assert r_csv.status_code == 200
    assert "work_id,title" in r_csv.text

    r_bib = client.get("/api/export?fmt=bib")
    assert r_bib.status_code == 200
    assert "@misc{" in r_bib.text


def test_api_scan_verify_single_and_batch(temp_env):
    _, data_dir, dist_dir = temp_env
    raw = json.loads(_pilot_fixture_path().read_text(encoding="utf-8"))

    def fake_scanner(req, d_dir):
        with RadarStore(d_dir) as store:
            payload = pipeline.build_index_from_radar_payload(raw, store=store, no_network=True)
            store.save_snapshot(payload)
            return payload

    def fake_verifier(query):
        return {
            "status": "ok",
            "venue_name": "NeurIPS 2026",
            "venue_year": 2026,
            "venue_track": "main",
            "venue_verification_status": "official_verified_accepted",
            "venue_verified": True,
            "venue_sources": [{"source": "openreview", "uri": "https://openreview.net/forum?id=test123"}],
            "verified_at": "2026-12-01T00:00:00Z",
        }

    app = create_app(
        data_dir=data_dir,
        dist_dir=dist_dir,
        scanner_fn=fake_scanner,
        verifier_fn=fake_verifier,
    )
    client = TestClient(app)

    r_scan = client.post("/api/scan", json={"window_months": 3, "verify_limit": 0})
    assert r_scan.status_code == 200
    assert r_scan.json()["summary"]["verified_count"] == 5

    r_ver = client.post(
        "/api/verify-venue",
        json={"work_id": "pilot-neurips-claim", "title": "Verifier Disagreement as a Signal for GRPO Post-Training"},
    )
    assert r_ver.status_code == 200
    body = r_ver.json()
    assert body["venue"]["venue_tier"] == "official_verified"
    assert body["venue"]["is_official_verified"] is True

    # Confirm persisted into index & rebuilt dist/data/index.json
    rebuilt = json.loads((dist_dir / "data" / "index.json").read_text(encoding="utf-8"))
    upgraded = next(p for p in rebuilt["verified_papers"] if p["work_id"] == "pilot-neurips-claim")
    assert upgraded["venue"]["venue_tier"] == "official_verified"

    r_batch = client.post("/api/verify-batch", json={"verify_limit": 2})
    assert r_batch.status_code == 200
    assert r_batch.json()["verification_summary"]["live_checked"] == 2


def test_cli_offline_scan_and_pilot(temp_env):
    base, data_dir, dist_dir = temp_env
    rc = cli.main([
        "scan",
        "--offline-fixture", str(_pilot_fixture_path()),
        "--no-network",
        "--data-dir", str(data_dir),
        "--output-dir", str(dist_dir),
    ])
    assert rc == 0
    assert (dist_dir / "index.html").is_file()
    assert (dist_dir / "data" / "index.json").is_file()
    assert (dist_dir / "data" / "index.js").is_file()

    probe_out = base / "pilot_out.json"
    rc_pilot = cli.main(["pilot", "--output", str(probe_out)])
    assert rc_pilot == 0
    assert probe_out.is_file()
