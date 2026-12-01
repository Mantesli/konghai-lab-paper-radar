"""Classify venue evidence from Paper Scout and extract unverified publication clues."""

from __future__ import annotations

import re
from collections.abc import Mapping
from typing import Any


_OFFICIAL_TRACKS = ("main", "journal", "findings", "demo", "workshop")
_OFFICIAL_SOURCES = ("crossref", "openreview", "dblp")
_OFFICIAL_STATUSES = ("official_verified_accepted", "official_verified_published")
_REVIEW_STATUSES = ("under_review", "rejected_or_withdrawn")
_S2_STATUS = "s2_indexed_unverified"
_STATUS_FIELDS = ("venue_verification_status", "venue_status")
_CLAIM_FIELDS = ("author_claimed_note", "journal_ref_note")
_RECORD_CLAIM_FIELDS = (*_CLAIM_FIELDS, "comment", "comments", "journal_ref", "journal-ref", "note")
_VENUE_TIER_LABELS_ZH = {
    "official_verified": "官方核验录用",
    "under_review_or_withdrawn": "OpenReview 在审/撤稿",
    "unverified_claim": "待官方核验线索",
    "preprint": "仅预印本",
}

_PREPRINT_NAME = re.compile(
    r"\b(?:corr|arxiv|biorxiv|medrxiv|zenodo|ssrn|preprints?|computation research repository)\b",
    re.IGNORECASE,
)
_VENUE_ALIASES = {
    "NeurIPS": r"NeurIPS|NIPS|(?:Advances in )?Neural Information Processing Systems",
    "ICLR": r"ICLR|International Conference on Learning Representations",
    "ICML": r"ICML|International Conference on Machine Learning",
    "CVPR": r"CVPR|Conference on Computer Vision and Pattern Recognition",
    "ICCV": r"ICCV|International Conference on Computer Vision",
    "ECCV": r"ECCV|European Conference on Computer Vision",
    "ACL": r"ACL|Annual Meeting of the Association for Computational Linguistics",
    "EMNLP": r"EMNLP|(?:Conference on )?Empirical Methods in Natural Language Processing",
    "AAAI": r"AAAI|Association for the Advancement of Artificial Intelligence",
    "CoRL": r"CoRL|Conference on Robot Learning",
    "RSS": r"RSS|Robotics\s*[:,]?\s+Science and Systems",
    "ICRA": r"ICRA|International Conference on Robotics and Automation",
    "IROS": r"IROS|International Conference on Intelligent Robots and Systems",
    "T_RO": r"T[-‐‑– ]?RO|(?:IEEE )?Transactions on Robotics|IEEE Trans\.? Robot\.?",
    "RA_L": r"RA[-‐‑– ]?L|(?:IEEE )?Robotics and Automation Letters|IEEE Robot\.? Autom\.? Lett\.?",
    "Science_Robotics": r"Science Robotics",
    "TMLR": r"TMLR|Transactions on Machine Learning Research",
    "JMLR": r"JMLR|Journal of Machine Learning Research",
    "IJRR": r"IJRR|International Journal of Robotics Research",
    "IJCAI": r"IJCAI|International Joint Conference on Artificial Intelligence",
    "COLM": r"COLM|Conference on Language Modeling",
    "AISTATS": r"AISTATS|International Conference on Artificial Intelligence and Statistics",
    "Nature_Machine_Intelligence": r"Nature Machine Intelligence",
    "Nature_Communications": r"Nature Communications",
}
_VENUE_SERIES = re.compile(
    r"\b(?:" + "|".join(f"(?P<{series}>{aliases})" for series, aliases in _VENUE_ALIASES.items()) + r")\b",
    re.IGNORECASE,
)
_SERIES_LABELS = {"T_RO": "T-RO", "RA_L": "RA-L"}
_YEAR = re.compile(r"\b(?:19|20)\d{2}\b")
_PUBLICATION_PREFIX = re.compile(
    r"^(?:(?:this|our) (?:paper|work|article) (?:was |is |has been )?)?"
    r"(?:accepted (?:for publication )?(?:to|at|in|by)|(?:to |will )appear (?:in|at)|published in)\s+",
    re.IGNORECASE,
)
_VENUE_PREFIX = re.compile(
    r"^(?:(?:the|proceedings of|findings of|[0-9]{4}|[0-9]+(?:st|nd|rd|th)|IEEE(?:/CVF|/RSJ)?|ACM)\s+)*$",
    re.IGNORECASE,
)
_PUBLICATION_WORD = re.compile(
    r"\b(?:conference|symposium|workshop|journal|transactions|proceedings|letters)\b", re.IGNORECASE,
)
_CLAIM_CLAUSE_BREAK = re.compile(
    r"[;\n]|[.,]\s+(?=(?:(?:this|our) (?:paper|work|article)|accepted|to appear|published)\b)",
    re.IGNORECASE,
)
_NON_ACCEPTANCE = re.compile(r"\b(?:submitted|submission|under review|rejected|withdrawn|not accepted)\b", re.IGNORECASE)


def _publication_name(value: Any) -> str | None:
    if isinstance(value, str) and value.strip() and not _PREPRINT_NAME.search(value):
        return " ".join(value.split())
    return None


def _series_label(match: re.Match[str]) -> str:
    series = match.lastgroup or ""
    return _SERIES_LABELS.get(series, series.replace("_", " "))


def normalize_venue_series(venue_name: str | None) -> str | None:
    """Return the canonical series of a recognized conference or journal."""
    name = _publication_name(venue_name)
    match = _VENUE_SERIES.search(name) if name else None
    return _series_label(match) if match else None


def _has_status(record: Mapping[str, Any], *statuses: str) -> bool:
    return any(record.get(field) in statuses for field in _STATUS_FIELDS)


def _has_verified_venue_fields(record: Mapping[str, Any]) -> bool:
    return (
        record.get("venue_verified") is True
        and record.get("venue_track") in _OFFICIAL_TRACKS
        and _publication_name(record.get("venue_name")) is not None
        and all(record.get(field) in (None, *_OFFICIAL_STATUSES) for field in _STATUS_FIELDS)
    )


def _is_official_source(source: Any, uri_field: str) -> bool:
    return (
        isinstance(source, Mapping)
        and source.get("source") in _OFFICIAL_SOURCES
        and isinstance(source.get(uri_field), str)
        and bool(source[uri_field].strip())
        and source.get("venue_status") in (None, *_OFFICIAL_STATUSES)
    )


def _venue_metadata(record: Mapping[str, Any], provenance: Mapping[str, Any]) -> dict[str, Any]:
    sources = record.get("venue_sources") or []
    if not sources and provenance.get("source_uri"):
        sources = [{"source": provenance.get("source"), "uri": provenance["source_uri"]}]
    return {
        "venue_name": record.get("venue_name"),
        "venue_series": normalize_venue_series(record.get("venue_name")),
        "venue_year": record.get("venue_year"),
        "venue_track": record.get("venue_track"),
        "venue_sources": sources,
        "verified_at": record.get("verified_at") or provenance.get("verified_at") or provenance.get("accessed_at"),
    }


def _claim_hint(note: Any, *, journal_ref: bool = False) -> str | None:
    if not isinstance(note, str):
        return None
    for clause in _CLAIM_CLAUSE_BREAK.split(note):
        text = " ".join(clause.split()).strip(" \"“”'")
        prefix = _PUBLICATION_PREFIX.match(text)
        venue_text = text[prefix.end():] if prefix else text
        if not prefix and _NON_ACCEPTANCE.search(venue_text):
            continue
        match = _VENUE_SERIES.search(venue_text)
        if match:
            year = _YEAR.search(venue_text, 0, match.end() + 20)
            looks_like_venue = _VENUE_PREFIX.fullmatch(venue_text[:match.start()])
            if prefix or (looks_like_venue and (year or journal_ref)):
                label = _series_label(match)
                return f"{label} {year.group()}" if year else label
        if prefix or (journal_ref and _PUBLICATION_WORD.search(venue_text)):
            name = re.split(r",|\s+\bhttps?://", venue_text, maxsplit=1)[0].rstrip(" .,")
            if _publication_name(name) and (journal_ref or _PUBLICATION_WORD.search(name) or _YEAR.search(name)):
                return name
    return None


def _source_records(paper: Mapping[str, Any]) -> list[Any]:
    records = paper.get("source_records")
    if isinstance(records, (str, Mapping)):
        return [records]
    return list(records) if isinstance(records, (list, tuple)) else []


def _find_claim(records: tuple[Mapping[str, Any], ...], source_records: list[Any]) -> tuple[str | None, str | None]:
    for record in records:
        for field in _CLAIM_FIELDS:
            hint = _claim_hint(record.get(field), journal_ref=field == "journal_ref_note")
            if hint:
                return hint, field
    for source_record in source_records:
        if isinstance(source_record, Mapping):
            for field in _RECORD_CLAIM_FIELDS:
                hint = _claim_hint(
                    source_record.get(field), journal_ref=field in ("journal_ref_note", "journal_ref", "journal-ref"),
                )
                if hint:
                    return hint, "source_records"
        else:
            hint = _claim_hint(source_record)
            if hint:
                return hint, "source_records"
    return None, None


def analyze_venue(
    paper: Mapping[str, Any], verification_result: Mapping[str, Any] | None = None,
) -> dict[str, Any]:
    """Report one of the four venue tiers with provenance from the input records."""
    source_records = _source_records(paper)
    records = (verification_result, paper) if verification_result is not None else (paper,)
    mapped_sources = [record for record in source_records if isinstance(record, Mapping)]
    all_records = (*records, *mapped_sources)

    for record in all_records:
        if not _has_verified_venue_fields(record):
            continue
        venue_sources = record.get("venue_sources")
        if isinstance(venue_sources, (list, tuple)) and any(
            _is_official_source(source, "uri") for source in venue_sources
        ):
            metadata = _venue_metadata(record, {})
        else:
            provenance = next(
                (
                    source for source in (record, *mapped_sources)
                    if _is_official_source(source, "source_uri") and _has_verified_venue_fields(source)
                    and source.get("venue_name") == record.get("venue_name")
                    and source.get("venue_track") == record.get("venue_track")
                ),
                None,
            )
            if provenance is None:
                continue
            metadata = _venue_metadata(record, provenance)
            metadata["venue_sources"] = [{"source": provenance["source"], "uri": provenance["source_uri"]}]
        return {
            "venue_tier": "official_verified",
            "venue_tier_label_zh": _VENUE_TIER_LABELS_ZH["official_verified"],
            "is_official_verified": True,
            **metadata,
        }

    for record in all_records:
        if _has_status(record, *_REVIEW_STATUSES):
            return {
                "venue_tier": "under_review_or_withdrawn",
                "venue_tier_label_zh": _VENUE_TIER_LABELS_ZH["under_review_or_withdrawn"],
                "is_official_verified": False,
                **_venue_metadata(record, record),
            }

    for record in all_records:
        if _has_status(record, _S2_STATUS):
            return {
                "venue_tier": "unverified_claim",
                "venue_tier_label_zh": _VENUE_TIER_LABELS_ZH["unverified_claim"],
                "is_official_verified": False,
                "claimed_venue_hint": _publication_name(record.get("venue_name")),
                "claim_source": "semanticscholar",
            }

    hint, source = _find_claim(records, source_records)
    if hint:
        return {
            "venue_tier": "unverified_claim",
            "venue_tier_label_zh": _VENUE_TIER_LABELS_ZH["unverified_claim"],
            "is_official_verified": False,
            "claimed_venue_hint": hint,
            "claim_source": source,
        }
    return {
        "venue_tier": "preprint",
        "venue_tier_label_zh": _VENUE_TIER_LABELS_ZH["preprint"],
        "is_official_verified": False,
    }
