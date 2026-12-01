import csv
import io
import json
from pathlib import Path
from shutil import rmtree
from tempfile import gettempdir
from uuid import uuid4

import pytest

from konghai_radar.pipeline import build_index_from_radar_payload
from konghai_radar.site_builder import (
    build_static_site,
    export_bibtex,
    export_csv,
    paper_to_bibtex,
)


@pytest.fixture
def temp_out():
    root = Path(gettempdir()).resolve()
    d = root / f"konghai-site-{uuid4().hex}"
    d.mkdir()
    try:
        yield d
    finally:
        rmtree(d)


def _load_pilot_index():
    fixture_path = Path(__file__).resolve().parent / "fixtures" / "pilot_radar_fixture.json"
    raw = json.loads(fixture_path.read_text(encoding="utf-8"))
    return build_index_from_radar_payload(raw, no_network=True)


def test_build_static_site_bundle_and_assets(temp_out):
    index_payload = _load_pilot_index()
    summary = build_static_site(index_payload, output_dir=temp_out)

    assert summary["verified_count"] == 5
    assert summary["date_unverified_count"] == 1

    expected_paths = [
        temp_out / "index.html",
        temp_out / "assets" / "style.css",
        temp_out / "assets" / "app.js",
        temp_out / "data" / "index.json",
        temp_out / "data" / "index.js",
        temp_out / "data" / "curated.json",
        temp_out / "data" / "curated.csv",
        temp_out / "data" / "curated.bib",
    ]
    for p in expected_paths:
        assert p.is_file(), f"Missing built artifact: {p}"

    loaded = json.loads((temp_out / "data" / "index.json").read_text(encoding="utf-8"))
    assert loaded["brand"] == "空海Lab · 论文检索雷达"
    assert len(loaded["verified_papers"]) == 5
    assert len(loaded["date_unverified_papers"]) == 1

    js_text = (temp_out / "data" / "index.js").read_text(encoding="utf-8")
    assert js_text.startswith("window.__KONGHAI_RADAR_DATA__ = ")
    assert "</script>" not in js_text.lower()

    csv_raw = (temp_out / "data" / "curated.csv").read_bytes()
    assert csv_raw.startswith(b"\xef\xbb\xbf")
    rows = list(csv.DictReader(io.StringIO(csv_raw.decode("utf-8-sig"))))
    assert len(rows) == 5
    for forbidden in ("score", "rating", "stars", "academic_score"):
        assert forbidden not in rows[0]


def test_bibtex_and_csv_invariants():
    index_payload = _load_pilot_index()
    verified = index_payload["verified_papers"]
    bib = export_bibtex(verified)
    assert "@inproceedings{" in bib or "@article{" in bib
    assert "@misc{" in bib

    # Author claim must NEVER become @inproceedings
    claim_paper = next(p for p in verified if p["venue"]["venue_tier"] == "unverified_claim")
    claim_bib = paper_to_bibtex(claim_paper)
    assert claim_bib.startswith("@misc{")
    assert "booktitle" not in claim_bib

    # Forbidden score field rejected on export
    tampered = dict(claim_paper, rating=5)
    with pytest.raises((ValueError, AssertionError)):
        paper_to_bibtex(tampered)
    with pytest.raises((ValueError, AssertionError)):
        export_csv([tampered])


def test_frontend_v2_view_contract():
    frontend = Path(__file__).resolve().parents[1] / "frontend"
    html = (frontend / "index.html").read_text(encoding="utf-8")
    app = (frontend / "assets" / "app.js").read_text(encoding="utf-8")
    removed_copy = (
        "严谨多源 · 零评分",
        "零学术评分 · 时间轴严格按首次公开日核验 · 作者自述不等于官方录用 · 公开链接不等于独立复现",
        "零 GitHub API · 纯静态提取 · 公开链接 ≠ 独立复现",
        "（零 GitHub API 静态提取）",
    )
    for filename, source in (("index.html", html), ("app.js", app)):
        text = " ".join(source.split())
        for phrase in removed_copy:
            assert phrase not in text, f"{filename} contains removed copy: {phrase}"

    for container_id in (
        "view-weekly",
        "weekly-nav",
        "weekly-content",
        "view-resources",
        "resources-track",
        "resources-list",
        "signals-deck",
        "hf-trending-list",
        "rising-repos-list",
        "top-repos-list",
    ):
        assert f'id="{container_id}"' in html, f"Missing frontend container: {container_id}"
