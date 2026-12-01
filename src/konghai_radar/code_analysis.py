"""Extract public resource links from paper metadata using only local text."""

import re
from collections.abc import Iterator, Mapping
from urllib.parse import parse_qsl, unquote, urlsplit, urlunsplit


_URL = re.compile(
    r"(?<![\w.@/])(?:https?://|(?=(?:www\.)?(?:github\.com|gitlab\.com|gitee\.com|"
    r"huggingface\.co|sites\.google\.com|[\w-]+\.github\.io)(?=[/\s?#.,;)>\]]|$)))"
    r"[^\s<>\"'`()\[\]{}，。；、！？”’]+",
    re.IGNORECASE,
)
_PROJECT_CONTEXT = re.compile(
    r"\b(?:projects?|web[-\s]?(?:page|site)|home[-\s]?page|demos?)\b", re.IGNORECASE
)
_SENTENCE_BOUNDARY = re.compile(r"(?<=[.!?])\s+|[。！？；\n]")
_RELEASE_NOTICE = re.compile(
    r"\b(?:code\s+will\s+be\s+released|coming\s+soon|will\s+be\s+made\s+available|"
    r"will\s+open[-\s]+source)\b",
    re.IGNORECASE,
)
_PAPER_DOMAINS = (
    "arxiv.org",
    "doi.org",
    "openreview.net",
    "openalex.org",
    "semanticscholar.org",
)
_SERVICE_PATHS = {
    "github.com": {
        "apps",
        "collections",
        "events",
        "explore",
        "features",
        "login",
        "marketplace",
        "new",
        "orgs",
        "search",
        "settings",
        "sponsors",
        "topics",
        "trending",
        "users",
    },
    "gitlab.com": {
        "-",
        "dashboard",
        "explore",
        "groups",
        "help",
        "public",
        "search",
        "users",
    },
    "gitee.com": {
        "api",
        "enterprises",
        "explore",
        "help",
        "organizations",
        "search",
        "users",
    },
    "huggingface.co": {
        "api",
        "blog",
        "collections",
        "docs",
        "join",
        "learn",
        "login",
        "models",
        "new",
        "organizations",
        "pricing",
        "settings",
        "tasks",
    },
}
_HF_TYPES = {"datasets": "dataset", "spaces": "space"}
_RESOURCE_NAME = re.compile(r"[\w.-]+", re.ASCII)
_CREDENTIAL_PARAM = re.compile(
    r"(?:^|[-_])(?:access[-_]?key|api[-_]?key|key|secret|password|token|credential|signature)(?:$|[-_])",
    re.IGNORECASE,
)
_STATUS_LABELS = {
    "has_code": "有代码仓库",
    "weights_or_dataset_only": "仅有模型、数据集或 Space",
    "project_page_only": "仅有项目主页",
    "announced_soon": "已预告开源",
    "not_found": "暂未发现开源链接",
}


def _source_texts(value: object, field: str = "") -> Iterator[tuple[str, str]]:
    if isinstance(value, str):
        yield value, field
    elif isinstance(value, Mapping):
        for key, child in value.items():
            yield from _source_texts(
                child, str(key).replace("_", " ").replace("-", " ")
            )
    elif isinstance(value, (list, tuple)):
        for child in value:
            yield from _source_texts(child, field)


def _resource_url(host: str, path: str) -> tuple[str, str] | None:
    """Canonicalize a known repository or Hugging Face resource to its landing page."""
    segments = path.strip("/").split("/")
    if segments[0].lower() in _SERVICE_PATHS[host]:
        return None
    kind = "code"
    if host == "huggingface.co":
        kind = _HF_TYPES.get(segments[0].lower(), "model")
        length = 3 if kind in _HF_TYPES.values() else min(len(segments), 2)
    elif host == "gitlab.com":
        # GitLab uses '/-/' to separate a possibly nested repository from a page inside it.
        length = segments.index("-") if "-" in segments else len(segments)
    else:
        length = 2
    parts = segments[:length]
    if len(parts) != length or any(
        part in {".", ".."} or not _RESOURCE_NAME.fullmatch(part) for part in parts
    ):
        return None
    if kind == "code":
        if length < 2:
            return None
        parts[-1] = parts[-1].removesuffix(".git")
        if not parts[-1]:
            return None
    return kind, f"https://{host}/{'/'.join(parts)}"


def analyze_open_source(paper: Mapping[str, object]) -> dict:
    """Classify repository, model, dataset, project page, and release-notice evidence."""
    code_repos: dict[str, str] = {}
    hf_resources: dict[str, dict[str, str]] = {}
    project_pages: dict[str, None] = {}
    announced = False

    for field in (
        "abstract",
        "author_claimed_note",
        "journal_ref_note",
        "source_records",
    ):
        for text, field_label in _source_texts(paper.get(field)):
            announced = announced or bool(_RELEASE_NOTICE.search(text))
            links = list(_URL.finditer(text))
            for index, link in enumerate(links):
                url = link.group().rstrip(".,);]:!?*，。；、")
                url_end = link.start() + len(url)
                if "://" not in url:
                    url = "https://" + url
                try:
                    parsed = urlsplit(url)
                    host = (parsed.hostname or "").rstrip(".")
                except ValueError:
                    continue
                if (
                    not host
                    or parsed.username is not None
                    or any(
                        host == domain or host.endswith("." + domain)
                        for domain in _PAPER_DOMAINS
                    )
                ):
                    continue
                path = unquote(parsed.path)
                if path.rstrip("/").lower().endswith(".pdf"):
                    continue
                service = host.removeprefix("www.")
                if service in _SERVICE_PATHS:
                    resource = _resource_url(service, path)
                    if resource is None:
                        continue
                    kind, url = resource
                    if kind == "code":
                        key = url.lower() if service == "github.com" else url
                        code_repos.setdefault(key, url)
                    else:
                        hf_resources.setdefault(url, {"url": url, "type": kind})
                    continue

                previous_end = links[index - 1].end() if index else 0
                next_start = (
                    links[index + 1].start() if index + 1 < len(links) else len(text)
                )
                before = _SENTENCE_BOUNDARY.split(
                    text[previous_end : link.start()][-80:]
                )[-1]
                after = _SENTENCE_BOUNDARY.split(text[url_end:next_start][:80])[0]
                context = " ".join((field_label, before, after))
                if (
                    service == "sites.google.com"
                    or host.endswith(".github.io")
                    or _PROJECT_CONTEXT.search(context)
                ):
                    parameters = parse_qsl(parsed.query) + parse_qsl(parsed.fragment)
                    if any(_CREDENTIAL_PARAM.search(key) for key, _ in parameters):
                        continue
                    url = urlunsplit(
                        (
                            parsed.scheme,
                            parsed.netloc.lower(),
                            parsed.path.rstrip("/"),
                            parsed.query,
                            parsed.fragment,
                        )
                    )
                    project_pages[url] = None

    if code_repos:
        status = "has_code"
    elif hf_resources:
        status = "weights_or_dataset_only"
    elif project_pages:
        status = "project_page_only"
    elif announced:
        status = "announced_soon"
    else:
        status = "not_found"

    return {
        "status": status,
        "status_label_zh": _STATUS_LABELS[status],
        "code_repos": list(code_repos.values()),
        "hf_resources": list(hf_resources.values()),
        "project_pages": list(project_pages),
        "reproducibility_disclaimer": "公开代码/链接不等于可独立复现（只读静态解析，未克隆或运行第三方仓库）",
    }
