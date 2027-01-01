---
name: reduikit
description: Build and style native Blood pkg/ui apps with Red UI Kit (212 copy-paste components, 6 palettes, zero CSS). Activate whenever a user asks to build, design, refactor, or improve UI in Blood using Red UI Kit, pkg/ui, ui.kit, reduikit.Palette, or Blood components.
license: MIT
---

# Red UI Kit — Foolproof Agent Skill (Blood `v0.0.30`)

Red UI Kit is a **copy-paste native UI library** for the **Blood programming language (`v0.0.30`)**, built on `pkg/ui` and `ui.kit`.
- **212 native components** in `namespace reduikit.components`
- **6 palettes** in `reduikit.Pack`
- **Zero CSS, zero HTML, zero JSX, zero DOM, zero runtime dependency on Red UI Kit**

---

## Golden Rule (Follow This Exact 7-Step Order)

1. **DO NOT invent component names.** Pick ONLY from the 212 components listed below (or official `pkg/ui` primitives).
2. **Choose components using the "I Need X → Use Y" table** in Section 3.
3. **Install** Red UI Kit or copy ONLY the chosen component `.blood` files with `registry/add.py`.
4. **Confirm exact parameter lists** from Section 5 below or from `https://swiftflint.github.io/reduikit/llms-full.txt` BEFORE writing code.
5. **Follow the Blood `v0.0.30` syntax rules** in Section 7 (`ui.Color.srgb`, `0u64`, `12.0`, `v.style` inside `draw`, unique sibling keys).
6. **Wire `State` → `Msg` → `draw` → `on` → `ui.run(...)`** using the copy-paste starter / app-shell patterns in Section 6.
7. **Run `blood check` and `blood lint`** (and `blood test` if Clang is available). Fix every error before finishing.

---

## 1. Install & `package.blood`

### Option A — Copy only what you need (recommended, zero runtime dep)
Requires Python 3 (zero third-party packages):
```sh
blood pkg add ui --allow-ffi --allow-callback blood_ui_live_relayout_cb
blood pkg add motion
blood pkg add ui.authority
blood pkg add ui.tokens

# Copy components from the live registry:
python3 registry/add.py --registry https://swiftflint.github.io/reduikit --out ./src button badge card tabs switch_toggle stat_card plain_grid data_grid

# List all available component names:
python3 registry/add.py --registry https://swiftflint.github.io/reduikit --list
```
`registry/add.py` **automatically copies** `tokens.blood`, `theme.blood`, `motion.blood` (and `particles.blood` when you request any `particle_*` component) alongside `components/*.blood`.

### Option B — Add the whole package
```sh
blood pkg add ui --allow-ffi --allow-callback blood_ui_live_relayout_cb
blood pkg add github:swiftflint/reduikit --branch main --allow-ffi --allow-callback blood_ui_live_relayout_cb
```

### Exact `package.blood` dependencies
```blood
Package {
    name: "my_app"
    deps: [
        Dep { name: "ui", source: .Blood, allow_ffi: true, allow_callbacks: ["blood_ui_live_relayout_cb"] }
        Dep { name: "motion", source: .Blood }
        Dep { name: "ui.authority", source: .Blood }
        Dep { name: "ui.tokens", source: .Blood }
    ]
}
```
Run `blood pkg lock` after updating `package.blood`.

---

## 2. Pick a Palette (`reduikit.Pack` & `reduikit.Palette`)

Call `reduikit.palette(theme, pack)` **once at the top of `draw`**, and pass `p` to every component:

```blood
let theme = if s.light { ui.tokens.Theme.Light } else { ui.tokens.Theme.Dark }
let p = reduikit.palette(theme, .Safelight)
```

| `reduikit.Pack` variant | Style | `bg` | `surface` | `accent` | `text` | `border_w` |
|---|---|---|---|---|---|---|
| `.Safelight` | Default dark | `#080b0f` | `#15191e` | `#e8605b` | `#dee2e7` | `1.0` |
| `.Paper` | Official light | `#ffffff` | `#ebeff4` | `#c52b30` | `#1e2227` | `1.0` |
| `.Graphite` | Cool dark (great for tools/IDEs) | `#0a0d12` | `#141a22` | `#e8605b` | `#e2e8f0` | `1.0` |
| `.Rosewood` | Warm dark | `#100c0b` | `#1c1513` | `#f0663e` | `#f0e6e0` | `1.0` |
| `.HighContrast` | Accessibility dark | `#000000` | `#0d0d0d` | `#ff6b63` | `#ffffff` | `2.0` |
| `.Midnight` | Nordic dark | `#0e1218` | `#19202a` | `#d96b8a` | `#e4e9f0` | `1.0` |

Note: `Pack.Safelight` with `ui.tokens.Theme.Light` automatically resolves to `.Paper`.

All 17 color roles + border width on `reduikit.Palette`:
- Surfaces: `p.bg`, `p.sunken`, `p.surface`, `p.raised`, `p.overlay`, `p.selected`
- Borders: `p.border`, `p.subtle`, `p.border_w` (`f32`)
- Text: `p.text`, `p.muted`, `p.faint`
- Brand / status: `p.accent`, `p.accent_soft`, `p.link`, `p.ok`, `p.warn`, `p.danger`

---

## 3. Component Picker — "I Need X → Use Y"

Use this table FIRST so you never invent non-existent components like `modal`, `navbar`, `sidebar`, `dropdown`, `spinner`, or `input`:

| What the user wants | Exact Red UI Kit component(s) to use | Notes |
|---|---|---|
| Primary / secondary / ghost / danger button | `button` | Use `ButtonSpec { kind: .Primary \| .Secondary \| .Ghost \| .Danger, size: .Sm \| .Md \| .Lg }` |
| Toolbar icon button | `icon_button` | Uses `v.system_symbol` + `ButtonSpec` |
| Delete / destructive confirmation button | `confirm_button` | Two-step arm → confirm (no modal needed!) |
| Slide-to-confirm action | `slide_to_confirm` | Good for high-stakes actions |
| Flashy hero CTA button | `shimmer_button`, `magnetic_button`, `liquid_button` | Use sparingly (1 per screen) |
| Top navigation bar | `spotlight_navbar` | Or custom `v.row` with `button` / `tabs` / `badge` |
| Left collapsible sidebar (IDE / studio / dashboard) | `collapsible_sidebar` | 60px icon rail ↔ 300px labeled sidebar |
| Bottom floating dock | `floating_dock` | Good for tool switchers / canvas apps |
| Tab switcher / view mode switcher | `tabs` | Capsule tab strip with pick closure `\|u64\| -> Msg` |
| Wizard / multi-step progress | `stepper` | Highlights active step |
| Command palette / quick launcher (`Cmd+K`) | `command_palette` | Overlay with query + selectable list |
| Modal / dialog / drawer / inspector popup | `sheet` | Bottom-edge overlay sheet with body closure + close msg |
| Accordion / FAQ / collapsible properties | `animated_accordion` | One expanded index at a time |
| File / layer / hierarchy list | `file_tree` | Great for IDEs, editors, layer panels |
| Status pill / tag / version chip | `badge` | Tones: `.Accent`, `.Neutral`, `.Ok`, `.Warn`, `.Danger`, `.Link` |
| Live online / build status dot | `status_dot` | Dot + short label in any `BadgeTone` |
| Keyboard shortcut hint (`Ctrl+S`, `Cmd+K`) | `kbd` | Monospace keycap |
| Boolean setting / toggle switch | `switch_toggle` | On/off toggle with spring knob |
| Plain single-line text input | `ui.kit` / `pkg/ui` native input | Red UI Kit does **not** ship a single-line input wrapper; use `pkg/ui` directly |
| Multiline text / code editor | `text_editor` | Backed by `ui.SharedDocument` + `ui.authority.Owner` |
| Markdown editor (Write/Split/Preview) | `markdown_editor` | Uses `ui.SharedDocument` + `tabs` |
| AI prompt / chat input box | `ai_composer` | Placeholder + model pill + gated send button |
| Standard panel / section container | `card` | Hairline surface with title, subtitle, and body closure |
| Highlighted / featured card | `spotlight_card`, `glow_border`, `border_beam` | Use `border_beam` or `glow_border` for active/hero focus |
| Bento dashboard grid | `bento_grid` or `widget_grid` | `widget_grid` supports drag-to-rearrange |
| KPI / metric number card | `stat_card` (or `number_ticker` + `sparkline`) | `stat_card` shows value + delta + positive/negative tone |
| Plain selectable table | `plain_grid` | Takes `headers: [str]`, `rows: Vec<Vec<str>>`, `pick: \|u64\| -> Msg` |
| Interactive typed data grid | `data_grid` | Controlled search, compound typed filters, stable sort, pagination, selection, basic editing, column chooser/pinning/auto-size, resize/reorder/visibility, CSV, and responsive scrolling |
| Small line chart / trend | `sparkline` | Canvas sparkline within the 256-stroke budget |
| Notification / feedback toast | `toast` or `toast_stack` | Single actionable toast or layered stack |
| Empty state (no files, no search results) | `empty_state` | Title + detail + action button |
| Progress bar | `progress_bar` | `progress: f32` in `0.0..1.0` |
| Loading placeholder / spinner | `skeleton`, `kinetic_loader`, `pulse_rings`, `equaliser` | Red UI Kit has no `spinner` — use `kinetic_loader` or `skeleton` |
| Code snippet display | `code_block` | Monospace surface with language pill + copy msg |
| Code diff viewer | `code_diff` | Dual gutters + green/red bands |
| Terminal / logs panel | `terminal_window` | Traffic-light chrome + lines |
| Calendar / date strip | `calendar_grid` | Horizontal day strip + selected day |
| Hero / visual centerpiece (particles) | `particle_scene` | 5 morphing shapes: `0` blood drop, `1` cube, `2` sphere, `3` heart, `4` torus |
| Creative / image-editor tool (e.g. Photoshop-like app) | `spotlight_navbar` + `collapsible_sidebar` + `file_tree` (layers) + `icon_button` (tools) + `ruler` (canvas guides) + `tabs` + `status_dot` + `kbd` + `toast` | Pair with a central `v.canvas` workspace; use `.Graphite` or `.Safelight` |

---

## 4. Complete Catalog (All 212 Components)

All live in `namespace reduikit.components`.
`D` = Direct `pkg/ui` layout (lightweight, best default for real apps).
`A` = Adapted with `v.canvas` or spring motion (best for highlights/heroes/visual polish).

- **Badges (1):** `badge` (`D`)
- **Blocks (9):** `footer_four_grids` (`D`), `collapsible_sidebar` (`A`), `widget_grid` (`A`), `calendar_grid` (`A`), `terminal_window` (`D`), `hero_section` (`D`), `pricing_section` (`D`), `faq_section` (`D`), `footer_section` (`D`)
- **Buttons (12):** `button` (`D`), `shimmer_button` (`A`), `confirm_button` (`D`), `icon_button` (`D`), `magnetic_button` (`A`), `liquid_button` (`A`), `specular_button` (`A`), `fuse_button` (`A`), `pulse_heart` (`A`), `sling_button` (`A`), `fold_send` (`A`), `hold_button` (`A`)
- **Data (19):** `donut_chart` (`A`), `radial_bars` (`A`), `needle_gauge` (`A`), `pulse_line` (`A`), `live_signal` (`A`), `candle_chart` (`A`), `stream_chart` (`A`), `ring_gauge` (`A`), `area_chart` (`A`), `bar_chart` (`D`), `heat_calendar` (`D`), `usage_meter` (`D`), `detail_list` (`D`), `plain_grid` (`D`), `data_table` (`D`), `data_grid` (`D`), `stat_card` (`D`), `sparkline` (`A`), `slosh_gauge` (`A`)
- **Loaders (9):** `drop_loader` (`A`), `orbit_loader` (`A`), `wave_bars` (`A`), `cube_loader` (`A`), `infinity_loader` (`A`), `hourglass` (`A`), `grid_ripple` (`A`), `clock_sweep` (`A`), `drop_chain` (`A`)
- **3D (10):** `wire_globe` (`A`), `spin_cube` (`A`), `cube_stack` (`A`), `dna_helix` (`A`), `gyro_rings` (`A`), `gem_spin` (`A`), `coin_flip` (`A`), `ring_tunnel` (`A`), `solar_orbit` (`A`), `card_spin` (`A`)
- **Backdrops (9):** `blood_rain` (`A`), `star_warp` (`A`), `wave_floor` (`A`), `ember_rise` (`A`), `link_field` (`A`), `vortex` (`A`), `ribbon_flow` (`A`), `pendulum_wave` (`A`), `bloom_dial` (`A`)
- **Display (23):** `avatar_group` (`D`), `marquee` (`A`), `number_ticker` (`A`), `flip_words` (`A`), `code_block` (`D`), `ascii_glitch_ripple` (`A`), `animated_beam` (`A`), `typing_animation` (`A`), `animated_list` (`A`), `sparkles_text` (`A`), `ascii_art` (`A`), `text_hover_effect` (`A`), `container_text_flip` (`A`), `backlight` (`A`), `dither_grid` (`A`), `particle_field` (`A`), `code_diff` (`D`), `counter` (`A`), `key_reveal` (`A`), `split_flap_board` (`D`), `photo_dither` (`D`), `hypnotic_pattern` (`D`), `meta_balls` (`W`)
- **Feedback (20):** `liquid_fill` (`A`), `success_check` (`A`), `confetti_burst` (`A`), `signal_rings` (`A`), `beating_drop` (`A`), `charge_cell` (`A`), `countdown_ring` (`A`), `timeline` (`D`), `alert_banner` (`D`), `chat_bubble` (`D`), `equaliser` (`A`), `skeleton` (`D`), `toast` (`D`), `kinetic_loader` (`A`), `toast_stack` (`A`), `pulse_rings` (`A`), `empty_state` (`D`), `status_mark` (`A`), `call_chip` (`A`), `warm_tooltip` (`A`)
- **Indicators (2):** `status_dot` (`D`), `progress_bar` (`D`)
- **Inputs (15):** `drop_rating` (`D`), `pin_code` (`D`), `choice_cards` (`D`), `tag_list` (`D`), `quantity_stepper` (`D`), `switch_toggle` (`D`), `ai_composer` (`A`), `slide_to_confirm` (`A`), `text_editor` (`D`), `markdown_editor` (`D`), `elastic_slider` (`A`), `rubber_segment` (`A`), `scrub_field` (`A`), `glide_select` (`A`), `spring_check` (`A`)
- **Inputs & AI (4):** `agent_state_orb` (`A`), `crystal_prompt` (`A`), `agent_face` (`A`), `agent_trace` (`A`)
- **Keyboard (1):** `mechanical_keyboard` (`A`)
- **Navigation (18):** `pagination` (`D`), `breadcrumb` (`D`), `menu_list` (`D`), `ruler` (`A`), `tabs` (`D`), `stepper` (`D`), `floating_dock` (`A`), `spotlight_navbar` (`A`), `animated_accordion` (`A`), `file_tree` (`D`), `highlight_grid` (`A`), `hover_reveal_list` (`A`), `circle_menu` (`A`), `pill_nav` (`A`), `card_nav` (`A`), `staggered_menu` (`A`), `line_sidebar` (`A`), `gooey_menu` (`A`)
- **Overlays (2):** `command_palette` (`D`), `sheet` (`D`)
- **Particles (7):** `particle_scene` (`A`), `particle_glyph` (`A` — 3D blood drop), `particle_cube` (`A`), `particle_sphere` (`A`), `particle_heart` (`A`), `particle_torus` (`A`), `dot_sphere_orb` (`W`)
- **Shaders (30):** `ghost_fibers` (`W`), `balatro` (`W`), `ferrofluid` (`W`), `galaxy` (`W`), `molten_metal` (`W`), `liquid_chrome` (`W`), `topography` (`W`), `crt_warp` (`W`), `holo_mosaic` (`W`), `radar` (`W`), `light_rays` (`W`), `light_tunnel` (`W`), `prismatic_burst` (`W`), `light_pillar` (`W`), `liquid_ether` (`W`), `prism` (`W`), `iridescence` (`W`), `silk` (`W`), `lightning` (`W`), `plasma_wave` (`W`), `magic_rings` (`W`), `dark_veil` (`W`), `grid_scan` (`W`), `acid_squares` (`W`), `heatwave` (`W`), `sliced_waves` (`W`), `pixel_blast` (`W`), `flux_lines` (`W`), `splash_cursor` (`W`), `aurora` (`W`)
- **Surfaces (20):** `card` (`D`), `spotlight_card` (`A`), `glow_border` (`A`), `bento_grid` (`A`), `tilt_card` (`A`), `cards_block` (`D`), `comet_card` (`A`), `draggable_card` (`A`), `magic_card` (`A`), `glass_folder_cards` (`A`), `folder_stack` (`A`), `border_beam` (`A`), `pixel_card` (`A`), `profile_card` (`A`), `bounce_cards` (`A`), `decay_card` (`W`), `border_glow` (`A`), `sticker_peel` (`A`), `fluted_glass` (`W`), `electric_border` (`A`)
- **Typography (1):** `kbd` (`D`)

---

## 5. Exact Signatures — Core Workhorse Components

Copy these verbatim (do NOT change parameter order, types, or `mut` / `move` modifiers):

```blood
// Badges & Indicators
@derive(Copy, Eq) pub enum BadgeTone { Accent, Neutral, Ok, Warn, Danger, Link }
pub fn badge<Msg>(mut v: ui.View<Msg>, key: str, label: str, tone: BadgeTone, p: reduikit.Palette)
pub fn status_dot<Msg>(mut v: ui.View<Msg>, key: str, label: str, tone: BadgeTone, p: reduikit.Palette)
pub fn progress_bar<Msg>(mut v: ui.View<Msg>, key: str, progress: f32, label: str, p: reduikit.Palette)
pub fn kbd<Msg>(mut v: ui.View<Msg>, key: str, label: str, p: reduikit.Palette)

// Buttons
@derive(Copy, Eq) pub enum ButtonKind { Primary, Secondary, Ghost, Danger }
@derive(Copy, Eq) pub enum ButtonSize { Sm, Md, Lg }
pub struct ButtonSpec { kind: ButtonKind = .Secondary size: ButtonSize = .Md disabled: bool = false fill: bool = false radius: f32 = 6.0 }
pub fn button<Msg>(mut v: ui.View<Msg>, key: str, label: str, spec: ButtonSpec, p: reduikit.Palette, move msg: Msg)
pub fn icon_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, symbol: str, spec: ButtonSpec, p: reduikit.Palette, move msg: Msg)
pub fn confirm_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, armed: bool, p: reduikit.Palette, move arm: Msg, move confirm: Msg)

// Containers & Navigation
pub fn card<Msg>(mut v: ui.View<Msg>, key: str, title: str, subtitle: str, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())
pub fn tabs<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], selected: u64, width: f32, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn collapsible_sidebar<Msg>(mut v: ui.View<Msg>, key: str, items: [str], active: u64, expanded: bool, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn spotlight_navbar<Msg>(mut v: ui.View<Msg>, key: str, brand: str, labels: [str], active: u64, width: f32, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn file_tree<Msg>(mut v: ui.View<Msg>, key: str, paths: [str], selected: u64, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn ruler<Msg>(mut v: ui.View<Msg>, key: str, progress: f32, ticks: u64, p: reduikit.Palette)

// Controls & Feedback
pub fn switch_toggle<Msg>(mut v: ui.View<Msg>, key: str, label: str, on: bool, p: reduikit.Palette, move msg: Msg)
pub fn stat_card<Msg>(mut v: ui.View<Msg>, key: str, label: str, value: str, delta: str, positive: bool, p: reduikit.Palette)
pub fn plain_grid<Msg>(mut v: ui.View<Msg>, key: str, headers: [str], rows: Vec<Vec<str>>, selected: u64, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn data_grid<Msg>(mut v: ui.View<Msg>, key: str, columns: [DataGridColumn], rows: Vec<DataGridRow>, state: DataGridState, p: reduikit.Palette, on_action: |DataGridAction| -> Msg)
pub fn sparkline<Msg>(mut v: ui.View<Msg>, key: str, values: [f32], w: f32, h: f32, p: reduikit.Palette)
pub fn skeleton<Msg>(mut v: ui.View<Msg>, key: str, w: f32, h: f32, p: reduikit.Palette)
pub fn toast<Msg>(mut v: ui.View<Msg>, key: str, title: str, detail: str, tone: BadgeTone, p: reduikit.Palette, move action: Msg, action_label: str)
pub fn empty_state<Msg>(mut v: ui.View<Msg>, key: str, title: str, detail: str, p: reduikit.Palette, move action: Msg, action_label: str)

// Overlays & Editors
pub fn command_palette<Msg>(mut v: ui.View<Msg>, key: str, query: str, items: [str], selected: u64, p: reduikit.Palette, pick: |u64| -> Msg, move close: Msg)
pub fn sheet<Msg>(mut v: ui.View<Msg>, key: str, title: str, p: reduikit.Palette, body: |mut ui.View<Msg>| -> (), move close: Msg)
pub struct TextEditorConfig { pub title: str, pub height: f32, pub mono: bool, pub show_stats: bool, pub read_only: bool }
pub fn text_editor<Msg>(mut v: ui.View<Msg>, key: str, label: str, doc: ui.SharedDocument, owner: ui.authority.Owner, text: str, cfg: TextEditorConfig, p: reduikit.Palette, on_edit: (move ui.EditorChange) -> Msg)
```

For any component NOT listed above, fetch its **exact** signature before calling it:
- Single file with all 212 signatures: `https://swiftflint.github.io/reduikit/llms-full.txt`
- Per-component manifest: `https://swiftflint.github.io/reduikit/registry/r/{name}.json`

---

## 6. Copy-Paste Patterns (Blood `v0.0.30`)

### Pattern A — Minimal Working App
```blood
namespace my_app

struct State {
    tab: u64 = 0
    clicks: u64 = 0
    light: bool = false
}

@derive(Eq) enum Msg {
    Tab(u64), Clicked, ToggleTheme
}

fn draw(s: State, mut v: ui.View<Msg>) {
    let theme = if s.light { ui.tokens.Theme.Light } else { ui.tokens.Theme.Dark }
    let p = reduikit.palette(theme, .Safelight)
    let primary = reduikit.components.ButtonSpec { kind: .Primary, size: .Md }
    let secondary = reduikit.components.ButtonSpec { kind: .Secondary, size: .Md }
    let root_style = v.style(ui.Style { bg: .Some(p.bg), pad: ui.Insets.all(24.0) })
    let title_style = v.style(ui.Style { font: ui.Font.sized(20.0, ui.FACE_SEMIBOLD), color: .Some(p.text) })
    let muted_style = v.style(ui.Style { font: ui.Font.sized(13.0, ui.FACE_REGULAR), color: .Some(p.muted) })

    v.col("root", ui.Box { w: .Fill, h: .Fill, gap: 16.0, style: root_style }) { mut v =>
        v.row("header", ui.Box { align: .Center, gap: 12.0 }) { mut v =>
            v.text("title", "My Blood App", title_style)
            reduikit.components.badge(mut v, "ver", "v0.0.30", .Accent, p)
            v.space()
            reduikit.components.tabs(mut v, "tabs", ["Overview", "Settings"], s.tab, 260.0, p, |i| Msg.Tab(i))
            reduikit.components.button(mut v, "mode", if s.light { "Dark" } else { "Light" }, secondary, p, .ToggleTheme)
        }
        reduikit.components.card(mut v, "main", "Ready", "Styled with Red UI Kit tokens", p) { mut v =>
            v.text("count", "Clicks: ${s.clicks}", muted_style)
            reduikit.components.button(mut v, "inc", "Increment", primary, p, .Clicked)
        }
    }
}

fn on(mut s: State, move msg: Msg, move cmds: ui.Cmds<Msg>) -> ui.Cmds<Msg> {
    match msg {
        .Tab(i) => s.tab = i
        .Clicked => s.clicks += 1u64
        .ToggleTheme => s.light = !s.light
    }
    move cmds
}

pub fn main() -> u8 {
    provide { ui.WindowHost } { ui.run("My Blood App", 960.0, 640.0, State {}, draw, on) }
}
```

### Pattern B — Dashboard / Studio Shell (Sidebar + Header + KPIs + Overlays)
Use this whenever a user asks for a **real app**, **dashboard**, or **creative tool**:
```blood
fn draw_shell(s: State, mut v: ui.View<Msg>) {
    let p = reduikit.palette(ui.tokens.Theme.Dark, .Graphite)
    let root_style = v.style(ui.Style { bg: .Some(p.bg) })
    let body_style = v.style(ui.Style { bg: .Some(p.bg), pad: ui.Insets.all(20.0) })
    let primary = reduikit.components.ButtonSpec { kind: .Primary, size: .Sm }

    v.row("shell", ui.Box { w: .Fill, h: .Fill, style: root_style }) { mut v =>
        reduikit.components.collapsible_sidebar(
            mut v, "side", ["Workspace", "Assets", "Layers", "Settings"],
            s.nav, s.sidebar_open, p, |i| Msg.PickNav(i)
        )
        v.col("main_col", ui.Box { w: .Fill, h: .Fill, gap: 16.0, style: body_style }) { mut v =>
            v.row("topbar", ui.Box { w: .Fill, align: .Center, gap: 10.0 }) { mut v =>
                reduikit.components.status_dot(mut v, "live", "Ready", .Ok, p)
                v.space()
                reduikit.components.kbd(mut v, "cmd_hint", "Ctrl+K", p)
                reduikit.components.button(mut v, "export", "Export", primary, p, .Export)
            }
            if s.nav == 0u64 {
                v.row("kpis", ui.Box { w: .Fill, gap: 12.0 }) { mut v =>
                    reduikit.components.stat_card(mut v, "k1", "Layers", "12", "+2", true, p)
                    reduikit.components.stat_card(mut v, "k2", "Zoom", "100%", "1:1", true, p)
                }
            } else {
                reduikit.components.file_tree(mut v, "tree", ["doc/bg.png", "doc/fg.png", "doc/mask.png"], s.selected, p, |i| Msg.PickLayer(i))
            }
        }
    }
    if s.cmd_open {
        reduikit.components.command_palette(mut v, "cmd", s.query, ["New Layer", "Export PNG", "Toggle Grid"], s.cmd_sel, p, |i| Msg.RunCmd(i), .CloseCmd)
    }
}
```

---

## 7. Critical Blood `v0.0.30` & `pkg/ui` Rules (Anti-Mistake Table)

| Mistake agents make | Exact fix |
|---|---|
| Writing CSS, HTML, Tailwind, JSX, or `import ...` | Pure Blood only. Use full namespaces: `ui.*`, `ui.tokens.*`, `reduikit.*`, `reduikit.components.*`, `std.*`. |
| Calling `ui.Color.rgb(...)` or `ui.Color.rgba(...)` | Those **do not exist**. Use `ui.Color.srgb(r, g, b, a)` (`u8` RGB, `f32` alpha) or `ui.Color.from_rgb(0xrrggbbu32, a)`. |
| Mixing `0` with `u64` or `12` with `f32` | Write explicit suffixes/decimals: `0u64`, `1u64`, `12.0`, `24.0`. |
| Passing box/closure to `v.button(...)` | `v.button(key, label, move msg)` takes **only 3 args**. For custom clickable boxes, use `v.col(key, box) { mut v => v.on_click(move msg); ... }` or `v.button_box(...)`. |
| Caching `ui.StyleId` in `State` or a global | Always call `v.style(ui.Style { ... })` **inside `draw`**. |
| Duplicate or dynamic widget keys | Every sibling MUST have a unique, stable `str` key. In loops use `v.row_ix(i, ...)`. |
| Calling `v.scope_id().child("x")` outside container | Call it **inside** the parent container closure so `focus_for` resolves the real node ID. |
| Exceeding `v.canvas` limits | Keep every `v.canvas` under **`256` strokes / `128` triangles**. Split heavy drawings across multiple canvases. |
| Building a multiline editor from scratch | Use `reduikit.components.text_editor` or `markdown_editor` backed by `ui.SharedDocument` + `View.editor` (`ui.EditorSpec`); apply `EditorChange` in the host via `doc.apply_change(change)`. |
| Hardcoding raw hex colors everywhere | Use `p.bg`, `p.surface`, `p.raised`, `p.border`, `p.text`, `p.muted`, `p.accent`, `p.ok`, `p.warn`, `p.danger` from `reduikit.palette(...)`. |
| Forgetting `provide { ui.WindowHost }` | Wrap `ui.run(...)` inside `provide { ui.WindowHost } { ui.run(...) }`. |
| Passing `msg` without `move` in `fn on` | Signature is `fn on(mut s: State, move msg: Msg, move cmds: ui.Cmds<Msg>) -> ui.Cmds<Msg>` and return `move cmds`. |
| Calling `Red UI Kit` components with wrong count of args | Every `reduikit.components.*` fn takes `(mut v: ui.View<Msg>, key: str, ..., p: reduikit.Palette, ...)`. Double-check Section 5 or `llms-full.txt`. |

### Visual Taste Rules (Make Apps Actually Look Good)
- **Pick 1 palette** and stick to it everywhere (`.Safelight` for bold dark apps, `.Graphite` for productivity/editor tools, `.Paper` for light apps).
- **Use consistent spacing:** outer window padding `20.0–24.0`, section gaps `16.0`, inline row gaps `8.0–12.0`.
- **Use `D` (direct) components for structure** (`card`, `tabs`, `button`, `badge`, `plain_grid`, `data_grid`, `file_tree`, `stat_card`) and **at most 1–2 `A` (animated/canvas) hero accents per screen** (`particle_scene`, `border_beam`, `shimmer_button`).
- **Always handle visual states:** show `empty_state` when lists are empty, `skeleton` / `kinetic_loader` while loading, `status_dot` for live status, and `confirm_button` for destructive actions.

---

## 8. Verify Before Finishing

1. Run:
   ```sh
   blood pkg lock
   blood check
   blood lint
   ```
2. If Clang + native toolchain are installed, also run:
   ```sh
   blood test
   ```
   *(On Windows, `pkg/ui`'s native D3D12 window backend is still experimental — `blood check` and `blood lint` are the reliable baseline checks.)*
3. Quick final checklist:
   - [ ] Zero invented component names (all match Section 4 / `llms-full.txt`)
   - [ ] All colors come from `reduikit.Palette` (`p.*`) — no CSS or `Color.rgb`
   - [ ] Every sibling key is unique and frame-stable
   - [ ] `u64` / `f32` literals match exact types
   - [ ] `blood check` passed cleanly
