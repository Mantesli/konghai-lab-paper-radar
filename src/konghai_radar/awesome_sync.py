"""Discover papers from public Awesome READMEs and resolve their arXiv metadata."""

from collections.abc import Mapping
from datetime import date
from html import unescape
import json
import logging
import os
from pathlib import Path
import re
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import Request, urlopen

from . import scout_bridge
from .code_analysis import _URL, analyze_open_source
from .store import check_no_credentials


_LOG = logging.getLogger(__name__)
_SOURCES_PATH = Path(__file__).resolve().parents[2] / "config" / "awesome_sources.json"
_DEFAULT_BRANCHES = ("main", "master")
_ARXIV_ID = r"(?:\d{4}\.\d{4,5}|[a-z][a-z.-]+/\d{7})"
_ARXIV_ENTRY = re.compile(
    r"(?<![\w./-])(?:(?:https?://)?(?:www\.|export\.)?arxiv\.org/(?:abs|pdf|html)/|"
    r"(?:https?://(?:dx\.)?doi\.org/)?10\.48550/arxiv\.|arxiv\s*:\s*)"
    rf"({_ARXIV_ID})(?:v\d+)?(?![\w/-])",
    re.IGNORECASE,
)
_ARXIV_RAW = re.compile(rf"({_ARXIV_ID})(?:v\d+)?", re.IGNORECASE)
_REPO = re.compile(r"[A-Za-z0-9_-][A-Za-z0-9_.-]*/[A-Za-z0-9_-][A-Za-z0-9_.-]*")
_LIST = re.compile(r"^(\s*)[-*]\s+(.+)")
_HEADING = re.compile(r"^\s*#{1,6}\s+(.+?)\s*#*\s*$")
_MARKDOWN_LINK = re.compile(r"!?\[([^\[\]]*)\]\([^)]*\)")
_LABEL = re.compile(r"(?:arxiv|pdf|paper|link|code|repo(?:sitory)?|github|gitlab|gitee|"
                    r"project(?:\s+(?:page|site|website))?|homepage|website|demo|abs|html)", re.I)
_TABLE_DIVIDER = re.compile(r":?-{3,}:?")
_PROJECT_COLUMN = re.compile(r"\b(?:project|homepage|website|demo)\b", re.I)
_TRACK_LABELS = {
    "robot_ai": "无人机 / 人形 / 机器狗 + AI/RL 融合",
    "world_models": "世界模型与 JEPA",
    "post_training_rsi": "大模型后训练 / RLVR / RSI",
    "multi_agent": "多 Agent 协同",
}
_METADATA_STRINGS = (
    "title", "abstract", "source_uri", "open_access_pdf", "doi", "updated_date",
    "author_claimed_note", "journal_ref_note",
)
_METADATA_LISTS = ("authors", "arxiv_categories", "affiliations", "raw_affiliation_strings")


def load_awesome_sources(path=None) -> dict:
    """Read the configured repository inventory."""
    source = _SOURCES_PATH if path is None else Path(path)
    with source.open(encoding="utf-8-sig") as handle:
        return json.load(handle)


def _readme_entries(markdown_text):
    section = None
    fence = None
    markdown_text = re.sub(r"<!--.*?-->", lambda match: " " + "\n" * match[0].count("\n"),
                           markdown_text, flags=re.DOTALL)
    pending = None
    header = ()
    project_indices = ()
    for line in markdown_text.splitlines():
        trimmed = line.strip()
        is_fence = trimmed.startswith(("```", "~~~"))
        if fence is not None:
            if trimmed.startswith(fence):
                fence = None
            continue
        heading = _HEADING.match(line)
        bullet = _LIST.match(line)
        if pending is not None:
            start_indent, entry = pending
            if (
                trimmed and not (is_fence or heading or bullet or trimmed.startswith("|"))
                and len(line) - len(line.lstrip()) >= start_indent + 2
            ):
                pending = start_indent, f"{entry}\n{trimmed}"
                continue
            yield section, (entry,), ()
            pending = None
        if is_fence:
            fence = trimmed[:3]
        elif heading:
            section = heading[1].strip()
        elif bullet:
            pending = len(bullet[1]), bullet[2]
        elif "|" in trimmed:
            cells = tuple(cell.strip() for cell in re.split(r"(?<!\\)\|", trimmed.strip("|")))
            if cells and all(_TABLE_DIVIDER.fullmatch(cell) for cell in cells):
                project_indices = tuple(index for index, cell in enumerate(header) if _PROJECT_COLUMN.search(cell))
                continue
            yield section, cells, tuple(cells[index] for index in project_indices if index < len(cells))
            header = cells
            continue
        header = ()
        project_indices = ()
    if pending is not None:
        yield section, (pending[1],), ()


_JUNK_TITLE = re.compile(
    r"^(?:arxiv[\s:.\-/]*\d{2,4}(?:[.\-/]\d{1,5})?|[\d./\-]+|v\d+|"
    r"(?:paper|pdf|code|project|repo|demo|link|blog|video|slides|dataset|weights|model)(?:\s*/\s*(?:paper|pdf|code|project|repo|demo))*)$",
    re.IGNORECASE,
)


def _clean_title_candidate(raw: str) -> str | None:
    text = raw
    # Strip markdown badges and inline links iteratively.
    for _ in range(3):
        next_text = _MARKDOWN_LINK.sub(r" \1 ", text)
        if next_text == text:
            break
        text = next_text
    text = _URL.sub("", _ARXIV_ENTRY.sub("", text))
    text = re.sub(r"\s+", " ", text).strip(" \t*_:|<>[]()-\"'")
    if not text or "[[" in text or "](" in text or "]]" in text:
        return None
    if len(text) < 4 or not any(char.isalpha() for char in text):
        return None
    if _LABEL.fullmatch(text) or _JUNK_TITLE.fullmatch(text):
        return None
    return text


def _title_hint(cells):
    for cell in cells:
        if not cell:
            continue
        text = cell.splitlines()[0]
        links = list(_MARKDOWN_LINK.finditer(text))
        prefix = text[:links[0].start()] if links else text
        candidates = [prefix, *(match[1] for match in links), text]
        for raw in candidates:
            cleaned = _clean_title_candidate(raw)
            if cleaned:
                return cleaned
    return None


def _extend_unique(values, additions):
    seen = {value.casefold() if value.startswith("https://github.com/") else value for value in values}
    for value in additions:
        key = value.casefold() if value.startswith("https://github.com/") else value
        if key not in seen:
            seen.add(key)
            values.append(value)


def parse_awesome_readme(markdown_text: str, repo_cfg: dict) -> list[dict]:
    """Extract arXiv IDs and resources from Markdown bullets and table rows."""
    entries = {}
    own_repo = f"https://github.com/{repo_cfg.get('repo', '')}".casefold()
    for section, cells, project_cells in _readme_entries(unescape(markdown_text)):
        text = "\n".join(cells)
        arxiv_ids = dict.fromkeys(match[1].casefold() for match in _ARXIV_ENTRY.finditer(text))
        if not arxiv_ids:
            continue
        links = analyze_open_source({"source_records": {"readme": text, "project pages": project_cells}})
        code = [url for url in links["code_repos"] if url.casefold() != own_repo]
        for arxiv_id in arxiv_ids:
            entry = entries.setdefault(arxiv_id, {
                "arxiv_id": arxiv_id,
                "code_repos": [],
                "project_pages": [],
                "title_hint": None,
                "section": section,
            })
            if not entry["title_hint"]:
                entry["title_hint"] = _title_hint(cells)
            _extend_unique(entry["code_repos"], code)
            _extend_unique(entry["project_pages"], links["project_pages"])
    return list(entries.values())


def fetch_awesome_readme(repo: str, branches=_DEFAULT_BRANCHES, store=None,
                         no_network=False, ttl_seconds=43200) -> str | None:
    """Return a cached README or try each public raw branch in order."""
    if not _REPO.fullmatch(repo):
        _LOG.warning("Awesome README repository name is invalid")
        return None
    branches = tuple(branches)
    cache_key = "awesome_readme:" + repo.casefold() + ":" + ",".join(branches)
    if store is not None:
        cached = store.get_http_cache(cache_key)
        if cached is not None:
            return cached
    if no_network:
        return None
    for branch in branches:
        url = f"https://raw.githubusercontent.com/{repo}/{quote(branch, safe='')}/README.md"
        request = Request(url, headers={"User-Agent": "konghai-lab-paper-radar/0.2"})
        try:
            with urlopen(request, timeout=10) as response:
                text = response.read().decode("utf-8-sig")
        except HTTPError as error:
            _LOG.warning("Awesome README for %s returned HTTP %d", repo, error.code)
            if error.code in (403, 429):
                return None
            continue
        except (OSError, UnicodeError) as error:
            _LOG.warning("Awesome README for %s failed (%s)", repo, type(error).__name__)
            continue
        if store is not None:
            try:
                store.save_http_cache(cache_key, text, ttl_seconds=ttl_seconds)
            except ValueError:
                _LOG.warning("Awesome README for %s failed cache credential validation", repo)
        return text

    # Fallback: GitHub REST API /readme endpoint (more reliable than raw.githubusercontent.com).
    api_headers = {
        "Accept": "application/vnd.github.raw+json",
        "User-Agent": "konghai-lab-paper-radar/0.2",
    }
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if token:
        api_headers["Authorization"] = f"Bearer {token}"
    api_req = Request(f"https://api.github.com/repos/{repo}/readme", headers=api_headers)
    try:
        with urlopen(api_req, timeout=12) as response:
            text = response.read().decode("utf-8-sig")
        if store is not None:
            try:
                store.save_http_cache(cache_key, text, ttl_seconds=ttl_seconds)
            except ValueError:
                _LOG.warning("Awesome README for %s failed cache credential validation", repo)
        return text
    except (HTTPError, OSError, UnicodeError) as error:
        _LOG.warning("Awesome README GitHub API fallback for %s failed (%s)", repo, type(error).__name__)
    return None


def _default_arxiv_lookup(data_dir, no_network):
    skill_dir = scout_bridge.resolve_skill_dir()
    data_dir = scout_bridge._data_directory(data_dir, skill_dir)
    sources = scout_bridge._import_skill_module(skill_dir, "paper_scout.sources")
    runtime = scout_bridge._load_config(skill_dir)["runtime"]
    return sources.ArxivSource(sources.HttpClient(data_dir, runtime, no_network=no_network)).batch_lookup_by_ids


def _lookup_arxiv(ids, lookup_fn, data_dir, no_network, warnings):
    if not ids:
        return {}
    try:
        lookup_fn = lookup_fn or _default_arxiv_lookup(data_dir, no_network)
    except (ImportError, OSError, ValueError):
        warnings.append("Awesome 同步无法初始化 arXiv 核验接口。")
        return {}
    metadata = {}
    for index in range(0, len(ids), 50):
        batch = ids[index:index + 50]
        try:
            records = lookup_fn(batch)
        except Exception as error:
            warnings.append(f"Awesome 同步 arXiv 批次 {index // 50 + 1} 查询失败（{type(error).__name__}）。")
            continue
        if isinstance(records, Mapping):
            records = records.values()
        for record in records or ():
            if not isinstance(record, Mapping):
                continue
            match = _ARXIV_RAW.fullmatch(str(record.get("arxiv_id") or ""))
            if match and (arxiv_id := match[1].casefold()) in batch:
                metadata[arxiv_id] = record
    return metadata


def _paper_from_arxiv(candidate, record):
    metadata = {key: record[key] for key in _METADATA_STRINGS if isinstance(record.get(key), str)}
    for key in _METADATA_LISTS:
        values = record.get(key)
        if isinstance(values, (list, tuple)):
            metadata[key] = [value for value in values if isinstance(value, str)]
    date_text = record.get("first_public_date")
    first_public_date = None
    if isinstance(date_text, str) and record.get("date_verified") is not False:
        try:
            first_public_date = date.fromisoformat(date_text).isoformat()
        except ValueError:
            first_public_date = None
    arxiv_id = candidate["arxiv_id"]
    return {
        **metadata,
        **candidate,
        "work_id": f"arxiv:{arxiv_id}",
        "title": metadata.get("title") or candidate["title_hint"] or f"arXiv:{arxiv_id}",
        "source": "arxiv",
        "source_uri": metadata.get("source_uri") or f"https://arxiv.org/abs/{arxiv_id}",
        "first_public_date": first_public_date,
        "date_verified": first_public_date is not None,
        "date_status": "verified" if first_public_date else "date_unverified",
        "matched_track_labels": [_TRACK_LABELS.get(track, track) for track in candidate["matched_tracks"]],
        "discovery_origin": "awesome_sync",
    }


def sync_awesome_repositories(
    sources_cfg, *, store=None, data_dir=None, no_network=False, limit_per_repo=12,
    fetch_fn=None, arxiv_batch_lookup_fn=None,
) -> dict:
    """Sync enabled repositories with injectable README and arXiv fetchers."""
    fetch_fn = fetch_awesome_readme if fetch_fn is None else fetch_fn
    repositories = sources_cfg["repositories"] if isinstance(sources_cfg, Mapping) else sources_cfg
    candidates = {}
    repo_summaries = []
    selected_by_repo = {}
    warnings = []
    for config in repositories:
        if not config.get("enabled", True):
            continue
        repo = config["repo"]
        track = config["track_id"]
        summary = {
            "repo": repo,
            "url": f"https://github.com/{repo}",
            "track_id": track,
            "label_zh": config.get("label_zh", repo),
            "description_zh": config.get("description_zh", ""),
            "status": "ok",
            "parsed_count": 0,
            "synced_count": 0,
            "error": None,
        }
        check_no_credentials(summary)
        repo_summaries.append(summary)
        error = None
        if _REPO.fullmatch(repo):
            try:
                readme = fetch_fn(repo, branches=config.get("default_branches", _DEFAULT_BRANCHES),
                                  store=store, no_network=no_network)
            except Exception as exc:
                error = f"README 读取失败（{type(exc).__name__}）"
                readme = None
        else:
            error = "仓库名称无效"
            readme = None
        if not isinstance(readme, str):
            error = error or ("离线模式下无可用 README 缓存" if no_network else "README 不可用")
            summary.update(status="unavailable", error=error)
            warnings.append(f"{repo}：{error}。")
            continue
        entries = parse_awesome_readme(readme, config)
        summary["parsed_count"] = len(entries)
        # Curators typically place new entries first. Prefer entries with code,
        # retaining README order within each group before limiting arXiv requests.
        entries.sort(key=lambda entry: not entry["code_repos"])
        selected = entries[:max(0, limit_per_repo)]
        selected_by_repo[repo] = [entry["arxiv_id"] for entry in selected]
        for entry in selected:
            arxiv_id = entry["arxiv_id"]
            candidate = candidates.setdefault(arxiv_id, {
                "arxiv_id": arxiv_id,
                "title_hint": entry["title_hint"],
                "matched_tracks": [],
                "awesome_sources": [],
                "extra_code_repos": [],
                "extra_project_pages": [],
            })
            _extend_unique(candidate["matched_tracks"], (track,))
            _extend_unique(candidate["awesome_sources"], (repo,))
            _extend_unique(candidate["extra_code_repos"], entry["code_repos"])
            _extend_unique(candidate["extra_project_pages"], entry["project_pages"])

    metadata = _lookup_arxiv(list(candidates), arxiv_batch_lookup_fn, data_dir or getattr(store, "data_dir", None),
                             no_network, warnings)
    papers = []
    verified = set()
    for arxiv_id, candidate in candidates.items():
        paper = _paper_from_arxiv(candidate, metadata.get(arxiv_id, {}))
        # The README title is a fallback for isolated candidates only.
        paper.pop("title_hint")
        try:
            check_no_credentials(paper)
        except ValueError:
            warnings.append(f"Awesome 论文 {arxiv_id} 未通过凭据检查。")
            continue
        papers.append(paper)
        if paper["date_verified"]:
            verified.add(arxiv_id)
    for summary in repo_summaries:
        selected = selected_by_repo.get(summary["repo"], ())
        summary["synced_count"] = sum(arxiv_id in verified for arxiv_id in selected)
        if summary["synced_count"] < len(selected):
            missing = len(selected) - summary["synced_count"]
            error = f"{missing} 篇论文缺少可用的 arXiv 首次公开日核验结果"
            summary.update(status="partial", error=error)
            warnings.append(f"{summary['repo']}：{error}。")
    return {"papers": papers, "repo_summaries": repo_summaries, "warnings": warnings}
