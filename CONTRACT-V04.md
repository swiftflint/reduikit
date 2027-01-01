# Red UI Kit v0.4 — standout & specific-case components contract

Reference-driven expansion: Aceternity UI, Magic UI, and 21st.dev showpieces. All files declare
`namespace reduikit.components`, take `p: reduikit.Palette`, and use ONLY verified v0.0.23 API
(`API-CONTRACT.md` + str API in `CONTRACT-V03.md`). No WebGL, CSS-3D, or shader dependencies —
every effect is translated into native `pkg/ui` layout layers, `animate: true`, `scale`, `opacity`,
`fade_enter: true`, and `v.stack` + `v.spacer`.

## Exact signatures (22 new → 68 total)

```blood
pub fn tilt_card<Msg>(mut v: ui.View<Msg>, key: str, title: str, subtitle: str, tilt: u64, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())
pub fn ascii_art<Msg>(mut v: ui.View<Msg>, key: str, rows: [str], tick: u64, p: reduikit.Palette)
pub fn cards_block<Msg>(mut v: ui.View<Msg>, key: str, titles: [str], bodies: [str], p: reduikit.Palette)
pub fn text_hover_effect<Msg>(mut v: ui.View<Msg>, key: str, text: str, hover_index: u64, p: reduikit.Palette)
pub fn comet_card<Msg>(mut v: ui.View<Msg>, key: str, title: str, tick: u64, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())
pub fn container_text_flip<Msg>(mut v: ui.View<Msg>, key: str, front: str, back: str, progress: f32, p: reduikit.Palette)
pub fn draggable_card<Msg>(mut v: ui.View<Msg>, key: str, title: str, dx: f32, dy: f32, p: reduikit.Palette)
pub fn footer_four_grids<Msg>(mut v: ui.View<Msg>, key: str, brand: str, groups: [str], links: [str], p: reduikit.Palette)
pub fn backlight<Msg>(mut v: ui.View<Msg>, key: str, label: str, intensity: f32, p: reduikit.Palette)
pub fn dither_grid<Msg>(mut v: ui.View<Msg>, key: str, cols: u64, rows: u64, tick: u64, p: reduikit.Palette)
pub fn particle_field<Msg>(mut v: ui.View<Msg>, key: str, count: u64, tick: u64, p: reduikit.Palette)
pub fn magic_card<Msg>(mut v: ui.View<Msg>, key: str, title: str, glow_x: f32, glow_y: f32, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())
pub fn glass_folder_cards<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], active: u64, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn collapsible_sidebar<Msg>(mut v: ui.View<Msg>, key: str, items: [str], active: u64, expanded: bool, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn widget_grid<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], dragged: u64, dx: f32, dy: f32, p: reduikit.Palette)
pub fn calendar_grid<Msg>(mut v: ui.View<Msg>, key: str, month: str, days: u64, selected: u64, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn folder_stack<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], active: u64, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn border_beam<Msg>(mut v: ui.View<Msg>, key: str, title: str, phase: f32, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())
pub fn circle_menu<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], active: u64, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn terminal_window<Msg>(mut v: ui.View<Msg>, key: str, lines: [str], p: reduikit.Palette)
pub fn code_diff<Msg>(mut v: ui.View<Msg>, key: str, lines: [str], p: reduikit.Palette)
pub fn empty_state<Msg>(mut v: ui.View<Msg>, key: str, title: str, detail: str, p: reduikit.Palette, move action: Msg, action_label: str)
```

## Reference map & faithful semantics (rebuilt from real reference sources)

All 22 components were rebuilt from actual Aceternity/Magic UI registry TSX source, the `border-beam`
npm package source, and 21st.dev published component contracts. Native `.blood` code preserves exact
signatures and models each reference's real structure and state with `pkg/ui` layout layers, `animate: true`,
`scale`, `opacity`, `shadow_*` and `v.canvas` — no CSS3D or WebGL inside Blood.

| Component | Reference | Real behavior modeled natively |
|---|---|---|
| `tilt_card` | Aceternity 3D Card Effect | Layered depth plates (title/art/buttons) lifting on `tilt` with spring scale + glare |
| `ascii_art` | Aceternity ASCII Art | Monospace luminance charset art with tick-driven matrix/typewriter reveal + built-in pattern fallback |
| `cards_block` | Aceternity Cards blocks | Scenic media cards with layered backdrop, avatar/meta row, bottom-aligned copy |
| `text_hover_effect` | Aceternity Text Hover Effect | Display glyphs with rainbow gradient palette and proximity reveal around `hover_index` |
| `comet_card` | Aceternity Comet Card | Deep soft shadows, depth/translate plate offset and pointer-following specular glare (not streaks) |
| `container_text_flip` | Aceternity Container Text Flip | Dark gradient pill with spring width and per-letter fade/scale word cycling by `progress` |
| `draggable_card` | Aceternity Draggable Card | Polaroid frame with scenic canvas art offset by clamped `dx`/`dy` with spring settle |
| `footer_four_grids` | Aceternity Simple Footer With Four Grids | Brand/tagline column + four link columns + divider hairline + copyright bar |
| `backlight` | Magic UI Backlight | Large blurred accent/ambient halo plate behind crisp media card scaled by `intensity` |
| `dither_grid` | Magic UI Dither | Bayer-thresholded animated horizon/glow field rendered as ordered dot grid (<=256 cells) |
| `particle_field` | Magic UI Floating 3D Particles | Perspective-scaled glowing particles on polar orbits via sin/cos projection |
| `magic_card` | Magic UI Magic Card | Cursor-following border tint and interior radial wash at `(glow_x, glow_y)` (not edge capsule) |
| `glass_folder_cards` | 21st.dev Glass Folder Cards | Folder back/tab/glass front panels with open folder fanning clickable file sheets |
| `collapsible_sidebar` | Aceternity Sidebar (21st.dev) | 60↔300 proportional rail expanding on `expanded` beside 4+2 dashboard skeleton panels |
| `widget_grid` | 21st.dev Draggable Widget Grid | Metric widget bento with lifted `dragged` card offset by `dx`/`dy` and neighbor reflow |
| `calendar_grid` | 21st.dev Glass Calendar | Glass-style panel over colorful backdrop with horizontal scrolling window of day pills and selected pill |
| `folder_stack` | 21st.dev 3D Folder | Back panel + tab + rising fanned project cards + front panel layers for open/closed folder |
| `border_beam` | 21st.dev Border Beam | Multi-layer core/trail/bloom light segment orbiting all four edges by `phase` |
| `circle_menu` | 21st.dev Circle Menu | Central trigger hub + circular-arranged satellite buttons at unit-circle offsets |
| `terminal_window` | macOS terminal | Terminal chrome bar + prompt-tinted monospaced lines |
| `code_diff` | Code diff block | Gutter line numbers + ok/danger row bands |
| `empty_state` | Empty state | Icon plate, title/detail copy and action `button_box` emitting `action` |
