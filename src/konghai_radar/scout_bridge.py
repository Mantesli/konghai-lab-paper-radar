"""Load Paper Scout in place and keep its runtime data in the radar workspace by default."""

from contextlib import closing
from importlib import import_module
import os
from pathlib import Path
import sys
from threading import RLock


_PROJECT_ROOT = Path(__file__).resolve().parents[2]
_DEFAULT_DATA_DIR = _PROJECT_ROOT / "data" / "runtime"
_DEFAULT_SKILL_DIR = Path("E:/work/SkillWork/ai-frontier-paper-scout")
_FALLBACK_SKILL_DIR = Path("E:/work/SkillWork/.agents/skills/ai-frontier-paper-scout")
_IMPORT_LOCK = RLock()


def resolve_skill_dir():
    """Find an installed Skill using the override, default, and fallback in that order."""
    override = os.environ.get("PAPER_SCOUT_SKILL_DIR")
    candidates = [Path(override).expanduser()] if override else []
    candidates.extend((_DEFAULT_SKILL_DIR, _FALLBACK_SKILL_DIR))
    for candidate in candidates:
        directory = candidate.resolve()
        package = directory / "scripts" / "paper_scout"
        if all((package / name).is_file() for name in ("__init__.py", "config.py", "discovery.py")):
            if (directory / "config" / "tracks.yaml").is_file():
                return directory
    searched = ", ".join(str(path) for path in candidates)
    raise FileNotFoundError(f"Paper Scout Skill not found. Searched {searched}")


def _import_skill_module(skill_dir, name):
    scripts_dir = skill_dir / "scripts"
    package_dir = (scripts_dir / "paper_scout").resolve()

    def check_origin(module_name, module):
        origin = getattr(module, "__file__", None)
        if not origin or not Path(origin).resolve().is_relative_to(package_dir):
            raise ImportError(f"{module_name} is loaded from {origin!r}. Expected Paper Scout at {package_dir}")

    with _IMPORT_LOCK:
        for module_name, module in sys.modules.copy().items():
            if module_name == "paper_scout" or module_name.startswith("paper_scout."):
                check_origin(module_name, module)

        entry = str(scripts_dir)
        previous_bytecode_setting = sys.dont_write_bytecode
        sys.path.insert(0, entry)
        sys.dont_write_bytecode = True
        try:
            module = import_module(name)
            check_origin(name, module)
            return module
        finally:
            sys.dont_write_bytecode = previous_bytecode_setting
            sys.path.remove(entry)


def _data_directory(data_dir, skill_dir):
    directory = _DEFAULT_DATA_DIR if data_dir is None else Path(data_dir).expanduser()
    resolved = directory.resolve()
    if any(resolved.is_relative_to(path.resolve()) for path in (skill_dir, _DEFAULT_SKILL_DIR, _FALLBACK_SKILL_DIR)):
        raise ValueError("Paper Scout runtime data must be outside the Skill installation directories")
    if data_dir is None and resolved != _DEFAULT_DATA_DIR:
        raise ValueError(f"Default runtime directory must resolve to {_DEFAULT_DATA_DIR}")
    return resolved


def _load_config(skill_dir):
    module = _import_skill_module(skill_dir, "paper_scout.config")
    return module.load_config(skill_dir / "config")


def load_skill_config():
    """Read the Skill's configuration with its own loader and validation."""
    return _load_config(resolve_skill_dir())


def get_tracks():
    """Return the configured track definitions, in Skill order."""
    return load_skill_config()["tracks"]["tracks"]


def run_radar(request, data_dir=None):
    """Forward a radar request to the installed Skill."""
    skill_dir = resolve_skill_dir()
    directory = _data_directory(data_dir, skill_dir)
    discovery = _import_skill_module(skill_dir, "paper_scout.discovery")
    return discovery.radar(request, config=_load_config(skill_dir), data_dir=directory)


def verify_paper_venue(request, data_dir=None):
    """Forward a venue verification request to the installed Skill."""
    skill_dir = resolve_skill_dir()
    directory = _data_directory(data_dir, skill_dir)
    discovery = _import_skill_module(skill_dir, "paper_scout.discovery")
    config = _load_config(skill_dir)
    if request.get("paper_id"):
        storage = _import_skill_module(skill_dir, "paper_scout.storage")
        with closing(storage.Store(directory)) as store:
            return discovery.verify_venue(request, config=config, data_dir=directory, store=store)
    return discovery.verify_venue(request, config=config, data_dir=directory)
