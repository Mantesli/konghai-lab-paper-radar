"""Deterministic method and carrier tags with evidence from titles and abstracts."""

import json
import re
from collections.abc import Mapping
from pathlib import Path


_DEFAULT_TAXONOMY = Path(__file__).resolve().parents[2] / "config" / "taxonomy.json"
_CHANNEL_LABELS = {
    "primary": "重点机构通道",
    "expanded": "扩展机构通道",
    "breakthrough": "开放发现通道",
}
_NON_SCORING_NOTE = "机构仅代表发现通道优先级，绝不代表学术质量加分"


def load_taxonomy(path: str | Path | None = None) -> dict:
    """Read the project taxonomy, independent of the current working directory."""
    taxonomy_path = Path(path) if path is not None else _DEFAULT_TAXONOMY
    with taxonomy_path.open(encoding="utf-8") as source:
        return json.load(source)


def classify_paper_tags(paper: Mapping, taxonomy_cfg: Mapping) -> dict:
    """Apply case-insensitive patterns and preserve the original matched text."""
    texts = [
        text for text in (paper.get("title"), paper.get("abstract"))
        if isinstance(text, str) and text
    ]
    return {
        "method_tags": _match_tags(taxonomy_cfg["method_tags"], texts),
        "carrier_tags": _match_tags(taxonomy_cfg["carrier_tags"], texts),
        "institution_channel": _institution_channel(paper),
    }


def _match_tags(tags: list[dict], texts: list[str]) -> list[dict]:
    results = []
    for tag in tags:
        # Each pattern is a regex fragment. Plain words and phrases work as-is.
        alternatives = "|".join(tag["patterns"])
        pattern = re.compile(rf"(?<!\w)(?:{alternatives})(?!\w)", re.IGNORECASE)
        matched_terms = {}
        for text in texts:
            for match in pattern.finditer(text):
                term = match.group()
                if term:
                    matched_terms.setdefault(term.casefold(), term)
        if matched_terms:
            results.append(
                {
                    "id": tag["id"],
                    "label_zh": tag["label_zh"],
                    "matched_terms": list(matched_terms.values()),
                }
            )
    return results


def _institution_channel(paper: Mapping) -> dict:
    # Scout supplies source_channel and matched_institutions at the top level.
    supplied_channel = paper.get("institution_channel")
    metadata = supplied_channel if isinstance(supplied_channel, Mapping) else {}
    channel = metadata.get("channel", supplied_channel)
    if not isinstance(channel, str) or channel not in _CHANNEL_LABELS:
        channel = paper.get("source_channel")
    if not isinstance(channel, str) or channel not in _CHANNEL_LABELS:
        channel = "breakthrough"

    institutions = metadata.get("matched_institutions", paper.get("matched_institutions"))
    if isinstance(institutions, str):
        institutions = [institutions]
    elif not isinstance(institutions, (list, tuple)):
        institutions = []

    return {
        "channel": channel,
        "label_zh": metadata.get("label_zh") or _CHANNEL_LABELS[channel],
        "matched_institutions": [name for name in institutions if isinstance(name, str)],
        "non_scoring_note": _NON_SCORING_NOTE,
    }
