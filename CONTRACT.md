# Red UI Kit v0.1 — shared module contract

All four workstreams code against these exact signatures. Do not change a signature without
updating this file. Every file declares `namespace reduikit` (tokens/theme/motion) or
`namespace reduikit.components` (components), matching upstream `ui.kit`'s multi-file namespace style.
Every component takes `p: reduikit.Palette` as its theming parameter.

## Module `reduikit` (`src/tokens.blood`, `src/theme.blood`, `src/motion.blood`)

```blood
@derive(Copy, Eq) pub enum Pack { Safelight, Paper, Graphite, Rosewood, HighContrast, Midnight }

@derive(Copy) pub struct Palette {
    bg: ui.Color, sunken: ui.Color, surface: ui.Color, raised: ui.Color,
    overlay: ui.Color, selected: ui.Color, border: ui.Color, subtle: ui.Color,
    text: ui.Color, muted: ui.Color, faint: ui.Color,
    accent: ui.Color, accent_soft: ui.Color,
    link: ui.Color, ok: ui.Color, warn: ui.Color, danger: ui.Color,
    border_w: f32
}

pub fn palette(theme: ui.tokens.Theme, pack: Pack) -> Palette
pub fn hairline<Msg>(mut v: ui.View<Msg>, key: str, p: Palette)
pub fn hover_pair(bg: ui.Color, fg: ui.Color) -> (Option<ui.Color>, Option<ui.Color>)
pub fn pill_style(p: Palette, bg: ui.Color, fg: ui.Color) -> ui.Style
pub fn surface_style(p: Palette, bg: ui.Color, radius: f32, pad: f32) -> ui.Style
```
Motion helpers (`src/motion.blood`):
```blood
pub fn animated(base: ui.Style) -> ui.Style        // animate: true
pub fn pressed_scale(base: ui.Style, down: bool, p: Palette) -> ui.Style  // scale 0.985
```

## Module `reduikit.components` — primitives

```blood
@derive(Copy, Eq) pub enum ButtonKind { Primary, Secondary, Ghost, Danger }
@derive(Copy, Eq) pub enum ButtonSize { Sm, Md, Lg }
@derive(Copy) pub struct ButtonSpec { kind: ButtonKind = .Secondary, size: ButtonSize = .Md, disabled: bool = false, fill: bool = false, radius: f32 = 6.0 }

pub fn button<Msg>(mut v: ui.View<Msg>, key: str, label: str, spec: ButtonSpec, p: reduikit.Palette, move msg: Msg)
pub fn shimmer_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, active: bool, p: reduikit.Palette, move msg: Msg)
pub fn confirm_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, armed: bool, p: reduikit.Palette, move arm: Msg, move confirm: Msg)
pub fn icon_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, symbol: str, spec: ButtonSpec, p: reduikit.Palette, move msg: Msg)

@derive(Copy, Eq) pub enum BadgeTone { Accent, Neutral, Ok, Warn, Danger, Link }
pub fn badge<Msg>(mut v: ui.View<Msg>, key: str, label: str, tone: BadgeTone, p: reduikit.Palette)
pub fn status_dot<Msg>(mut v: ui.View<Msg>, key: str, label: str, tone: BadgeTone, p: reduikit.Palette)

pub fn card<Msg>(mut v: ui.View<Msg>, key: str, title: str, subtitle: str, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())
pub fn kbd<Msg>(mut v: ui.View<Msg>, key: str, label: str, p: reduikit.Palette)
pub fn ruler<Msg>(mut v: ui.View<Msg>, key: str, progress: f32, ticks: u64, p: reduikit.Palette)
pub fn equaliser<Msg>(mut v: ui.View<Msg>, key: str, levels: [f32; 5], p: reduikit.Palette)
pub fn progress_bar<Msg>(mut v: ui.View<Msg>, key: str, progress: f32, label: str, p: reduikit.Palette)
pub fn skeleton<Msg>(mut v: ui.View<Msg>, key: str, w: f32, h: f32, p: reduikit.Palette)
```

## Module `reduikit.components` — composites

```blood
pub fn command_palette<Msg>(
    mut v: ui.View<Msg>, key: str, query: str, items: [str], selected: u64,
    p: reduikit.Palette, pick: |u64| -> Msg, move close: Msg
)
pub fn plain_grid<Msg>(
    mut v: ui.View<Msg>, key: str, headers: [str], rows: Vec<Vec<str>>, selected: u64,
    p: reduikit.Palette, pick: |u64| -> Msg
)
pub fn data_table<Msg>(
    mut v: ui.View<Msg>, key: str, headers: [str], rows: Vec<Vec<str>>, selected: u64,
    p: reduikit.Palette, pick: |u64| -> Msg
)
pub fn data_grid<Msg>(
    mut v: ui.View<Msg>, key: str, columns: [DataGridColumn], rows: Vec<DataGridRow>,
    state: DataGridState, p: reduikit.Palette, on_action: |DataGridAction| -> Msg
)
pub fn stat_card<Msg>(
    mut v: ui.View<Msg>, key: str, label: str, value: str, delta: str, positive: bool,
    p: reduikit.Palette
)
pub fn sparkline<Msg>(mut v: ui.View<Msg>, key: str, values: [f32], w: f32, h: f32, p: reduikit.Palette)
pub fn tabs<Msg>(
    mut v: ui.View<Msg>, key: str, labels: [str], selected: u64, width: f32,
    p: reduikit.Palette, pick: |u64| -> Msg
)
pub fn stepper<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], current: u64, p: reduikit.Palette)
pub fn toast<Msg>(mut v: ui.View<Msg>, key: str, title: str, detail: str, tone: BadgeTone,
                  p: reduikit.Palette, move action: Msg, action_label: str)
pub fn sheet<Msg>(
    mut v: ui.View<Msg>, key: str, title: str, p: reduikit.Palette,
    body: |mut ui.View<Msg>| -> (), move close: Msg
)
```

## Gallery app (`reduikit/gallery/src/main.blood`)

`namespace reduikit.gallery`, `pub fn main() -> u8`, `ui.run("Red UI Kit — Blood component gallery", 1040.0, 720.0, State {}, draw, on)`.
Uses `reduikit.palette(ui.tokens.Theme.Dark, state.pack)` and composes the components above
inside a `v.scroll` with a `reduikit.components.ruler` progress header and theme switcher.

## Registry format (`registry/r/{name}.json`)

```json
{
  "name": "button",
  "namespace": "reduikit.components",
  "category": "buttons",
  "files": ["src/components/button.blood"],
  "requires": ["ui", "motion"],
  "inspiredBy": ["shadcn/ui", "Untitled UI React"],
  "bloodFit": "D",
  "description": "..."
}
```
