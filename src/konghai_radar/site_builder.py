"""Build the static radar site and export its paper metadata."""

from __future__ import annotations

import csv
from io import StringIO
import json
from pathlib import Path
import re
from tempfile import NamedTemporaryFile
from unicodedata import combining, normalize

from .pipeline import assert_no_score_fields
from .store import check_no_credentials


_PROJECT_ROOT = Path(__file__).resolve().parents[2]
_CONFERENCE_TRACKS = ("main", "findings", "demo", "workshop")
_CSV_FIELDS = (
    "work_id", "title", "authors", "first_public_date", "date_status", "tracks",
    "cross_track_count", "method_tags", "carrier_tags", "institution_channel",
    "matched_institutions", "venue_tier", "venue_name", "venue_track",
    "claimed_venue_hint", "open_source_status", "code_repos", "hf_resources",
    "project_pages", "arxiv_id", "doi", "source_uri", "takeaway_zh",
    "discovery_origin", "awesome_sources", "hf_upvotes", "hf_url",
    "max_github_stars", "max_stars_7d_gain", "repo_metrics",
)
_BIBTEX_ESCAPES = str.maketrans({
    "\\": r"{\textbackslash}", "{": r"{\textbraceleft}", "}": r"{\textbraceright}",
    "#": r"\#", "$": r"\$", "%": r"\%", "&": r"\&", "_": r"\_",
    "^": r"{\textasciicircum}", "~": r"{\textasciitilde}",
})
_BIBTEX_LINK_ESCAPES = str.maketrans({
    "{": "%7B", "}": "%7D", "\\": "%5C", " ": "%20",
    "\t": "%09", "\r": "%0D", "\n": "%0A",
})
_SCRIPT_ESCAPES = str.maketrans({"\u2028": r"\u2028", "\u2029": r"\u2029"})


def _validate_export(payload: object) -> None:
    assert_no_score_fields(payload)
    check_no_credentials(payload)


def _values(value, field: str | None = None) -> list[str]:
    """Extract strings from a scalar or list, projecting objects onto one field."""
    if not isinstance(value, (list, tuple)):
        value = (value,)
    result = []
    for item in value:
        if isinstance(item, dict) and field:
            item = item.get(field)
        if isinstance(item, str) and item.strip():
            result.append(item.strip())
    return result


def _venue(paper: dict) -> dict:
    return paper.get("venue") or {}


def _venue_field(paper: dict, field: str):
    return _venue(paper).get(field) or paper.get(field)


def _bibtex_year(paper: dict, published: bool) -> str:
    public = paper.get("first_public_date")
    publication = paper.get("publication_date") or paper.get("formal_publication_date")
    dates = (publication, _venue_field(paper, "venue_year"), public) if published else (public, publication)
    for date in (paper.get("year"), *dates):
        if match := re.match(r"\s*([0-9]{4})\b", str(date or "")):
            return match[1]
    return ""


def _ascii_words(value: str) -> list[str]:
    unaccented = "".join(char for char in normalize("NFKD", value.lower()) if not combining(char))
    return re.findall(r"[a-z0-9]+", unaccented)


def _citation_key(paper: dict, authors: list[str], title: str, year: str) -> tuple[str, str]:
    work_prefix = "".join(_ascii_words((paper.get("work_id") or "")[:8]))
    surname = ""
    if authors:
        first_author = authors[0]
        if "," in first_author:
            surname = first_author.split(",", 1)[0]
        else:
            name_parts = first_author.split()
            surname = name_parts[-1]
            if len(name_parts) > 1 and surname.lower().rstrip(".") in {"jr", "sr", "ii", "iii", "iv"}:
                surname = name_parts[-2]
        surname = "".join(_ascii_words(surname))
    title_word = next((word for word in _ascii_words(title) if word not in {"a", "an", "the"}), "")
    if surname and year and title_word:
        return surname + year + title_word, work_prefix
    return work_prefix or "paper", work_prefix


def _bibtex_record(paper: dict) -> tuple[str, str, str, dict[str, str]]:
    venue = _venue(paper)
    venue_track = _venue_field(paper, "venue_track")
    venue_name = _venue_field(paper, "venue_name")
    verified = venue.get("is_official_verified", paper.get("official_verified"))
    if verified is None:
        verified = _venue_field(paper, "venue_tier") == "official_verified"
    journal = paper.get("journal")
    if verified is True and venue_track == "journal":
        journal = journal or venue_name

    entry_type = "misc"
    publication_fields = {}
    if verified is True and venue_track in _CONFERENCE_TRACKS:
        entry_type = "inproceedings"
        if booktitle := paper.get("booktitle") or venue_name:
            publication_fields["booktitle"] = booktitle
    elif journal:
        entry_type = "article"
        publication_fields["journal"] = journal

    title = paper.get("title") or ""
    authors = _values(paper.get("authors"), "name")
    year = _bibtex_year(paper, published=entry_type != "misc")
    key, work_prefix = _citation_key(paper, authors, title, year)
    fields = {"title": title, "author": " and ".join(authors), "year": year, **publication_fields}
    if arxiv_id := paper.get("arxiv_id"):
        fields.update(eprint=arxiv_id, archivePrefix="arXiv")
        categories = _values(paper.get("arxiv_categories"))
        primary_class = paper.get("primaryClass") or paper.get("primary_class")
        if primary_class or categories:
            fields["primaryClass"] = primary_class or categories[0]
    if doi := paper.get("doi"):
        fields["doi"] = doi
    url = paper.get("url") or paper.get("source_uri") or paper.get("preprint_uri")
    if not url and arxiv_id:
        url = f"https://arxiv.org/abs/{arxiv_id}"
    if url:
        fields["url"] = url
    return entry_type, key, work_prefix, fields


def _format_bibtex(entry_type: str, key: str, fields: dict[str, str]) -> str:
    lines = [f"@{entry_type}{{{key},"]
    for field, value in fields.items():
        if field in {"doi", "url"}:
            escaped = value.strip().translate(_BIBTEX_LINK_ESCAPES)
        else:
            escaped = " ".join(value.split()).translate(_BIBTEX_ESCAPES)
        lines.append(f"  {field} = {{{escaped}}},")
    lines.append("}")
    return "\n".join(lines)


def paper_to_bibtex(paper: dict) -> str:
    """Return one BibTeX entry for a radar paper."""
    _validate_export(paper)
    entry_type, key, _, fields = _bibtex_record(paper)
    return _format_bibtex(entry_type, key, fields) + "\n"


def export_bibtex(papers: list[dict]) -> str:
    """Return a BibTeX bibliography with unique citation keys."""
    _validate_export(papers)
    entries = []
    used_keys = set()
    for paper in papers:
        entry_type, key, work_prefix, fields = _bibtex_record(paper)
        if key in used_keys:
            base = key + work_prefix if work_prefix and key != work_prefix else key
            key = base
            suffix = 2
            while key in used_keys:
                key = f"{base}{suffix}"
                suffix += 1
        used_keys.add(key)
        entries.append(_format_bibtex(entry_type, key, fields))
    return "\n\n".join(entries) + ("\n" if entries else "")


def _csv_row(paper: dict) -> dict:
    institution = paper.get("institution_channel")
    institution_info = institution if isinstance(institution, dict) else {}
    open_source = paper.get("open_source") or {}
    tracks = _values(paper.get("matched_tracks", paper.get("tracks")))
    repo_metrics = open_source.get("repo_metrics")
    return {
        "work_id": paper.get("work_id"),
        "title": paper.get("title"),
        "authors": "; ".join(_values(paper.get("authors"), "name")),
        "first_public_date": paper.get("first_public_date"),
        "date_status": paper.get("date_status"),
        "tracks": "; ".join(tracks),
        "cross_track_count": paper.get("cross_track_count", len(tracks)),
        "method_tags": "; ".join(_values(paper.get("method_tags"), "id")),
        "carrier_tags": "; ".join(_values(paper.get("carrier_tags"), "id")),
        "institution_channel": institution_info.get("channel") if isinstance(institution, dict) else institution,
        "matched_institutions": "; ".join(_values(
            institution_info.get("matched_institutions", paper.get("matched_institutions")),
        )),
        "venue_tier": _venue_field(paper, "venue_tier"),
        "venue_name": _venue_field(paper, "venue_name"),
        "venue_track": _venue_field(paper, "venue_track"),
        "claimed_venue_hint": _venue_field(paper, "claimed_venue_hint"),
        "open_source_status": open_source.get("status") or paper.get("open_source_status"),
        "code_repos": "; ".join(_values(open_source.get("code_repos", paper.get("code_repos")), "url")),
        "hf_resources": "; ".join(_values(open_source.get("hf_resources", paper.get("hf_resources")), "url")),
        "project_pages": "; ".join(_values(open_source.get("project_pages", paper.get("project_pages")), "url")),
        "arxiv_id": paper.get("arxiv_id"),
        "doi": paper.get("doi"),
        "source_uri": paper.get("source_uri"),
        "takeaway_zh": paper.get("takeaway_zh"),
        "discovery_origin": paper.get("discovery_origin"),
        "awesome_sources": "; ".join(_values(paper.get("awesome_sources"))),
        "hf_upvotes": paper.get("hf_upvotes"),
        "hf_url": paper.get("hf_url"),
        "max_github_stars": open_source.get("max_github_stars"),
        "max_stars_7d_gain": open_source.get("max_stars_7d_gain"),
        "repo_metrics": json.dumps(repo_metrics, ensure_ascii=False, allow_nan=False) if repo_metrics else "",
    }


def export_csv(papers: list[dict]) -> str:
    """Return CSV text with the fixed radar export columns."""
    _validate_export(papers)
    with StringIO(newline="") as buffer:
        writer = csv.DictWriter(buffer, fieldnames=_CSV_FIELDS)
        writer.writeheader()
        writer.writerows(_csv_row(paper) for paper in papers)
        return buffer.getvalue()


def _atomic_write(path: Path, content: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    handle = NamedTemporaryFile(dir=path.parent, prefix=f".{path.name}.", delete=False)
    staged_path = Path(handle.name)
    try:
        with handle:
            handle.write(content)
        staged_path.replace(path)
    finally:
        staged_path.unlink(missing_ok=True)


def write_data_bundle(index_payload: dict, data_dir: Path) -> dict[str, Path]:
    """Write the full index and curated exports, keyed by filename."""
    _validate_export(index_payload)
    verified = index_payload.get("verified_papers") or []
    curated = {field: index_payload.get(field) for field in ("window", "generated_at", "brand")}
    curated["verified_papers"] = verified
    for field in ("signals", "weekly_digests", "awesome_repositories"):
        if field in index_payload:
            curated[field] = index_payload[field]

    index_json = json.dumps(index_payload, ensure_ascii=False, allow_nan=False, indent=2)
    script_json = index_json.replace("</", r"<\/").replace("<!--", r"\u003c!--").translate(_SCRIPT_ESCAPES)
    contents = {
        "index.json": (index_json + "\n").encode("utf-8"),
        "index.js": f"window.__KONGHAI_RADAR_DATA__ = {script_json};\n".encode("utf-8"),
        "curated.json": (json.dumps(curated, ensure_ascii=False, allow_nan=False, indent=2) + "\n").encode("utf-8"),
        "curated.csv": export_csv(verified).encode("utf-8-sig"),
        "curated.bib": export_bibtex(verified).encode("utf-8"),
    }
    files = {name: data_dir / name for name in contents}
    for name, content in contents.items():
        _atomic_write(files[name], content)
    return files


def build_static_site(
    index_payload: dict, output_dir: Path | None = None, frontend_dir: Path | None = None,
) -> dict:
    """Publish a data bundle and any available frontend files."""
    output_dir = _PROJECT_ROOT / "dist" if output_dir is None else Path(output_dir)
    frontend_dir = _PROJECT_ROOT / "frontend" if frontend_dir is None else Path(frontend_dir)
    frontend_index = frontend_dir / "index.html"
    assets_dir = frontend_dir / "assets"
    has_frontend = frontend_index.is_file() and assets_dir.is_dir()
    assets = sorted(path for path in assets_dir.rglob("*") if path.is_file()) if has_frontend else []

    files = write_data_bundle(index_payload, output_dir / "data")
    if has_frontend:
        (output_dir / "assets").mkdir(exist_ok=True)
        for source in [*assets, frontend_index]:
            relative_path = source.relative_to(frontend_dir)
            target = output_dir / relative_path
            _atomic_write(target, source.read_bytes())
            files[relative_path.as_posix()] = target

    return {
        "output_dir": str(output_dir),
        "files": {name: str(path) for name, path in files.items()},
        "verified_count": len(index_payload.get("verified_papers") or []),
        "date_unverified_count": len(index_payload.get("date_unverified_papers") or []),
    }
