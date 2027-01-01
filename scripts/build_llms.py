"""Generate llms-full.txt directly from registry.json and real .blood source files.

Run from the repository root:
    python3 scripts/build_llms.py
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def extract_public_decls(source: str) -> list[str]:
    """Extract pub enum, pub struct, and pub fn signatures from a .blood file."""
    decls: list[str] = []
    lines = source.splitlines()
    i = 0
    while i < len(lines):
        raw = lines[i].strip()
        # Capture @derive(...) pub enum / pub struct
        if re.match(r"^(@derive\([^)]*\)\s*)?pub\s+enum\b", raw):
            buf = [raw]
            depth = raw.count("{") - raw.count("}")
            j = i + 1
            while depth > 0 and j < len(lines):
                nxt = lines[j].strip()
                buf.append(nxt)
                depth += nxt.count("{") - nxt.count("}")
                j += 1
            decls.append(" ".join(p for p in buf if p))
            i = j
            continue
        if raw.startswith("pub struct "):
            buf = [raw]
            depth = raw.count("{") - raw.count("}")
            j = i + 1
            while depth > 0 and j < len(lines):
                nxt = lines[j].strip()
                if nxt:
                    buf.append(nxt)
                depth += nxt.count("{") - nxt.count("}")
                j += 1
            # Keep compact single-line struct form
            compact = re.sub(r"\s+", " ", " ".join(buf))
            decls.append(compact)
            i = j
            continue
        if raw.startswith("pub fn "):
            buf = [raw]
            j = i + 1
            # Join until opening brace of function body (ignoring braces inside types/closures)
            while j < len(lines):
                joined = " ".join(buf)
                if "{" in joined:
                    break
                nxt = lines[j].strip()
                if not nxt:
                    break
                buf.append(nxt)
                j += 1
            sig = re.sub(r"\s+", " ", " ".join(buf))
            if "{" in sig:
                sig = sig.split("{", 1)[0].rstrip()
            decls.append(sig)
            i = j
            continue
        i += 1
    return decls


def extract_palettes(tokens_src: str) -> list[tuple[str, dict[str, str]]]:
    """Parse exact hex values for each pack in src/tokens.blood."""
    names = [
        ("Safelight", "safelight"),
        ("Paper", "paper"),
        ("Graphite", "graphite"),
        ("Rosewood", "rosewood"),
        ("HighContrast", "high_contrast"),
        ("Midnight", "midnight"),
    ]
    out: list[tuple[str, dict[str, str]]] = []
    for pack, fn_name in names:
        m = re.search(rf"priv fn {fn_name}\(\) -> Palette \{{(.*?)\n\}}", tokens_src, re.S)
        if not m:
            continue
        body = m.group(1)
        vals: dict[str, str] = {}
        for role in ("bg", "surface", "raised", "border", "text", "muted", "accent", "ok", "warn", "danger"):
            rm = re.search(rf"(?:let\s+{role}\s*=\s*|{role}:\s*)ui\.Color\.from_rgb\(0x([0-9a-fA-F]{{6}})u32", body)
            if rm:
                vals[role] = "#" + rm.group(1).lower()
        bm = re.search(r"border_w:\s*([0-9.]+)", body)
        if bm:
            vals["border_w"] = bm.group(1)
        out.append((pack, vals))
    return out


def build() -> str:
    reg = json.loads((ROOT / "registry.json").read_text(encoding="utf-8"))
    ver = reg.get("blood", "0.0.30")
    components = reg["components"]
    by_cat: dict[str, list[dict]] = defaultdict(list)
    for c in components:
        by_cat[c["category"]].append(c)

    # Cache parsed public declarations per .blood file
    file_decls: dict[str, list[str]] = {}
    for c in components:
        for rel in c["files"]:
            if rel not in file_decls:
                p = ROOT / rel
                file_decls[rel] = extract_public_decls(p.read_text(encoding="utf-8")) if p.exists() else []

    palettes = extract_palettes((ROOT / "src" / "tokens.blood").read_text(encoding="utf-8"))

    lines: list[str] = []
    lines.append("# Red UI Kit — Full Agent Reference (llms-full.txt)")
    lines.append("")
    lines.append(
        f"> Complete, source-derived reference for **Red UI Kit** ({len(components)} copy-paste native UI components "
        f"for Blood `v{ver}`, built on `pkg/ui` and `ui.kit`, zero CSS). "
        "Generated directly from `src/components/*.blood` and `src/tokens.blood` via `scripts/build_llms.py`."
    )
    lines.append("")
    lines.append("## Quick links")
    lines.append("- Live showcase (main): https://swiftflint.github.io/reduikit/")
    lines.append("- Repository: https://github.com/swiftflint/reduikit")
    lines.append("- Compact index: https://swiftflint.github.io/reduikit/llms.txt")
    lines.append("- Agent skill: https://swiftflint.github.io/reduikit/skills/reduikit/SKILL.md")
    lines.append("- Registry JSON: https://swiftflint.github.io/reduikit/registry.json")
    lines.append("- Per-component manifest: https://swiftflint.github.io/reduikit/registry/r/{name}.json")
    lines.append("")
    lines.append("## 1. Install")
    lines.append("")
    lines.append("### Option A — Add as a Blood package")
    lines.append("```sh")
    lines.append("blood pkg add ui --allow-ffi --allow-callback blood_ui_live_relayout_cb")
    lines.append("blood pkg add github:swiftflint/reduikit --branch main --allow-ffi --allow-callback blood_ui_live_relayout_cb")
    lines.append("```")
    lines.append("")
    lines.append("### Option B — Copy only the components you need (zero runtime dependency)")
    lines.append("```sh")
    lines.append("blood pkg add ui --allow-ffi --allow-callback blood_ui_live_relayout_cb")
    lines.append("blood pkg add motion")
    lines.append("blood pkg add ui.authority")
    lines.append("blood pkg add ui.tokens")
    lines.append("python3 registry/add.py --registry https://swiftflint.github.io/reduikit --out ./src button tabs card badge text_editor")
    lines.append("```")
    lines.append("`registry/add.py` automatically copies `tokens.blood`, `theme.blood`, `motion.blood` (and `particles.blood` for particle components) beside your selected `components/*.blood` files.")
    lines.append("")
    lines.append(f"## 2. Minimal working app (Blood v{ver})")
    lines.append("")
    lines.append("Copy this into `src/main.blood` after installing `button`, `badge`, `card`, and `tabs`:")
    lines.append("")
    lines.append("```blood")
    lines.append("namespace my_app")
    lines.append("")
    lines.append("struct State {")
    lines.append("    tab: u64 = 0")
    lines.append("    clicks: u64 = 0")
    lines.append("    light: bool = false")
    lines.append("}")
    lines.append("")
    lines.append("@derive(Eq) enum Msg {")
    lines.append("    Tab(u64), Clicked, ToggleTheme")
    lines.append("}")
    lines.append("")
    lines.append("fn draw(s: State, mut v: ui.View<Msg>) {")
    lines.append("    let theme = if s.light { ui.tokens.Theme.Light } else { ui.tokens.Theme.Dark }")
    lines.append("    let p = reduikit.palette(theme, .Safelight)")
    lines.append("    let primary = reduikit.components.ButtonSpec { kind: .Primary, size: .Md }")
    lines.append("    let secondary = reduikit.components.ButtonSpec { kind: .Secondary, size: .Md }")
    lines.append("    let root_style = v.style(ui.Style { bg: .Some(p.bg), pad: ui.Insets.all(24.0) })")
    lines.append("    let title_style = v.style(ui.Style { font: ui.Font.sized(20.0, ui.FACE_SEMIBOLD), color: .Some(p.text) })")
    lines.append("    let muted_style = v.style(ui.Style { font: ui.Font.sized(13.0, ui.FACE_REGULAR), color: .Some(p.muted) })")
    lines.append("")
    lines.append("    v.col(\"root\", ui.Box { w: .Fill, h: .Fill, gap: 16.0, style: root_style }) { mut v =>")
    lines.append("        v.row(\"header\", ui.Box { align: .Center, gap: 12.0 }) { mut v =>")
    lines.append("            v.text(\"title\", \"My Blood App\", title_style)")
    lines.append(f"            reduikit.components.badge(mut v, \"ver\", \"v{ver}\", .Accent, p)")
    lines.append("            v.space()")
    lines.append("            reduikit.components.tabs(mut v, \"tabs\", [\"Overview\", \"Settings\"], s.tab, 260.0, p, |i| Msg.Tab(i))")
    lines.append("            reduikit.components.button(mut v, \"mode\", if s.light { \"Dark\" } else { \"Light\" }, secondary, p, .ToggleTheme)")
    lines.append("        }")
    lines.append("        reduikit.components.card(mut v, \"main\", \"Ready\", \"Styled with Red UI Kit tokens\", p) { mut v =>")
    lines.append("            v.text(\"count\", \"Clicks: ${s.clicks}\", muted_style)")
    lines.append("            reduikit.components.button(mut v, \"inc\", \"Increment\", primary, p, .Clicked)")
    lines.append("        }")
    lines.append("    }")
    lines.append("}")
    lines.append("")
    lines.append("fn on(mut s: State, move msg: Msg, move cmds: ui.Cmds<Msg>) -> ui.Cmds<Msg> {")
    lines.append("    match msg {")
    lines.append("        .Tab(i) => s.tab = i")
    lines.append("        .Clicked => s.clicks += 1u64")
    lines.append("        .ToggleTheme => s.light = !s.light")
    lines.append("    }")
    lines.append("    move cmds")
    lines.append("}")
    lines.append("")
    lines.append("pub fn main() -> u8 {")
    lines.append("    provide { ui.WindowHost } { ui.run(\"My Blood App\", 960.0, 640.0, State {}, draw, on) }")
    lines.append("}")
    lines.append("```")
    lines.append("")
    lines.append("## 3. Critical Blood `pkg/ui` rules (avoid common agent mistakes)")
    lines.append("")
    lines.append("- **No CSS, DOM, JSX, HTML, or `import` statements.** Always use full namespaces: `ui.*`, `ui.tokens.*`, `reduikit.*`, `reduikit.components.*`, `std.*`.")
    lines.append("- **Always call `v.style(...)` inside `draw`**, never cache `ui.StyleId` across frames.")
    lines.append("- **Every widget needs a frame-stable unique `key: str`** among its siblings (use `v.row_ix(i, ...)` for dynamic lists).")
    lines.append(f"- **Colors:** use `ui.Color.srgb(r, g, b, a)` (with `u8` RGB and `f32` alpha) or `ui.Color.from_rgb(0xrrggbbu32, a)`. **`Color.rgb` and `Color.rgba` do NOT exist** in Blood `v{ver}`.")
    lines.append("- **Clickable containers:** `v.button(key, label, move msg)` takes **only** 3 arguments (no box/closure). For custom clickable cards or keycaps, use `v.col(key, box) { mut v => v.on_click(move msg); ... }` or `v.button_box(...)`.")
    lines.append("- **`focus_for` scoping:** call `v.scope_id().child(\"child_key\")` **inside** the parent container closure so it resolves the real node ID.")
    lines.append("- **Canvas budget:** keep every `v.canvas` call under `256` strokes / `128` triangles (see `particle_scene` splitting into two canvases).")
    lines.append("- **Multiline editing:** use `ui.SharedDocument` + `doc.mount(key, window)` + `reduikit.components.text_editor` / `markdown_editor`. Commit edits in the host via `Scene.edit_document`.")
    lines.append("- **Verify with `blood check` and `blood test`** after editing.")
    lines.append("")
    lines.append("## 4. Theme Packs (`reduikit.Pack` & `reduikit.Palette`)")
    lines.append("")
    lines.append("```blood")
    lines.append("let p = reduikit.palette(ui.tokens.Theme.Dark, .Safelight)")
    lines.append("```")
    lines.append("")
    lines.append("Semantic fields on `reduikit.Palette`: `bg`, `sunken`, `surface`, `raised`, `overlay`, `selected`, `border`, `subtle`, `text`, `muted`, `faint`, `accent`, `on_accent`, `accent_ink`, `spark`, `cool`, `accent_soft`, `link`, `ok`, `warn`, `danger`, `border_w`.")
    lines.append("")
    lines.append("| Pack | bg | surface | raised | border | text | muted | accent | ok | warn | danger | border_w |")
    lines.append("|---|---|---|---|---|---|---|---|---|---|---|---|")
    for pack, v in palettes:
        row = " | ".join(
            [f"`{pack}`"] + [f"`{v.get(k, '')}`" for k in ("bg", "surface", "raised", "border", "text", "muted", "accent", "ok", "warn", "danger", "border_w")]
        )
        lines.append(f"| {row} |")
    lines.append("")
    lines.append(f"## 5. Exact Component API Reference ({len(components)} components)")
    lines.append("")
    lines.append("All functions live in `namespace reduikit.components`. `bloodFit`: `D` = direct `pkg/ui` layout, `A` = adapted with `v.canvas` or springs.")
    lines.append("")

    for cat in sorted(by_cat.keys()):
        items = by_cat[cat]
        lines.append(f"### {cat.title()} ({len(items)})")
        lines.append("")
        seen_sigs: set[tuple[str, str]] = set()
        for c in items:
            name = c["name"]
            fit = c.get("bloodFit", "D")
            files_str = ", ".join(f"`{f}`" for f in c["files"])
            lines.append(f"#### `{name}` (`{fit}`) — {files_str}")
            lines.append(c.get("description", ""))
            lines.append("")
            lines.append(f"Install: `python3 registry/add.py --registry https://swiftflint.github.io/reduikit --out ./src {name}`")
            # Emit relevant public decls from primary file (avoid repeating shared file types 4x)
            primary = c["files"][0]
            all_decls = file_decls.get(primary, [])
            matched = [d for d in all_decls if re.search(rf"\b{re.escape(name)}\b", d) or d.startswith(("pub struct ", "pub enum ", "@derive"))]
            if not matched:
                matched = all_decls
            picked = []
            for d in matched:
                key = (primary, d)
                if key not in seen_sigs or re.search(rf"\b{re.escape(name)}\b", d):
                    picked.append(d)
                    seen_sigs.add(key)
            if picked:
                lines.append("```blood")
                for d in picked:
                    lines.append(d)
                lines.append("```")
            lines.append("")

    return "\n".join(lines).rstrip() + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--check", action="store_true", help="verify llms-full.txt is up to date without writing")
    args = ap.parse_args()
    content = build()
    out_path = ROOT / "llms-full.txt"
    if args.check:
        current = out_path.read_text(encoding="utf-8") if out_path.exists() else ""
        if current != content:
            print(f"{out_path} is stale; run `python3 scripts/build_llms.py`", file=sys.stderr)
            return 1
        print(f"{out_path} is up to date")
        return 0
    out_path.write_text(content, encoding="utf-8")
    print(f"Wrote {out_path} ({len(content):,} chars, {content.count(chr(10))} lines)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
