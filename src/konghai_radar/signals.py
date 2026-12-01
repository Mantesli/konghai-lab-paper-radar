"""Fetch public ecosystem metrics and aggregate verified papers into ISO weeks."""

from collections import Counter, defaultdict
from collections.abc import Mapping
from datetime import UTC, date, datetime, timedelta
import json
import os
import re
from urllib.error import HTTPError
from urllib.parse import unquote, urlsplit
from urllib.request import Request, urlopen

from .code_analysis import _resource_url
from .store import check_no_credentials


_HF_URL = "https://huggingface.co/api/daily_papers?limit=100"
_GITHUB_API = "https://api.github.com/repos"
_GITHUB_WEB = "https://github.com"
_USER_AGENT = "konghai-lab-paper-radar/0.2"
_ARXIV_ID = re.compile(
    r"(?:arxiv:)?(\d{4}\.\d{4,5}|[a-z][a-z0-9.-]*/\d{7})(?:v\d+)?",
    re.IGNORECASE,
)
_REPO_FIELDS = (
    "repo", "url", "github_stars", "stars_7d_gain", "forks", "language",
    "license", "pushed_at", "description", "archived", "is_baseline",
)


def _day(value) -> date | None:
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


def _arxiv_id(value) -> str | None:
    match = _ARXIV_ID.fullmatch(value.strip()) if isinstance(value, str) else None
    return match[1].lower() if match else None


def _get_json(url: str, *, headers=None):
    headers = dict(headers or {})
    authorization = headers.pop("Authorization", None)
    request = Request(url, headers=headers)
    if authorization:
        # urllib does not forward unredirected headers when following redirects.
        request.add_unredirected_header("Authorization", authorization)
    with urlopen(request, timeout=8) as response:
        return json.load(response)


def _hf_entry(entry):
    if not isinstance(entry, Mapping):
        return None
    paper = entry.get("paper", entry)
    if not isinstance(paper, Mapping):
        return None
    arxiv_id = _arxiv_id(paper.get("id"))
    upvotes = paper.get("upvotes", entry.get("upvotes"))
    if not arxiv_id or type(upvotes) is not int or upvotes < 0:
        return None

    published_at = next(
        (
            row[key]
            for row in (entry, paper)
            for key in ("submittedOn", "published_at", "publishedAt")
            if isinstance(row.get(key), str) and _day(row[key]) is not None
        ),
        None,
    )
    return arxiv_id, upvotes, published_at


def fetch_hf_daily_papers(*, store=None, no_network=False, days=14, as_of=None, http_get_fn=None) -> dict[str, dict]:
    """Index recent HF Daily Papers by unversioned arXiv ID."""
    today = _day(as_of) or datetime.now(UTC).date()
    if days <= 0:
        return {}

    response = None
    if store is not None and (cached := store.get_http_cache(_HF_URL)) is not None:
        try:
            response = json.loads(cached)
        except ValueError:
            response = None
    fetched = not isinstance(response, list)
    if fetched:
        if no_network:
            return {}
        try:
            response = (http_get_fn or _get_json)(_HF_URL)
        except Exception:
            return {}
        if not isinstance(response, list):
            return {}

    entries = [parsed for entry in response if (parsed := _hf_entry(entry)) is not None]
    if fetched and store is not None:
        # Cache the public fields used by the radar, independently of the caller's time window.
        cache_body = json.dumps([
            {"id": arxiv_id, "upvotes": upvotes, "published_at": published_at}
            for arxiv_id, upvotes, published_at in entries
        ])
        store.save_http_cache(_HF_URL, cache_body, ttl_seconds=6 * 3600)

    papers = {}
    for arxiv_id, upvotes, published_at in entries:
        published_day = _day(published_at)
        if published_day and not 0 <= (today - published_day).days < days:
            continue
        if arxiv_id not in papers or upvotes > papers[arxiv_id]["hf_upvotes"]:
            papers[arxiv_id] = {
                "hf_upvotes": upvotes,
                "hf_url": f"https://huggingface.co/papers/{arxiv_id}",
                "published_at": published_at,
            }
    return papers


def _github_repo_name(url: str) -> str | None:
    if not isinstance(url, str) or not (url := url.strip()):
        return None
    try:
        parsed = urlsplit(url if "://" in url else f"https://{url}")
        host = (parsed.hostname or "").removeprefix("www.")
    except ValueError:
        return None
    if parsed.scheme not in ("https", "http") or host != "github.com" or parsed.username is not None:
        return None
    resource = _resource_url(host, unquote(parsed.path))
    if resource:
        return resource[1].removeprefix(f"{_GITHUB_WEB}/")
    return None


def extract_github_repo_slug(url: str) -> str | None:
    """Extract the case-insensitive repository key from a GitHub URL."""
    name = _github_repo_name(url)
    return name.lower() if name else None


def _slug_name(value) -> str | None:
    if not isinstance(value, str) or value.count("/") != 1:
        return None
    name = _github_repo_name(f"{_GITHUB_WEB}/{value}")
    return name if name == value.removesuffix(".git") else None


def _github_metrics(payload: Mapping, name: str) -> dict:
    display_name = _slug_name(payload.get("full_name")) or name
    license_info = payload.get("license")
    if isinstance(license_info, Mapping):
        license_name = license_info.get("spdx_id")
        if license_name in (None, "", "NOASSERTION"):
            license_name = license_info.get("name")
    else:
        license_name = None
    forks = payload.get("forks_count", payload.get("forks"))
    return {
        "repo": display_name,
        "url": f"{_GITHUB_WEB}/{display_name}",
        "github_stars": payload["stargazers_count"],
        "forks": forks if type(forks) is int else None,
        "language": _text(payload.get("language")),
        "license": _text(license_name),
        "pushed_at": _text(payload.get("pushed_at")),
        "description": _text(payload.get("description")),
        "archived": payload.get("archived") is True,
    }


def _text(value) -> str | None:
    return value if isinstance(value, str) else None


def fetch_github_repo_stats(
    repo_slugs: list[str], *, store=None, no_network=False, limit=None, as_of=None, http_get_fn=None,
) -> tuple[dict[str, dict], dict]:
    """Fetch repository counts under a request budget and stop on rate limits."""
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    limit = (45 if token else 18) if limit is None else max(0, limit)
    today = _day(as_of) or datetime.now(UTC).date()
    headers = {"Accept": "application/vnd.github+json", "User-Agent": _USER_AGENT}
    if token:
        headers["Authorization"] = f"Bearer {token}"

    repo_names = {}
    for slug in repo_slugs:
        if name := _slug_name(slug):
            repo_names.setdefault(name.lower(), name)

    metrics = {}
    summary = {"limit": limit, "requests": 0, "cache_hits": 0, "errors": 0, "rate_limited": False}
    for slug, name in repo_names.items():
        cached = store.get_repo_stats(slug) if store is not None else None
        cached_stars = cached.get("github_stars") if isinstance(cached, Mapping) else None
        cache_hit = type(cached_stars) is int and cached_stars >= 0
        if cache_hit:
            summary["cache_hits"] += 1
            repo = {field: cached.get(field) for field in _REPO_FIELDS}
            display_name = _slug_name(repo["repo"]) or name
            repo.update(repo=display_name, url=f"{_GITHUB_WEB}/{display_name}")
            observed_day = _day(cached.get("observed_date")) or today
        else:
            if no_network or summary["rate_limited"] or summary["requests"] >= limit:
                continue
            summary["requests"] += 1
            try:
                payload = (http_get_fn or _get_json)(f"{_GITHUB_API}/{slug}", headers=headers)
            except HTTPError as error:
                summary["rate_limited"] = error.code in (403, 429)
                summary["errors"] += 1
                continue
            except Exception:
                summary["errors"] += 1
                continue
            stars = payload.get("stargazers_count") if isinstance(payload, Mapping) else None
            if type(stars) is not int or stars < 0:
                summary["errors"] += 1
                continue
            repo = _github_metrics(payload, name)
            observed_day = today

        try:
            check_no_credentials(repo)
            if token and any(token in value for value in repo.values() if isinstance(value, str)):
                raise ValueError("Credential in GitHub repository response")
        except ValueError:
            summary["errors"] += 1
            continue

        if store is not None:
            if not cache_hit:
                store.record_repo_stars(slug, observed_day.isoformat(), repo["github_stars"])
                store.save_repo_stats(
                    slug, {**repo, "observed_date": observed_day.isoformat()}, ttl_seconds=12 * 3600,
                )
            gain = store.get_repo_star_gain_7d(slug, repo["github_stars"], observed_day.isoformat())
        else:
            gain = None
        repo.update(stars_7d_gain=gain, is_baseline=gain is None)
        metrics[slug] = repo
    return metrics, summary


def _count(value) -> int:
    return value if type(value) is int else 0


def _cross_track(paper: dict) -> bool:
    return len(paper.get("matched_tracks") or ()) >= 2 or _count(paper.get("cross_track_count")) >= 2


def _official(paper: dict) -> bool:
    return (paper.get("venue") or {}).get("is_official_verified") is True


def build_weekly_digests(verified_papers: list[dict]) -> list[dict]:
    """Roll up the verified catalog by ISO week, using already attached signals."""
    weeks = defaultdict(list)
    for paper in verified_papers:
        if day := _day(paper.get("first_public_date")):
            weeks[day - timedelta(days=day.weekday())].append(paper)

    def highlight_order(paper):
        return (
            _cross_track(paper),
            _count(paper.get("hf_upvotes")),
            _count((paper.get("open_source") or {}).get("max_github_stars")),
            _official(paper),
        )

    digests = []
    for week_start in sorted(weeks, reverse=True):
        papers = weeks[week_start]
        iso_week = week_start.isocalendar()
        total = len(papers)
        official = sum(_official(paper) for paper in papers)
        has_code = sum((paper.get("open_source") or {}).get("status") == "has_code" for paper in papers)
        cross_track = sum(_cross_track(paper) for paper in papers)
        by_track = Counter(track for paper in papers for track in set(paper.get("matched_tracks") or []))
        highlights = [
            paper["work_id"] for paper in sorted(papers, key=highlight_order, reverse=True)
            if paper.get("work_id")
        ]
        digests.append({
            "week_id": f"{iso_week.year:04d}-W{iso_week.week:02d}",
            "week_start": week_start.isoformat(),
            "week_end": (week_start + timedelta(days=6)).isoformat(),
            "total": total,
            "official_verified": official,
            "has_code": has_code,
            "cross_track": cross_track,
            "by_track": dict(sorted(by_track.items())),
            "summary_zh": f"本周收录 {total} 篇论文，{official} 篇获官方录用核验，{has_code} 篇有代码，{cross_track} 篇跨赛道。",
            "highlight_work_ids": list(dict.fromkeys(highlights))[:8],
        })
    return digests


def build_signals_and_weekly(
    verified_papers: list[dict], awesome_repos_summary: list[dict], *, hf_map: dict, repo_stats_map: dict, as_of=None,
) -> tuple[dict, list[dict]]:
    """Enrich catalog rows in place and build the three ecosystem lists and weekly digests."""
    today = _day(as_of) or datetime.now(UTC).date()
    hf_trending = []
    ranked_repos = {}

    def attach_repo(slug, *, paper=None):
        metrics = repo_stats_map.get(slug)
        if not metrics:
            return None
        repo = {field: metrics[field] for field in _REPO_FIELDS if field in metrics}
        repo["repo"] = repo.get("repo") or slug
        repo["url"] = repo.get("url") or f"{_GITHUB_WEB}/{repo['repo']}"
        repo.setdefault("stars_7d_gain", None)
        repo["is_baseline"] = repo["stars_7d_gain"] is None
        key = extract_github_repo_slug(repo["url"]) or slug
        ranked_repos.setdefault(key, {
            **repo,
            "paper_work_id": paper.get("work_id") if paper else None,
            "paper_title": paper.get("title") if paper else None,
        })
        return repo

    for paper in verified_papers:
        arxiv_id = _arxiv_id(paper.get("arxiv_id"))
        hf = hf_map.get(arxiv_id) or {}
        paper.update(hf_upvotes=hf.get("hf_upvotes"), hf_url=hf.get("hf_url"))
        if hf:
            hf_trending.append({
                **{key: paper.get(key) for key in ("work_id", "title", "first_public_date", "matched_tracks")},
                "arxiv_id": arxiv_id,
                "hf_upvotes": paper["hf_upvotes"],
                "hf_url": paper["hf_url"],
            })
        open_source = paper.setdefault("open_source", {})
        slugs = dict.fromkeys(extract_github_repo_slug(url) for url in open_source.get("code_repos") or ())
        repos = [repo for slug in slugs if slug and (repo := attach_repo(slug, paper=paper))]
        open_source.update(
            repo_metrics=repos,
            max_github_stars=max(
                (repo["github_stars"] for repo in repos if type(repo.get("github_stars")) is int), default=None,
            ),
            max_stars_7d_gain=max(
                (repo["stars_7d_gain"] for repo in repos if type(repo.get("stars_7d_gain")) is int), default=None,
            ),
        )

    for summary in awesome_repos_summary:
        for field in ("repo_metrics", "github_stars", "stars_7d_gain"):
            summary.pop(field, None)
        url = summary.get("url") or f"{_GITHUB_WEB}/{summary.get('repo', '')}"
        slug = extract_github_repo_slug(url)
        if slug and (repo := attach_repo(slug)):
            summary.update(
                repo_metrics=repo,
                github_stars=repo.get("github_stars"),
                stars_7d_gain=repo["stars_7d_gain"],
            )

    def rising_order(repo):
        gain = repo["stars_7d_gain"]
        pushed = _day(repo.get("pushed_at"))
        recent = pushed is not None and 0 <= (today - pushed).days <= 30
        return gain is not None, _count(gain), recent, _count(repo.get("github_stars"))

    return {
        "hf_trending": sorted(hf_trending, key=lambda paper: _count(paper["hf_upvotes"]), reverse=True)[:15],
        "rising_repos": [
            {**repo, "has_7d_delta": repo["stars_7d_gain"] is not None}
            for repo in sorted(ranked_repos.values(), key=rising_order, reverse=True)[:15]
        ],
        "top_repos": sorted(
            ranked_repos.values(), key=lambda repo: _count(repo.get("github_stars")), reverse=True,
        )[:15],
    }, build_weekly_digests(verified_papers)
