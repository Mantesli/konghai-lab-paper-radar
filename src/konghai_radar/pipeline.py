"""Normalize Scout results, verify venues incrementally, and build radar snapshots."""

from __future__ import annotations

from collections import Counter, defaultdict
from collections.abc import Mapping
from datetime import UTC, date, datetime
from functools import partial
import json
from pathlib import Path
import re

from . import awesome_sync, scout_bridge, signals
from .code_analysis import analyze_open_source
from .store import RadarStore, check_no_credentials
from .taxonomy import classify_paper_tags, load_taxonomy
from .venue_analysis import analyze_venue


FORBIDDEN_SCORE_KEYS = {
    "score", "rating", "stars", "academic_score", "reading_score",
    "relevance_score", "personal_score", "priority_signal",
}

_TAKEAWAYS_PATH = Path(__file__).resolve().parents[2] / "config" / "curated_takeaways.json"
_CHANNEL_ORDER = {"primary": 0, "expanded": 1, "breakthrough": 2}
_WARNINGS = (
    "零评分：雷达索引不包含任何学术评分。",
    "机构仅代表发现通道优先级，绝不代表学术质量加分。",
    "首次公开日期未核验的论文单独展示，不计入主时间线及聚合统计。",
    "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）。",
)
_AWESOME_FIELDS = (
    "work_id", "arxiv_id", "title", "authors", "abstract", "arxiv_categories", "author_claimed_note",
    "journal_ref_note", "first_public_date", "date_status", "date_verified", "updated_date",
    "source_uri", "preprint_uri", "open_access_pdf", "doi", "matched_tracks", "matched_track_labels",
    "affiliations", "raw_affiliation_strings",
    "awesome_sources", "extra_code_repos", "extra_project_pages",
)


def _strip_score_fields(value):
    if isinstance(value, Mapping):
        return {
            key: _strip_score_fields(child)
            for key, child in value.items()
            if str(key).casefold() not in FORBIDDEN_SCORE_KEYS
        }
    if isinstance(value, (list, tuple)):
        return [_strip_score_fields(child) for child in value]
    return value


def assert_no_score_fields(payload) -> None:
    """Raise on forbidden keys anywhere in a JSON-like payload."""
    if isinstance(payload, Mapping):
        for key, value in payload.items():
            if str(key).casefold() in FORBIDDEN_SCORE_KEYS:
                raise ValueError(f"Forbidden field in radar payload: {key}")
            assert_no_score_fields(value)
    elif isinstance(payload, (list, tuple)):
        for value in payload:
            assert_no_score_fields(value)


def load_takeaways(path: str | Path | None = None) -> dict:
    """Read optional work-ID and arXiv-ID annotations."""
    source = _TAKEAWAYS_PATH if path is None else Path(path)
    try:
        with source.open(encoding="utf-8") as handle:
            return json.load(handle)
    except FileNotFoundError:
        return {}


def _text(value):
    return (value.strip() or None) if isinstance(value, str) else None


def _items(value):
    if isinstance(value, (list, tuple)):
        return value
    if isinstance(value, (str, Mapping)):
        return (value,)
    return ()


def _names(values, *fields):
    names = []
    for value in _items(values):
        if isinstance(value, Mapping):
            value = next((value[field] for field in fields if _text(value.get(field))), None)
        name = _text(value)
        if name:
            names.append(name)
    return names


def _deduplicate_names(names):
    unique = {}
    for name in names:
        unique.setdefault(name.casefold(), name)
    return list(unique.values())


def _arxiv_id(raw_paper):
    for record in (raw_paper, *_items(raw_paper.get("source_records"))):
        if isinstance(record, Mapping) and (arxiv_id := _text(record.get("arxiv_id"))):
            return re.sub(r"v\d+$", "", arxiv_id.lower().removeprefix("arxiv:").strip())
    return None


def _open_source(raw_paper):
    extra_links = {
        "code_repos": _names(raw_paper.get("extra_code_repos")),
        "project_pages": _names(raw_paper.get("extra_project_pages")),
    }
    return analyze_open_source({
        **raw_paper,
        "source_records": [*_items(raw_paper.get("source_records")), extra_links],
    })


def _takeaway(config, work_id, arxiv_id):
    if arxiv_id:
        arxiv_id = re.sub(r"v\d+$", "", arxiv_id, flags=re.IGNORECASE)
    for field, identifier in (("by_work_id", work_id), ("by_arxiv_id", arxiv_id)):
        entries = config.get(field) or {}
        if identifier and (value := _text(entries.get(identifier))):
            return value
    return None


def _venue_metadata(paper, raw_paper, verification_result):
    venue = analyze_venue(raw_paper, verification_result)
    paper["venue"] = _strip_score_fields(venue)
    if verification_result:
        publication_date = _text(verification_result.get("formal_publication_date"))
        if publication_date and analyze_venue({}, verification_result)["is_official_verified"]:
            paper["publication_date"] = publication_date
        if not paper["open_access_pdf"]:
            paper["open_access_pdf"] = _text(verification_result.get("open_access_pdf"))
        citation_count = verification_result.get("citation_count")
        if "citation_count" not in paper and type(citation_count) is int:
            paper["citation_count"] = citation_count


def normalize_paper(raw_paper, taxonomy_cfg, takeaways_cfg, verification_result=None, date_verified_bucket=True) -> dict:
    """Project Scout records onto the radar schema and apply local evidence rules."""
    work_id = _text(raw_paper.get("work_id"))
    records = [record for record in _items(raw_paper.get("source_records")) if isinstance(record, Mapping)]
    records = [raw_paper, *records]

    def first_text(field):
        return next((value for record in records if (value := _text(record.get(field)))), None)

    arxiv_id = _arxiv_id(raw_paper)
    preprint_uri = first_text("preprint_uri") or next(
        (uri for record in records if record.get("source") == "arxiv" and (uri := _text(record.get("source_uri")))),
        None,
    )
    if preprint_uri is None and arxiv_id:
        preprint_uri = f"https://arxiv.org/abs/{arxiv_id}"
    affiliations = _deduplicate_names(
        name
        for record in records
        for field in ("affiliations", "raw_affiliation_strings")
        for name in _names(record.get(field), "display_name", "name")
    )
    matched_tracks = list(dict.fromkeys(_names(raw_paper.get("matched_tracks"))))
    cross_track_count = raw_paper.get("cross_track_count")
    paper = {
        "work_id": work_id,
        "title": first_text("title"),
        "abstract": first_text("abstract"),
        "authors": next(
            (names for record in records if (names := _names(record.get("authors"), "display_name", "name"))), []
        ),
        "affiliations": affiliations,
        "arxiv_id": arxiv_id,
        "doi": first_text("doi"),
        "source_uri": first_text("source_uri"),
        "preprint_uri": preprint_uri,
        "open_access_pdf": first_text("open_access_pdf"),
        "arxiv_categories": list(dict.fromkeys(
            category for record in records for category in _names(record.get("arxiv_categories"))
        )),
        "first_public_date": _text(raw_paper.get("first_public_date")),
        "publication_date": first_text("formal_publication_date") or first_text("publication_date"),
        "updated_date": first_text("updated_date"),
        "date_status": _text(raw_paper.get("date_status")) or ("verified" if date_verified_bucket else "date_unverified"),
        "date_verified_bucket": bool(date_verified_bucket),
        "matched_tracks": matched_tracks,
        "matched_track_labels": _names(raw_paper.get("matched_track_labels")) or matched_tracks.copy(),
        "cross_track_count": cross_track_count if type(cross_track_count) is int else len(matched_tracks),
        "discovery_origin": _text(raw_paper.get("discovery_origin")) or "radar_scan",
        "awesome_sources": _deduplicate_names(_names(raw_paper.get("awesome_sources"))),
        "risk_flags": _names(raw_paper.get("risk_flags")),
        "takeaway_zh": _takeaway(takeaways_cfg, work_id, arxiv_id),
        **_strip_score_fields(classify_paper_tags(raw_paper, taxonomy_cfg)),
        "open_source": _open_source(raw_paper),
    }
    citation_count = raw_paper.get("citation_count")
    if type(citation_count) is int:
        paper["citation_count"] = citation_count
    _venue_metadata(paper, raw_paper, verification_result)
    return paper


def _verification_order(paper, prelim_venue):
    institution_channel = paper.get("institution_channel") or {}
    source_channel = paper.get("source_channel") or institution_channel.get("channel")
    return (
        paper.get("cross_track_count", 0) >= 2,
        source_channel == "primary",
        prelim_venue.get("venue_tier") == "unverified_claim",
        paper.get("first_public_date") or "",
    )


def incremental_verify_venues(
    papers, store, verifier_fn, verify_limit=12, cache_ttl_seconds=604800, no_network=False,
) -> tuple[dict[str, dict], dict]:
    """Return cached and live venue evidence with counts for this run."""
    results = {}
    pending = []
    summary = dict.fromkeys(("cache_hits", "live_checked", "live_errors", "skipped_by_budget"), 0)

    for paper in papers:
        work_id = paper.get("work_id")
        if not work_id:
            continue
        cached = store.get_venue_cache(work_id, ttl_seconds=cache_ttl_seconds) if store is not None else None
        if cached is not None:
            summary["cache_hits"] += 1
            results[work_id] = _strip_score_fields(cached)
            continue

        prelim_venue = paper.get("venue") or paper.get("prelim_venue") or analyze_venue(paper)
        if not (prelim_venue.get("is_official_verified") or prelim_venue.get("venue_tier") == "official_verified"):
            pending.append((_verification_order(paper, prelim_venue), paper))

    if no_network or verifier_fn is None:
        return results, summary

    verify_limit = max(0, verify_limit)
    summary["skipped_by_budget"] = max(0, len(pending) - verify_limit)
    pending.sort(key=lambda candidate: candidate[0], reverse=True)
    for _, paper in pending[:verify_limit]:
        request = {key: paper.get(key) for key in ("title", "arxiv_id", "doi")}
        try:
            result = verifier_fn(request)
            if not isinstance(result, Mapping) or result.get("status") not in (None, "ok"):
                raise ValueError("Venue verifier returned no usable result")
            result = _strip_score_fields(result)
            check_no_credentials(result)
        except Exception:
            summary["live_errors"] += 1
            continue

        work_id = paper["work_id"]
        if store is not None:
            store.save_venue_cache(work_id, result, ttl_seconds=cache_ttl_seconds)
        results[work_id] = result
        summary["live_checked"] += 1
    return results, summary


def _day(value):
    if isinstance(value, datetime):
        return value.date()
    if isinstance(value, date):
        return value
    if isinstance(value, str):
        try:
            return datetime.fromisoformat(value).date()
        except ValueError:
            return None
    return None


def _candidate_groups(candidates):
    """Group records by either identifier, including records that connect two groups."""
    groups = {}
    aliases = {}
    for index, candidate in enumerate(candidates):
        raw, _, _ = candidate
        keys = [
            (field, value) for field, value in (("arxiv", _arxiv_id(raw)), ("work", _text(raw.get("work_id"))))
            if value
        ]
        matches = sorted({aliases[key] for key in keys if key in aliases})
        group_id = matches[0] if matches else index
        entries, group_keys = groups.setdefault(group_id, ([], set()))
        for other_id in matches[1:]:
            other_entries, other_keys = groups.pop(other_id)
            entries.extend(other_entries)
            group_keys.update(other_keys)
        entries.append(candidate)
        group_keys.update(keys)
        aliases.update(dict.fromkeys(group_keys, group_id))
    return (entries for entries, _ in groups.values())


def _merge_candidates(entries):
    """Keep radar identifiers and aggregate track, link, and verified date evidence."""
    canonical = entries[0][0]
    if len(entries) == 1:
        return canonical, entries[0][1]

    tracks = {}
    for raw, _, _ in entries:
        labels = _names(raw.get("matched_track_labels"))
        for index, track in enumerate(_names(raw.get("matched_tracks"))):
            if track not in tracks or tracks[track] == track:
                tracks[track] = labels[index] if index < len(labels) else track

    merged = dict(canonical)
    merged["arxiv_id"] = next((aid for raw, _, _ in entries if (aid := _arxiv_id(raw))), None)
    if not merged.get("work_id"):
        merged["work_id"] = next((raw["work_id"] for raw, _, _ in entries if raw.get("work_id")), None)
    sources = {is_awesome for _, _, is_awesome in entries}
    if sources == {False, True}:
        merged["discovery_origin"] = "radar_and_awesome"
    elif sources == {True}:
        merged["discovery_origin"] = "awesome_sync"
    verified_dates = [
        (day, raw["first_public_date"]) for raw, verified, _ in entries
        if verified and (day := _day(raw.get("first_public_date")))
    ]
    in_verified_bucket = any(verified for _, verified, _ in entries)
    if verified_dates:
        merged["first_public_date"] = min(verified_dates, key=lambda item: item[0])[1]
        merged["date_status"] = "verified"
    merged.update(
        matched_tracks=list(tracks), matched_track_labels=list(tracks.values()), cross_track_count=len(tracks),
    )
    merged["source_records"] = [*_items(canonical.get("source_records"))]
    for raw, _, _ in entries[1:]:
        merged["source_records"].extend([raw, *_items(raw.get("source_records"))])
    for field in ("awesome_sources", "extra_code_repos", "extra_project_pages"):
        merged[field] = list(dict.fromkeys(name for raw, _, _ in entries for name in _names(raw.get(field))))
    return merged, in_verified_bucket


def _fuse_candidates(radar_payload, awesome_result, embedded_results):
    candidates = [
        (raw, verified, False)
        for field, verified in (("all_candidates", True), ("all_date_unverified_candidates", False))
        for raw in radar_payload.get(field) or []
    ]
    for raw in awesome_result.get("papers") or []:
        # Awesome's venue evidence is limited to arXiv's author and journal notes.
        paper = {key: raw[key] for key in _AWESOME_FIELDS if key in raw}
        paper["discovery_origin"] = "awesome_sync"
        verified = (
            _day(paper.get("first_public_date")) is not None
            and paper.get("date_verified") is not False
            and paper.get("date_status") in (None, "verified")
        )
        candidates.append((paper, verified, True))

    verified_papers, isolated_papers = [], []
    for entries in _candidate_groups(candidates):
        raw, verified = _merge_candidates(entries)
        (verified_papers if verified else isolated_papers).append(raw)
        work_id = _text(raw.get("work_id"))
        result = embedded_results.get(work_id)
        for record, _, is_awesome in entries:
            other = embedded_results.get(_text(record.get("work_id")))
            if not is_awesome and other and (
                result is None
                or (analyze_venue({}, other)["is_official_verified"] and not analyze_venue({}, result)["is_official_verified"])
            ):
                result = other
        if work_id and result is not None:
            embedded_results[work_id] = result
    return verified_papers, isolated_papers


def _sort_key(paper):
    first_public_date = _day(paper["first_public_date"])
    return (
        -first_public_date.toordinal() if first_public_date else 0,
        -paper["cross_track_count"],
        _CHANNEL_ORDER.get(paper["institution_channel"]["channel"], 9),
        paper["work_id"] or "",
    )


def _aggregate(papers, date_unverified_count, end_date):
    by_track = Counter()
    by_method_tag = Counter()
    by_carrier_tag = Counter()
    by_channel = Counter()
    by_venue_tier = Counter()
    by_official_series = Counter()
    by_open_source = Counter()
    open_source_by_track = defaultdict(Counter)
    timeline = {}
    cross_track_count = 0
    official_verified_count = 0
    recent = dict.fromkeys((7, 30, 90), 0)

    for paper in papers:
        venue = paper["venue"]
        open_source = paper["open_source"]["status"]
        cross_track = paper["cross_track_count"] >= 2
        official = venue["is_official_verified"]
        cross_track_count += cross_track
        official_verified_count += official
        by_track.update(paper["matched_tracks"])
        by_method_tag.update(tag["id"] for tag in paper["method_tags"])
        by_carrier_tag.update(tag["id"] for tag in paper["carrier_tags"])
        by_channel[paper["institution_channel"]["channel"]] += 1
        by_venue_tier[venue["venue_tier"]] += 1
        if official and venue.get("venue_series"):
            by_official_series[venue["venue_series"]] += 1
        by_open_source[open_source] += 1
        for track in paper["matched_tracks"]:
            open_source_by_track[track][open_source] += 1

        first_public_date = _day(paper["first_public_date"])
        if first_public_date is None:
            continue
        age = (end_date - first_public_date).days
        for days in recent:
            recent[days] += 0 <= age < days
        day = first_public_date.isoformat()
        daily = timeline.setdefault(day, {"date": day, "total": 0, "official_verified": 0, "has_code": 0, "cross_track": 0})
        daily["total"] += 1
        daily["official_verified"] += official
        daily["has_code"] += open_source == "has_code"
        daily["cross_track"] += cross_track

    return {
        "total_verified": len(papers),
        "date_unverified_count": date_unverified_count,
        "cross_track_count": cross_track_count,
        "official_verified_count": official_verified_count,
        "has_code_count": by_open_source["has_code"],
        **{f"recent_{days}d_count": count for days, count in recent.items()},
        "by_track": dict(by_track),
        "by_method_tag": dict(by_method_tag),
        "by_carrier_tag": dict(by_carrier_tag),
        "by_channel": dict(by_channel),
        "by_venue_tier": dict(by_venue_tier),
        "by_official_venue_series": dict(by_official_series),
        "by_open_source_status": dict(by_open_source),
        "open_source_by_track": {track: dict(counts) for track, counts in open_source_by_track.items()},
        "timeline_by_date": list(timeline.values()),
    }


def build_index_from_radar_payload(
    radar_payload, *, store=None, taxonomy_cfg=None, takeaways_cfg=None,
    verify_limit=0, verifier_fn=None, no_network=False, as_of=None,
    awesome_result=None, hf_map=None, repo_stats_map=None,
) -> dict:
    """Build a frontend index with separate date-verified and isolated lists."""
    taxonomy_cfg = load_taxonomy() if taxonomy_cfg is None else taxonomy_cfg
    takeaways_cfg = load_takeaways() if takeaways_cfg is None else takeaways_cfg
    awesome_result = awesome_result or {}
    embedded_results = dict(radar_payload.get("venue_verifications") or {})
    raw_verified, raw_isolated = _fuse_candidates(radar_payload, awesome_result, embedded_results)

    def normalize(raw_papers, date_verified):
        return [
            normalize_paper(
                raw, taxonomy_cfg, takeaways_cfg, embedded_results.get(_text(raw.get("work_id"))), date_verified,
            )
            for raw in raw_papers
        ]

    verified = normalize(raw_verified, True)
    isolated = normalize(raw_isolated, False)
    if verifier_fn is None:
        verifier_fn = partial(scout_bridge.verify_paper_venue, data_dir=getattr(store, "data_dir", None))
    venue_candidates = [
        {**paper, "source_channel": raw.get("source_channel")}
        for raw, paper in zip([*raw_verified, *raw_isolated], [*verified, *isolated])
    ]
    results, verification_summary = incremental_verify_venues(
        venue_candidates, store, verifier_fn, verify_limit=verify_limit, no_network=no_network,
    )
    for raw_papers, normalized in ((raw_verified, verified), (raw_isolated, isolated)):
        for raw, paper in zip(raw_papers, normalized):
            work_id = paper["work_id"]
            if work_id not in results or paper["venue"]["is_official_verified"]:
                continue
            if embedded := embedded_results.get(work_id):
                raw = {**raw, "source_records": [embedded, *_items(raw.get("source_records"))]}
            _venue_metadata(paper, raw, results[work_id])

    verified.sort(key=_sort_key)
    tracks_by_id = radar_payload.get("by_track") or {}
    tracks = radar_payload.get("tracks_scanned") or radar_payload.get("tracks")
    if not tracks:
        tracks = [{"track_id": key, "label_zh": value.get("label_zh", key)} for key, value in tracks_by_id.items()]
    tracks = list(tracks)
    track_ids = {track.get("track_id") if isinstance(track, Mapping) else track for track in tracks}
    for paper in [*verified, *isolated]:
        for i, track in enumerate(paper["matched_tracks"]):
            if track not in track_ids:
                labels = paper["matched_track_labels"]
                tracks.append({"track_id": track, "label_zh": labels[i] if i < len(labels) else track})
                track_ids.add(track)
    source_status = radar_payload.get("source_status_by_track")
    if source_status is None:
        source_status = {track: info.get("source_status") or [] for track, info in tracks_by_id.items()}

    now = datetime.now(UTC)
    generated_at = _text(radar_payload.get("generated_at")) or now.isoformat()
    window = radar_payload.get("window") or {}
    end_date = _day(as_of) or _day(window.get("end")) or _day(generated_at) or now.date()
    payload = {
        "schema_version": "1.0",
        "brand": "空海Lab · 论文检索雷达",
        "generated_at": generated_at,
        "window": _strip_score_fields(window),
        "channel": _text(radar_payload.get("channel")) or "all",
        "tracks": _strip_score_fields(tracks),
        "taxonomy": _strip_score_fields({
            "method_tags": taxonomy_cfg["method_tags"],
            "carrier_tags": taxonomy_cfg["carrier_tags"],
            "zh_en_synonyms": taxonomy_cfg.get("zh_en_synonyms", {}),
        }),
        "source_status_by_track": _strip_score_fields(source_status),
        "quota_warnings": _strip_score_fields(radar_payload.get("quota_warnings") or []),
        "warnings": list(dict.fromkeys([
            *_names(radar_payload.get("warnings")), *_names(awesome_result.get("warnings")), *_WARNINGS,
        ])),
        "verification_summary": verification_summary,
        "verified_papers": verified,
        "date_unverified_papers": isolated,
        "stats": _aggregate(verified, len(isolated), end_date),
        "awesome_repositories": _strip_score_fields(awesome_result.get("repo_summaries") or []),
    }
    if data_origin := _text(radar_payload.get("data_origin")):
        payload["data_origin"] = data_origin
    _attach_signals(payload, hf_map, repo_stats_map, end_date)
    return payload


def _attach_signals(payload, hf_map, repo_stats_map, as_of):
    payload["signals"], payload["weekly_digests"] = signals.build_signals_and_weekly(
        payload["verified_papers"], payload["awesome_repositories"],
        hf_map=hf_map or {}, repo_stats_map=repo_stats_map or {}, as_of=as_of,
    )
    assert_no_score_fields(payload)
    check_no_credentials(payload)


def _github_repositories(payload):
    urls = [row.get("url") or f"https://github.com/{row.get('repo', '')}" for row in payload["awesome_repositories"]]
    urls.extend(url for paper in payload["verified_papers"] for url in paper["open_source"]["code_repos"])
    return list(dict.fromkeys(slug for url in urls if (slug := signals.extract_github_repo_slug(url))))


def run_full_scan(
    *, tracks=None, window_months=3, channel="all", budget_per_track=15, verify_limit=12,
    no_network=False, data_dir=None, as_of=None, radar_payload=None,
    sync_awesome=True, awesome_limit_per_repo=12, fetch_signals=True, github_repo_limit=None,
) -> dict:
    """Run discovery, build the index, and persist the finished snapshot."""
    request = {
        "tracks": tracks,
        "window_months": window_months,
        "channel": channel,
        "budget_per_track": budget_per_track,
        "no_network": no_network,
        "as_of": as_of.isoformat() if isinstance(as_of, date) else as_of,
    }
    with RadarStore(data_dir) as store:
        if radar_payload is None:
            radar_payload = scout_bridge.run_radar(request, data_dir=store.data_dir)
        radar_payload = {"channel": channel, **radar_payload}
        awesome_result = None
        if sync_awesome:
            awesome_result = awesome_sync.sync_awesome_repositories(
                awesome_sync.load_awesome_sources(), store=store, data_dir=store.data_dir,
                no_network=no_network, limit_per_repo=awesome_limit_per_repo,
            )
        payload = build_index_from_radar_payload(
            radar_payload,
            store=store,
            verifier_fn=partial(scout_bridge.verify_paper_venue, data_dir=store.data_dir),
            verify_limit=verify_limit,
            no_network=no_network,
            as_of=as_of,
            awesome_result=awesome_result,
        )
        if fetch_signals:
            signal_date = _day(as_of) or _day(payload["window"].get("end")) or _day(payload["generated_at"])
            hf_map = signals.fetch_hf_daily_papers(store=store, no_network=no_network, as_of=signal_date)
            repo_stats_map, github_status = signals.fetch_github_repo_stats(
                _github_repositories(payload), store=store, no_network=no_network, limit=github_repo_limit,
            )
            payload["github_fetch_status"] = github_status
            if github_status.get("rate_limited"):
                payload["quota_warnings"].append("GitHub 仓库统计触发限流，本次剩余请求已跳过。")
            _attach_signals(payload, hf_map, repo_stats_map, signal_date)
        if not payload["verified_papers"]:
            previous = store.load_latest_healthy_snapshot()
            if previous and previous.get("verified_papers"):
                preserved = dict(previous)
                preserved["source_status_by_track"] = payload.get("source_status_by_track") or preserved.get("source_status_by_track")
                preserved["degraded_scan_preserved_previous"] = True
                warnings = list(preserved.get("warnings") or [])
                notice = (
                    f"主数据源本次临时异常导致 0 篇已核验论文，已自动保留上次健康快照"
                    f"（共 {len(preserved['verified_papers'])} 篇），避免覆盖为空页面。"
                )
                if notice not in warnings:
                    warnings.insert(0, notice)
                preserved["warnings"] = warnings
                return preserved
        store.save_snapshot(payload)
    return payload
