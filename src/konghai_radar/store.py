"""SQLite persistence for radar snapshots and venue verification results."""

from collections.abc import Mapping
from datetime import UTC, date, datetime, timedelta
import json
import os
from pathlib import Path
import re
import sqlite3
from urllib.parse import unquote
from uuid import uuid4

from . import scout_bridge


_CREDENTIAL_KEYS = {
    "apikey", "xapikey", "authorization", "proxyauthorization", "token",
    "accesstoken", "refreshtoken", "idtoken", "authtoken", "xauthtoken",
    "bearertoken", "password", "passwd", "secret", "clientsecret", "privatekey",
    "awsaccesskeyid", "awssecretaccesskey", "awssessiontoken",
    "githubtoken", "ghtoken",
}
_BEARER_CREDENTIAL = re.compile(r"\bbearer\s+[a-z0-9._~+/=-]+", re.IGNORECASE)
_GITHUB_CREDENTIAL = re.compile(r"\b(?:gh[pousr]_[a-z0-9]{30,}|github_pat_[a-z0-9_]{30,})\b", re.IGNORECASE)
_QUERY_KEY = re.compile(r"[?&]([^?&#=\s]+)\s*=")
_CREDENTIAL_ERROR = "Credentials must be removed before saving radar data"


def _is_credential_key(key: str) -> bool:
    return re.sub(r"[-_\s]+", "", key.casefold()) in _CREDENTIAL_KEYS


def check_no_credentials(obj: object) -> None:
    """Reject credential keys and credential-bearing strings recursively."""
    if isinstance(obj, Mapping):
        for key, value in obj.items():
            if isinstance(key, str) and _is_credential_key(key):
                raise ValueError(_CREDENTIAL_ERROR)
            check_no_credentials(key)
            check_no_credentials(value)
    elif isinstance(obj, (list, tuple)):
        for value in obj:
            check_no_credentials(value)
    elif isinstance(obj, str):
        value = unquote(obj)
        if _BEARER_CREDENTIAL.search(value) or _GITHUB_CREDENTIAL.search(value) or any(
            _is_credential_key(key) for key in _QUERY_KEY.findall(value)
        ):
            raise ValueError(_CREDENTIAL_ERROR)


def _encode_payload(payload: object) -> str:
    check_no_credentials(payload)
    return json.dumps(payload, ensure_ascii=False, allow_nan=False)


def _cache_times(ttl_seconds):
    fetched_at = datetime.now(UTC)
    return fetched_at.isoformat(), (fetched_at + timedelta(seconds=ttl_seconds)).isoformat()


def _date_from_value(value: str | date) -> date:
    if isinstance(value, str):
        return date.fromisoformat(value)
    return value.date() if hasattr(value, "date") else value


class RadarStore:
    def __init__(self, data_dir: Path | None = None, *, read_only: bool = False):
        override = os.environ.get("PAPER_SCOUT_SKILL_DIR")
        try:
            skill_dir = scout_bridge.resolve_skill_dir()
        except FileNotFoundError:
            skill_dir = scout_bridge._DEFAULT_SKILL_DIR
        self.data_dir = scout_bridge._data_directory(data_dir, skill_dir)
        self.path = scout_bridge._data_directory(self.data_dir / "radar.sqlite3", skill_dir)
        if override:
            override_dir = Path(override).expanduser().resolve()
            if any(path.is_relative_to(override_dir) for path in (self.data_dir, self.path)):
                raise ValueError("Radar data must be outside the Skill installation directories")

        if read_only:
            self._connection = sqlite3.connect(f"{self.path.as_uri()}?mode=ro", uri=True)
            return
        self.data_dir.mkdir(parents=True, exist_ok=True)
        self._connection = sqlite3.connect(self.path)
        try:
            self._connection.executescript("""
                BEGIN;
                CREATE TABLE IF NOT EXISTS venue_cache (
                    work_id TEXT PRIMARY KEY,
                    verified_at TEXT NOT NULL,
                    expires_at TEXT NOT NULL,
                    payload TEXT NOT NULL
                );
                CREATE TABLE IF NOT EXISTS snapshots (
                    snapshot_id TEXT PRIMARY KEY,
                    created_at TEXT NOT NULL,
                    window_start TEXT,
                    window_end TEXT,
                    payload TEXT NOT NULL
                );
                CREATE TABLE IF NOT EXISTS http_cache (
                    cache_key TEXT PRIMARY KEY,
                    fetched_at TEXT NOT NULL,
                    expires_at TEXT NOT NULL,
                    body TEXT NOT NULL
                );
                CREATE TABLE IF NOT EXISTS repo_stats (
                    repo_full_name TEXT PRIMARY KEY,
                    fetched_at TEXT NOT NULL,
                    expires_at TEXT NOT NULL,
                    payload TEXT NOT NULL
                );
                CREATE TABLE IF NOT EXISTS repo_star_history (
                    repo_full_name TEXT NOT NULL,
                    recorded_date TEXT NOT NULL,
                    github_stars INTEGER NOT NULL,
                    PRIMARY KEY (repo_full_name, recorded_date)
                );
                COMMIT;
            """)
        except sqlite3.Error:
            self.close()
            raise

    def get_venue_cache(self, work_id: str, ttl_seconds: int = 604800) -> dict | None:
        """Read a cache entry within both the saved and requested lifetimes."""
        row = self._connection.execute(
            "SELECT verified_at, expires_at, payload FROM venue_cache WHERE work_id = ?",
            (work_id,),
        ).fetchone()
        if row is None:
            return None
        verified_at, expires_at, payload = row
        now = datetime.now(UTC)
        if now >= datetime.fromisoformat(expires_at):
            return None
        if now - datetime.fromisoformat(verified_at) >= timedelta(seconds=ttl_seconds):
            return None
        return json.loads(payload)

    def save_venue_cache(self, work_id: str, result: dict, ttl_seconds: int = 604800) -> None:
        """Store the latest result and start its cache lifetime at the write."""
        check_no_credentials(work_id)
        payload = _encode_payload(result)
        verified_at = datetime.now(UTC)
        expires_at = verified_at + timedelta(seconds=ttl_seconds)
        with self._connection:
            self._connection.execute(
                """INSERT INTO venue_cache (work_id, verified_at, expires_at, payload)
                   VALUES (?, ?, ?, ?)
                   ON CONFLICT (work_id) DO UPDATE SET
                       verified_at = excluded.verified_at,
                       expires_at = excluded.expires_at,
                       payload = excluded.payload""",
                (work_id, verified_at.isoformat(), expires_at.isoformat(), payload),
            )

    def get_http_cache(self, cache_key: str) -> str | None:
        row = self._connection.execute(
            "SELECT body, expires_at FROM http_cache WHERE cache_key = ?", (cache_key,),
        ).fetchone()
        if row and datetime.now(UTC) < datetime.fromisoformat(row[1]):
            return row[0]
        return None

    def save_http_cache(self, cache_key: str, body: str, ttl_seconds: int = 43200) -> None:
        check_no_credentials(cache_key)
        check_no_credentials(body)
        try:
            decoded = json.loads(body)
        except json.JSONDecodeError:
            decoded = None
        check_no_credentials(decoded)
        fetched_at, expires_at = _cache_times(ttl_seconds)
        with self._connection:
            self._connection.execute(
                """INSERT INTO http_cache (cache_key, fetched_at, expires_at, body)
                   VALUES (?, ?, ?, ?)
                   ON CONFLICT (cache_key) DO UPDATE SET
                       fetched_at = excluded.fetched_at, expires_at = excluded.expires_at, body = excluded.body""",
                (cache_key, fetched_at, expires_at, body),
            )

    def get_repo_stats(self, repo_full_name: str) -> dict | None:
        row = self._connection.execute(
            "SELECT payload, expires_at FROM repo_stats WHERE repo_full_name = ?", (repo_full_name.lower(),),
        ).fetchone()
        if row and datetime.now(UTC) < datetime.fromisoformat(row[1]):
            return json.loads(row[0])
        return None

    def save_repo_stats(self, repo_full_name: str, payload: dict, ttl_seconds: int = 43200) -> None:
        check_no_credentials(repo_full_name)
        encoded = _encode_payload(payload)
        fetched_at, expires_at = _cache_times(ttl_seconds)
        with self._connection:
            self._connection.execute(
                """INSERT INTO repo_stats (repo_full_name, fetched_at, expires_at, payload)
                   VALUES (?, ?, ?, ?)
                   ON CONFLICT (repo_full_name) DO UPDATE SET
                       fetched_at = excluded.fetched_at, expires_at = excluded.expires_at, payload = excluded.payload""",
                (repo_full_name.lower(), fetched_at, expires_at, encoded),
            )

    def record_repo_stars(self, repo_full_name: str, recorded_date: str | date, github_stars: int) -> None:
        """Save the latest observed star count for a repository on a given date."""
        check_no_credentials((repo_full_name, recorded_date, github_stars))
        if type(github_stars) is not int or github_stars < 0:
            raise ValueError("GitHub star count must be a non-negative integer")
        with self._connection:
            self._connection.execute(
                """INSERT INTO repo_star_history (repo_full_name, recorded_date, github_stars)
                   VALUES (?, ?, ?)
                   ON CONFLICT (repo_full_name, recorded_date) DO UPDATE SET github_stars = excluded.github_stars""",
                (repo_full_name.lower(), _date_from_value(recorded_date).isoformat(), github_stars),
            )

    def get_repo_star_gain_7d(self, repo_full_name: str, current_stars: int, as_of_date: str | date) -> int | None:
        """Compare with the snapshot nearest seven days ago, breaking ties towards the earlier date."""
        today = _date_from_value(as_of_date)
        target_date = today - timedelta(days=7)
        row = self._connection.execute(
            """SELECT github_stars FROM repo_star_history
               WHERE repo_full_name = ? AND recorded_date < ?
               ORDER BY ABS(julianday(recorded_date) - julianday(?)), recorded_date
               LIMIT 1""",
            (repo_full_name.lower(), today.isoformat(), target_date.isoformat()),
        ).fetchone()
        return current_stars - row[0] if row else None

    def save_snapshot(self, index_payload: dict) -> str:
        """Append an index snapshot and return its identifier."""
        payload = _encode_payload(index_payload)
        snapshot_id = uuid4().hex
        created_at = datetime.now(UTC).isoformat(timespec="microseconds")
        window = index_payload.get("window") or {}
        with self._connection:
            self._connection.execute(
                """INSERT INTO snapshots (snapshot_id, created_at, window_start, window_end, payload)
                   VALUES (?, ?, ?, ?, ?)""",
                (snapshot_id, created_at, window.get("start"), window.get("end"), payload),
            )
        return snapshot_id

    def load_latest_snapshot(self) -> dict | None:
        row = self._connection.execute(
            "SELECT payload FROM snapshots ORDER BY created_at DESC, rowid DESC LIMIT 1"
        ).fetchone()
        return json.loads(row[0]) if row else None

    def load_latest_healthy_snapshot(self) -> dict | None:
        """Return the newest snapshot containing verified papers, falling back to the latest snapshot."""
        rows = self._connection.execute(
            "SELECT payload FROM snapshots ORDER BY created_at DESC, rowid DESC LIMIT 20"
        ).fetchall()
        fallback = None
        for (raw,) in rows:
            payload = json.loads(raw)
            if fallback is None:
                fallback = payload
            if payload.get("verified_papers"):
                return payload
        return fallback

    def close(self) -> None:
        self._connection.close()

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        self.close()
