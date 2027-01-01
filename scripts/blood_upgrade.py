#!/usr/bin/env python3
"""Port Red UI Kit to the latest Blood release.

The script is the deterministic half of the upgrade automation:

1. discover the target Blood release (or use --to X.Y.Z);
2. rewrite package.lock with `blood pkg update`;
3. apply Blood's bundled source migrations with `blood rewrite --to ... --apply`;
4. sync the Blood version across docs, registry, gallery, template and site;
5. regenerate llms-full.txt and run `blood check` / `blood test`.

A GitHub workflow can run this on a
schedule. If a breaking change is not covered by Blood's bundled rewrite rules,
the workflow hands the compiler output to an automated coding-agent repair loop
and re-runs `--verify-only` before opening/merging the PR.

Run from the repository root (or anywhere; paths resolve from this file):

    python3 scripts/blood_upgrade.py --check
    python3 scripts/blood_upgrade.py --to latest --blood /path/to/blood
    python3 scripts/blood_upgrade.py --verify-only --to 0.0.30

Exit codes: 0 ok, 1 verification/upgrade failure, 2 setup/network error.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LOCKFILE = ROOT / "package.lock"
REGISTRY = ROOT / "registry.json"
UPSTREAM = "anomalyco/blood"
SKIP_SCAN_DIRS = {".git", ".wrangler", "node_modules", "target", "__pycache__", "output", "voice", ".shots", ".refs"}
SKIP_SCAN_FILES = {
    "package.lock",
    "llms-full.txt",  # regenerated from registry.json after the version bump
    "CONTRACT.md",
    "CONTRACT-ADDENDUM.md",
    "CONTRACT-V03.md",
    "CONTRACT-V04.md",
    "CONTRACT-V05.md",
    "V04-REBUILD-SPEC.md",
    "V04-REBUILD-SPEC-BC.md",
}
TEXT_SUFFIXES = {".md", ".txt", ".html", ".js", ".json", ".blood", ".py", ".css", ".svg", ".yml", ".yaml"}
SEMVER_RE = re.compile(r"^(\d+)\.(\d+)\.(\d+)$")


class UpgradeError(RuntimeError):
    """Setup or orchestration error (not a verification failure)."""


def info(msg: str) -> None:
    print(f"[blood-upgrade] {msg}", flush=True)


def warn(msg: str) -> None:
    print(f"[blood-upgrade] warning: {msg}", file=sys.stderr, flush=True)


def parse_version(value: str) -> tuple[int, int, int]:
    raw = value.strip()
    if raw.startswith("v"):
        raw = raw[1:]
    m = SEMVER_RE.match(raw)
    if not m:
        raise UpgradeError(f"invalid Blood version: {value!r} (expected X.Y.Z)")
    return int(m.group(1)), int(m.group(2)), int(m.group(3))


def normalize_version(value: str) -> str:
    parse_version(value)
    return value.strip().lstrip("v")


def current_version() -> str:
    if not LOCKFILE.exists():
        raise UpgradeError(f"missing {LOCKFILE}")
    text = LOCKFILE.read_text(encoding="utf-8")
    refs = re.findall(r'ref:\s*"refs/tags/v(\d+\.\d+\.\d+)"', text)
    if not refs:
        raise UpgradeError("could not find a Blood tag ref in package.lock")
    # Every .Blood dep should resolve to the same tag; report if upstream lock is mixed.
    unique = sorted(set(refs))
    if len(unique) > 1:
        warn(f"package.lock references multiple Blood tags {unique}; using the highest")
        unique.sort(key=parse_version)
    return unique[-1]


def github_request(url: str) -> dict:
    headers = {
        "User-Agent": "reduikit-blood-upgrade",
        "Accept": "application/vnd.github+json",
    }
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def latest_release(repo: str = UPSTREAM) -> str:
    try:
        data = github_request(f"https://api.github.com/repos/{repo}/releases/latest")
        tag = data.get("tag_name", "")
        if data.get("prerelease") or data.get("draft"):
            raise UpgradeError(f"latest release is a prerelease/draft: {tag!r}")
        return normalize_version(tag)
    except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, OSError) as exc:
        warn(f"GitHub releases API failed ({exc}); falling back to git ls-remote --tags")
    except (ValueError, KeyError) as exc:
        warn(f"GitHub releases API returned unexpected data ({exc}); falling back to tags")

    try:
        proc = subprocess.run(
            ["git", "ls-remote", "--tags", "--refs", f"https://github.com/{repo}.git"],
            capture_output=True, text=True, timeout=60, check=True,
        )
    except (OSError, subprocess.SubprocessError) as exc:
        raise UpgradeError(f"could not discover latest Blood release: {exc}") from exc

    tags: list[str] = []
    for line in proc.stdout.splitlines():
        m = re.search(r"refs/tags/v(\d+\.\d+\.\d+)$", line.strip())
        if m:
            tags.append(m.group(1))
    if not tags:
        raise UpgradeError("no stable Blood release tags found")
    tags.sort(key=parse_version)
    return tags[-1]


def resolve_blood(args: argparse.Namespace) -> str:
    candidate = args.blood or os.environ.get("BLOOD_BIN") or shutil.which("blood")
    if not candidate:
        raise UpgradeError("blood compiler not found; pass --blood /path/to/blood or set BLOOD_BIN")
    path = str(Path(candidate).expanduser())
    if not Path(path).exists() and shutil.which(candidate):
        path = shutil.which(candidate) or path
    if not Path(path).exists():
        raise UpgradeError(f"blood compiler not found at {path}")
    return path


def blood_env() -> dict[str, str]:
    env = os.environ.copy()
    # Use the binary we invoke, not a toolchain pinned by package.blood/workspace.blood.
    env.setdefault("BLOOD_TOOLCHAIN", "local")
    return env


def run(cmd: list[str], *, cwd: Path = ROOT, env: dict[str, str] | None = None, capture: bool = False) -> subprocess.CompletedProcess[str]:
    printable = " ".join(str(c) for c in cmd)
    info(f"$ {printable}" + (f"  (cwd={cwd})" if cwd != ROOT else ""))
    if capture:
        return subprocess.run(cmd, cwd=cwd, env=env or blood_env(), text=True, capture_output=True)
    return subprocess.run(cmd, cwd=cwd, env=env or blood_env(), text=True)


def check_compiler(blood: str, target: str) -> str:
    proc = run([blood, "-V"], capture=True)
    out = (proc.stdout or "") + (proc.stderr or "")
    if proc.returncode != 0:
        raise UpgradeError(f"`blood -V` failed (exit {proc.returncode}):\n{out.strip()}")
    m = re.search(r"blood\s+(\d+\.\d+\.\d+)", out)
    if not m:
        raise UpgradeError(f"could not parse compiler version from `blood -V`:\n{out.strip()}")
    found = m.group(1)
    if found != target:
        raise UpgradeError(
            f"blood binary {blood!r} is v{found}, but target release is v{target}. "
            f"Install Blood v{target} first and re-run."
        )
    info(f"compiler: blood v{found}")
    return found


def update_version_references(old: str, new: str) -> list[str]:
    """Replace the old Blood version in user-facing files, preserving line endings."""
    changed: list[str] = []

    # registry.json carries the canonical Blood target version.
    if REGISTRY.exists():
        raw = REGISTRY.read_bytes().decode("utf-8")
        updated = re.sub(r'("blood"\s*:\s*")[^"]+(")', rf"\g<1>{new}\g<2>", raw)
        if updated != raw:
            REGISTRY.write_bytes(updated.encode("utf-8"))
            changed.append(str(REGISTRY.relative_to(ROOT)))

    pattern = re.compile(r"(?<![0-9.])" + re.escape(old) + r"(?![0-9.])")
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in SKIP_SCAN_DIRS]
        for name in filenames:
            if name in SKIP_SCAN_FILES:
                continue
            path = Path(dirpath) / name
            if path.suffix.lower() not in TEXT_SUFFIXES:
                continue
            rel = str(path.relative_to(ROOT)).replace("\\", "/")
            try:
                raw = path.read_bytes()
                text = raw.decode("utf-8")
            except (UnicodeDecodeError, OSError):
                continue
            if "\x00" in text or old not in text:
                continue
            updated = pattern.sub(new, text)
            if updated != text:
                path.write_bytes(updated.encode("utf-8"))
                changed.append(rel)

    # Keep optional toolchain pins in manifests aligned when present.
    for manifest_name in ("package.blood", "workspace.blood"):
        manifest = ROOT / manifest_name
        if not manifest.exists():
            continue
        text = manifest.read_bytes().decode("utf-8")
        updated = re.sub(r'(toolchain\s*:\s*")[^"]+(")', rf"\g<1>{new}\g<2>", text)
        if updated != text:
            manifest.write_bytes(updated.encode("utf-8"))
            changed.append(manifest_name)

    return sorted(set(changed))


def rebuild_llms() -> None:
    script = ROOT / "scripts" / "build_llms.py"
    proc = run([sys.executable, str(script)])
    if proc.returncode != 0:
        raise UpgradeError("scripts/build_llms.py failed")


def apply_bundled_migrations(blood: str, old: str, new: str, args: argparse.Namespace) -> None:
    if args.skip_rewrite:
        info("skipping blood rewrite (--skip-rewrite)")
        return
    if sys.platform == "win32" and not args.force_rewrite:
        info("skipping blood rewrite: `blood rewrite --to` is only supported on Linux/macOS "
             "(the GitHub workflow runs on ubuntu-latest; use --force-rewrite to try anyway)")
        return
    proc = run([blood, "rewrite", "--to", new, "--from", old, "--allow-dirty", "--apply"])
    if proc.returncode != 0:
        raise UpgradeError(f"blood rewrite --to {new} --from {old} failed (exit {proc.returncode})")

    # Optional project-local migration rules for Red-UI-Kit-specific ports.
    for rel in (f"migrations/to-{new}.blood", "migrations/RULES.blood"):
        rules = ROOT / rel
        if rules.exists():
            info(f"applying local migration rules {rel}")
            proc = run([blood, "rewrite", rel, "--from", old, "--allow-dirty", "--apply"])
            if proc.returncode != 0:
                raise UpgradeError(f"local migration {rel} failed (exit {proc.returncode})")


def verify(blood: str, target: str, args: argparse.Namespace) -> list[str]:
    failures: list[str] = []

    def check_cmd(label: str, cmd: list[str], cwd: Path = ROOT) -> None:
        proc = run(cmd, cwd=cwd, capture=True)
        out = ((proc.stdout or "") + (proc.stderr or "")).strip()
        if proc.returncode != 0:
            failures.append(label)
            print(f"----- {label} failed (exit {proc.returncode}) -----", flush=True)
            if out:
                print(out, flush=True)
            print(f"----- end {label} -----", flush=True)
        else:
            info(f"ok: {label}" + (f" ({out.splitlines()[-1]})" if out else ""))

    check_cmd("blood check", [blood, "check"])
    for member in ("gallery", "templates/particle-hero"):
        if (ROOT / member / "package.blood").exists():
            check_cmd(f"blood check {member}", [blood, "check", member])

    if args.skip_tests:
        info("skipping blood test (--skip-tests)")
    else:
        check_cmd("blood test", [blood, "test"])

    check_cmd("llms-full.txt sync", [sys.executable, str(ROOT / "scripts" / "build_llms.py"), "--check"])

    # Confirm the lockfile and registry actually landed on the target release.
    try:
        lock_ver = current_version()
        if lock_ver != target:
            failures.append("package.lock version")
            warn(f"package.lock is at v{lock_ver}, expected v{target}")
    except UpgradeError as exc:
        failures.append("package.lock version")
        warn(str(exc))
    if REGISTRY.exists():
        try:
            reg_ver = json.loads(REGISTRY.read_text(encoding="utf-8")).get("blood")
            if reg_ver != target:
                failures.append("registry.json blood version")
                warn(f"registry.json blood is {reg_ver!r}, expected {target!r}")
        except (ValueError, OSError) as exc:
            failures.append("registry.json")
            warn(f"could not read registry.json: {exc}")

    return failures


def write_github_outputs(**values: str) -> None:
    out = os.environ.get("GITHUB_OUTPUT")
    if not out:
        return
    try:
        with open(out, "a", encoding="utf-8") as fh:
            for key, value in values.items():
                fh.write(f"{key}={value}\n")
    except OSError as exc:
        warn(f"could not write GITHUB_OUTPUT: {exc}")


def cmd_check(args: argparse.Namespace) -> int:
    current = normalize_version(args.from_version) if args.from_version else current_version()
    target = latest_release(args.repo) if args.to in (None, "", "latest") else normalize_version(args.to)
    outdated = parse_version(target) > parse_version(current)
    result = {"current": current, "target": target, "update": "true" if outdated else "false"}
    if args.json:
        print(json.dumps(result))
    else:
        state = "update available" if outdated else "up to date"
        print(f"Blood current=v{current} latest=v{target} ({state})")
    write_github_outputs(**result)
    return 0


def cmd_upgrade(args: argparse.Namespace) -> int:
    current = normalize_version(args.from_version) if args.from_version else current_version()
    target = latest_release(args.repo) if args.to in (None, "", "latest") else normalize_version(args.to)

    if parse_version(target) < parse_version(current):
        raise UpgradeError(f"target v{target} is older than current v{current}")
    if target == current:
        info(f"already on Blood v{current}; running verification only")
        args.verify_only = True

    if args.dry_run:
        info(f"dry run: would upgrade Blood v{current} -> v{target}")
        info("steps: blood pkg update; blood rewrite --to ... --apply; sync version docs; rebuild llms; "
             "blood check; blood test")
        return 0

    if args.verify_only:
        blood = resolve_blood(args)
        check_compiler(blood, target)
        failures = verify(blood, target, args)
        if failures:
            warn("verification failed: " + ", ".join(failures))
            return 1
        info(f"verified Blood v{target}")
        return 0

    blood = resolve_blood(args)
    check_compiler(blood, target)

    info(f"upgrading Blood v{current} -> v{target}")

    # 1. Rewrite package.lock to the target release tag.
    proc = run([blood, "pkg", "update"])
    if proc.returncode != 0:
        raise UpgradeError(f"blood pkg update failed (exit {proc.returncode})")
    lock_ver = current_version()
    if lock_ver != target:
        raise UpgradeError(
            f"blood pkg update left package.lock at v{lock_ver} instead of v{target}; "
            f"check that the v{target} compiler is active (BLOOD_TOOLCHAIN=local)"
        )

    # 2. Apply Blood's bundled migration rules (renames, replacements, syntax passes).
    apply_bundled_migrations(blood, current, target, args)

    # 3. Sync version strings in docs/site/gallery/template and rebuild generated docs.
    if not args.skip_docs:
        changed = update_version_references(current, target)
        if changed:
            info("updated version references in: " + ", ".join(changed))
        rebuild_llms()

    # 4. Optional lint autofixes from Blood's upgrade guide.
    if not args.skip_lint_fix:
        proc = run([blood, "lint", "--fix"], capture=True)
        if proc.returncode != 0:
            warn("blood lint --fix failed (continuing to verification)")
            print(((proc.stdout or "") + (proc.stderr or "")).strip(), flush=True)

    # 5. Verify the ported tree.
    failures = verify(blood, target, args)
    if failures:
        warn("verification failed: " + ", ".join(failures))
        return 1
    info(f"Blood v{target} port verified")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--to", default="latest", help="target Blood version (X.Y.Z) or 'latest' (default)")
    ap.add_argument("--from", dest="from_version", default=None, help="override current Blood version")
    ap.add_argument("--blood", default=None, help="path to the target Blood compiler binary (default: BLOOD_BIN or blood)")
    ap.add_argument("--repo", default=UPSTREAM, help=f"upstream GitHub repo (default: {UPSTREAM})")
    ap.add_argument("--check", action="store_true", help="report whether an update is available; makes no changes")
    ap.add_argument("--verify-only", action="store_true", help="skip upgrade steps; run checks against the current tree")
    ap.add_argument("--dry-run", action="store_true", help="print planned steps without modifying files")
    ap.add_argument("--json", action="store_true", help="with --check: print JSON")
    ap.add_argument("--skip-rewrite", action="store_true", help="do not run blood rewrite")
    ap.add_argument("--skip-tests", action="store_true", help="do not run blood test")
    ap.add_argument("--skip-docs", action="store_true", help="do not update version references or rebuild llms-full.txt")
    ap.add_argument("--skip-lint-fix", action="store_true", help="do not run blood lint --fix")
    ap.add_argument("--force-rewrite", action="store_true", help="try blood rewrite even on Windows")
    args = ap.parse_args()

    try:
        if args.check:
            return cmd_check(args)
        return cmd_upgrade(args)
    except UpgradeError as exc:
        print(f"[blood-upgrade] error: {exc}", file=sys.stderr, flush=True)
        return 2
    except KeyboardInterrupt:
        return 130


if __name__ == "__main__":
    raise SystemExit(main())
