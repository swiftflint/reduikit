#!/usr/bin/env python3
"""Copy-paste installer for the Red UI Kit Blood component registry.

Usage:
    python3 registry/add.py button tabs
    python3 registry/add.py --registry https://swiftflint.github.io/reduikit --out ./src command_palette
    python3 registry/add.py --list

The registry follows the shadcn/ui ownership model: it copies .blood sources
into your project; there is no runtime dependency on Red UI Kit itself.
"""
import argparse
import json
import os
import sys
import urllib.request

BASE = "https://swiftflint.github.io/reduikit"


def fetch(url):
    with urllib.request.urlopen(url, timeout=20) as r:
        return r.read().decode("utf-8")


def load_index(read):
    return json.loads(read("registry.json"))


def main():
    ap = argparse.ArgumentParser(description="Install Red UI Kit Blood components")
    ap.add_argument("components", nargs="*", help="component names, e.g. button tabs")
    ap.add_argument("--registry", default=BASE, help="registry base URL or local directory")
    ap.add_argument("--out", default="src", help="destination directory for .blood sources")
    ap.add_argument("--list", action="store_true", help="list available components")
    args = ap.parse_args()

    local = os.path.isdir(args.registry)
    base = args.registry.rstrip("/")

    def read(path):
        full = os.path.join(base, path) if local else base + "/" + path
        return open(full, encoding="utf-8").read() if local else fetch(full)

    idx = load_index(read)
    names = [c["name"] for c in idx["components"]]
    if args.list or not args.components:
        print("Red UI Kit components (" + str(len(names)) + "):")
        for c in idx["components"]:
            print("  %-18s %-12s %s" % (c["name"], c["category"], c["bloodFit"]))
        return 0

    os.makedirs(args.out, exist_ok=True)
    core = ["src/tokens.blood", "src/theme.blood", "src/motion.blood", "src/particles.blood"]
    files = list(core)
    for name in args.components:
        if name not in names:
            print("unknown component: " + name, file=sys.stderr)
            return 1
        manifest = json.loads(read("registry/r/%s.json" % name))
        for f in manifest["files"]:
            if f not in files:
                files.append(f)
    for rel in files:
        dest = os.path.join(args.out, os.path.basename(rel))
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        if os.path.exists(dest):
            print("skip  " + dest)
            continue
        with open(dest, "w", encoding="utf-8") as out:
            out.write(read(rel))
        print("add   " + dest)
    print("\nNext: blood pkg add ui --allow-ffi --allow-callback blood_ui_live_relayout_cb")
    print("      blood pkg add motion")
    print("      blood pkg add ui.authority")
    print("      blood pkg add ui.tokens")
    print("      let p = reduikit.palette(ui.tokens.Theme.Dark, .Safelight)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
