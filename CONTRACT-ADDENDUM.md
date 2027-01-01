# Red UI Kit v0.2 addendum — animated component contract

All new files declare `namespace reduikit.components`, take `p: reduikit.Palette`, and use only the
verified v0.0.23 API in `API-CONTRACT.md`. Do not invent `ui.Style` / `ui.Color` / `v.*` symbols.
Every component must be typed clean by `blood check` and pass `blood lint`.

## Signatures (exact — site, registry, and tests depend on these)

```blood
pub fn magnetic_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, hovered: bool, p: reduikit.Palette, move msg: Msg)
pub fn spotlight_card<Msg>(mut v: ui.View<Msg>, key: str, title: str, subtitle: str, lit: bool, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())
pub fn floating_dock<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], active: u64, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn spotlight_navbar<Msg>(mut v: ui.View<Msg>, key: str, brand: str, labels: [str], active: u64, width: f32, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn marquee<Msg>(mut v: ui.View<Msg>, key: str, items: [str], phase: f32, width: f32, p: reduikit.Palette)
pub fn number_ticker<Msg>(mut v: ui.View<Msg>, key: str, value: u64, label: str, p: reduikit.Palette)
pub fn flip_words<Msg>(mut v: ui.View<Msg>, key: str, prefix: str, words: [str], index: u64, p: reduikit.Palette)
pub fn glow_border<Msg>(mut v: ui.View<Msg>, key: str, title: str, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())
pub fn kinetic_loader<Msg>(mut v: ui.View<Msg>, key: str, label: str, tick: u64, p: reduikit.Palette)
pub fn animated_accordion<Msg>(mut v: ui.View<Msg>, key: str, titles: [str], details: [str], expanded: u64, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn switch_toggle<Msg>(mut v: ui.View<Msg>, key: str, label: str, on: bool, p: reduikit.Palette, move msg: Msg)
pub fn ai_composer<Msg>(mut v: ui.View<Msg>, key: str, placeholder: str, model: str, ready: bool, p: reduikit.Palette, move send: Msg)
pub fn file_tree<Msg>(mut v: ui.View<Msg>, key: str, paths: [str], selected: u64, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn code_block<Msg>(mut v: ui.View<Msg>, key: str, lang: str, lines: [str], p: reduikit.Palette, move copy: Msg)
```

## Inspiration & animation intent

| Component | Inspiration | Motion / visual signature |
|---|---|---|
| `magnetic_button` | Aceternity Magnetic, ObsidianUI Arrow Fill | `scale: 1.045` when hovered, `0.985` pressed, `animate: true`; arrow shifts via `v.spacer` |
| `spotlight_card` | Aceternity Spotlight Card, Magic UI | Layered soft `p.accent_soft` glow rect + `fade_enter: true`, border tint when `lit` |
| `floating_dock` | Vengeance Glass Dock | Elevated capsule dock, active item `scale: 1.12` + crimson dot, `animate: true` |
| `spotlight_navbar` | Vengeance Spotlight Navbar, ObsidianUI | Brand + active choice plate using `v.stack` + `v.spacer` + crimson underline |
| `marquee` | Magic UI / Aceternity Marquee | Items shifted by `phase` (0..1) via `v.spacer` + `v.row_rev`, `animate: true` |
| `number_ticker` | Magic UI Number Ticker | `ui.FACE_TABULAR_MONO` 24pt value with `animate: true`, crimson accent, label above |
| `flip_words` | Aceternity Flip Words | `prefix` + selected word with `fade_enter: true` and blinking crimson caret |
| `glow_border` | Magic UI Shine Border | Accent hairline border + animated light capsule along top edge |
| `kinetic_loader` | Vengeance Kinetic Loader | 3 staggered bars/dots whose `opacity` depends on `tick % 3`, `animate: true` |
| `animated_accordion` | shadcn / Radix Accordion | Clickable rows with `+`/`−` marker, expanded detail with `fade_enter: true` |
| `switch_toggle` | shadcn / ui.kit.switch | Spring-style knob translation via `v.spacer` + `animate: true`, `p.accent` when on |
| `ai_composer` | Kokonut / 2026 AI patterns | Surface with placeholder text, model pill, crimson send button with `ready` disabled state |
| `file_tree` | shadcn / desktop productivity | Indented paths, folder/file markers, selected row with crimson left bar |
| `code_block` | shadcn / docs blocks | Lang pill, monospaced lines, copy button emitting `move copy` |

## Guardrails

- Clamp all numeric inputs (`phase`, `width`, indices) and guard empty arrays; Blood traps on OOB.
- `v.on_click`, `v.spring_size`, `v.decorative`, `v.describe` attach to the innermost open container
  before its first child or the most recently closed node.
- Never cache `ui.StyleId` across frames.
- Prefer `v.row` / `v.col` over `v.col_rev` / `v.row_rev` unless `rev` changes with content.
- `v.spacer(key, .Fixed { pt: f32 }, .Fill)` and `v.row(key, ui.Box.fill())` are verified patterns
  (see `src/components/tabs.blood`).
