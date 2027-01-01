<div align="center">

<a href="https://swiftflint.github.io/reduikit/site/"><img src="site/og-image.png" alt="Red UI Kit, animated UI components for the Blood programming language" width="100%"></a>

# Red UI Kit

### The UI kit for the Blood programming language

212 native, animated components for building desktop and web apps in [Blood](https://blood-lang.org).<br>
Copy the ones you need and own the code.

[![Blood v0.0.30](https://img.shields.io/badge/Blood-v0.0.30-c4000f?style=for-the-badge&labelColor=33070f)](https://github.com/anomalyco/blood/releases/tag/v0.0.30)
[![212 components](https://img.shields.io/badge/components-212-c4000f?style=for-the-badge&labelColor=33070f)](https://swiftflint.github.io/reduikit/site/#/components)
[![6 palettes](https://img.shields.io/badge/palettes-6-ffb020?style=for-the-badge&labelColor=33070f)](#pick-a-palette)
[![MIT License](https://img.shields.io/badge/license-MIT-4aa8f0?style=for-the-badge&labelColor=33070f)](LICENSE)

**[See every component live](https://swiftflint.github.io/reduikit/site/)** &nbsp; | &nbsp; **[Get started](#get-started)** &nbsp; | &nbsp; **[Browse the list](#all-212-components)** &nbsp; | &nbsp; **[Questions](#questions)**

<img src="docs/images/animated.gif" alt="Animated Blood UI components: a turning gem, a wire globe, a beating drop, stacked cubes, a DNA helix, orbiting planets, a donut chart and gyroscope rings" width="100%">

</div>

## What is Red UI Kit?

Red UI Kit is a free, open-source component library for the **Blood programming language**. It gives you the buttons, forms, menus, charts, tables, loaders, 3D shapes and page sections an app needs, already designed to work together.

Each component is one Blood function. You call it inside your `draw` function, pass it your data and a palette, and it draws itself with Blood's own `pkg/ui`. There is no CSS, no JavaScript and no web view in your app.

| | |
|---|---|
| **Made to move** | 42 loaders, gauges, charts, backdrops and 3D shapes run from a simple clock. Many more respond as you hover, drag and press. |
| **Yours to change** | Add the whole kit as a package, or copy single components into your project and edit them freely. |
| **One palette value** | Change one argument and every component follows, in dark, light or high contrast. |
| **Desktop first** | Drawn on the graphics card by Blood's UI package. Blood apps can also run in a browser through `ui.web`. |
| **Ready for coding agents** | Ships `llms.txt`, a full signature reference and an installable skill. |

## Get started

You need **Blood v0.0.30**. Get it from [blood-lang.org](https://blood-lang.org) or the [Blood releases page](https://github.com/anomalyco/blood/releases), then check it with `blood -V`.

### 1. Make an app and add the kit

```sh
blood new my_app
cd my_app
blood pkg add ui --allow-ffi --allow-callback blood_ui_live_relayout_cb
blood pkg add ui.tokens
blood pkg add github:swiftflint/reduikit --branch main --allow-ffi --allow-callback blood_ui_live_relayout_cb
```

Keep that order. The two `--allow` flags are Blood asking your permission for the system window and graphics code inside its own `ui` package.

### 2. Write your first screen

Replace everything in `main.blood` with this:

```blood
namespace my_app

struct State {
    tab: u64 = 0
    clicks: u64 = 0
    seconds: f32 = 0.6
    playing: bool = false
}

@derive(Copy, Eq) enum Msg { Tab(u64), Clicked, Play, Tick }

fn draw(s: State, mut v: ui.View<Msg>) {
    let p = reduikit.palette(ui.tokens.Theme.Light, .Paper)
    let page = v.style(ui.Style { bg: .Some(p.bg), pad: ui.Insets.all(28.0) })
    let words = v.style(ui.Style { font: ui.Font.sized(16.0, ui.FACE_MEDIUM), color: .Some(p.text) })
    let big = reduikit.components.ButtonSpec { kind: .Primary, size: .Lg }

    v.col("page", ui.Box { w: .Fill, h: .Fill, gap: 20.0, style: page }) { mut v =>
        reduikit.components.tabs(mut v, "tabs", ["Overview", "Settings"], s.tab, 280.0, p, |i| Msg.Tab(i))
        reduikit.components.gem_spin(mut v, "gem", s.seconds, 220.0, p)
        v.text("count", "Clicked ${s.clicks} times", words)
        v.row("actions", ui.Box { gap: 12.0 }) { mut v =>
            reduikit.components.button(mut v, "add", "Click me", big, p, .Clicked)
            reduikit.components.button(mut v, "play", if s.playing { "Pause" } else { "Play" }, big, p, .Play)
        }
    }
}

fn on(mut s: State, move msg: Msg, move cmds: ui.Cmds<Msg>) -> ui.Cmds<Msg> {
    match msg {
        .Tab(i) => { s.tab = i }
        .Clicked => { s.clicks += 1u64 }
        .Play => {
            s.playing = !s.playing
            if s.playing { cmds.after(std.time.millis(16), .Tick) }
        }
        .Tick => {
            if s.playing {
                s.seconds += 0.016
                cmds.after(std.time.millis(16), .Tick)
            }
        }
    }
    move cmds
}

pub fn main() -> u8 {
    provide { ui.WindowHost } { ui.run("My Blood app", 720.0, 520.0, State {}, draw, on) }
}
```

### 3. Run it

```sh
blood run
```

<img src="docs/images/starter-app.png" alt="A Blood desktop app built with Red UI Kit: tabs, a spinning red gem and two buttons" width="70%">

Press **Play** and the gem turns. That is a complete Blood app with tabs, a 3D shape, state and buttons.

## How to use the components

### The pattern

Almost every component reads the same way:

```blood
reduikit.components.stat_card(mut v, "donors", "Donors today", "128", "+12%", true, p)
//                            view   key       your data ...                    palette
```

- **`v`** is the view you are drawing into.
- **The key** is a short name that stays the same between frames and is unique among its neighbours.
- **Your data** comes next. Components never keep it for you: your `State` is the only source.
- **`p`** is the palette.
- **Messages**, where a component needs them, come last. Blood sends them to your `on` function when someone presses or picks something.

Every component page on the [live site](https://swiftflint.github.io/reduikit/site/#/components) shows its exact signature and a copyable example.

### Animate something

Animated components take the time in seconds and draw that moment. Keep the time in your state, add to it on a tick, and pass it in, as the starter app does:

```blood
reduikit.components.drop_loader(mut v, "loading", s.seconds, 120.0, p)
reduikit.components.beating_drop(mut v, "heart", s.seconds, 130.0, p)
```

To pause, stop sending ticks. To slow down, add less time per tick.

### Pick a palette

```blood
let p = reduikit.palette(ui.tokens.Theme.Dark, .Safelight)
```

| Pack | Mode | Background | Accent | Best for |
|---|---|---|---|---|
| `Safelight` | Dark | `#0d0002` | `#d00a17` | Blood red on near-black. The default. |
| `Paper` | Light | `#fff7f6` | `#c4000f` | Rose-tinted daylight with cherry ink. |
| `Graphite` | Dark | `#17181a` | `#d8141f` | Neutral grey for dense developer tools. |
| `Rosewood` | Dark | `#21120d` | `#cf2a18` | Warm brown with a fired-orange red. |
| `HighContrast` | Dark | `#000000` | `#ff3b3b` | Black, white and 2pt outlines for accessibility. |
| `Midnight` | Dark | `#0d1230` | `#d61440` | Deep indigo with a coral red. |

### Copy only what you need

If you would rather keep the source in your own project, this script copies the components you name and the files they rely on. It needs Python 3 and nothing else.

```sh
git clone https://github.com/swiftflint/reduikit
python reduikit/registry/add.py --registry ./reduikit --out ./src button tabs gem_spin
```

Run `python reduikit/registry/add.py --registry ./reduikit --list` to see every name.

<details>
<summary><b>Text and Markdown editors</b></summary>
<br>

For multiline editing, `text_editor` and `markdown_editor` bind directly to Blood's authoritative `ui.SharedDocument` and `View.editor` (`ui.EditorSpec`). Both take an `on_edit` callback that receives `ui.EditorChange` values; apply them in your host with `doc.apply_change(change)`:

```blood
reduikit.components.text_editor(
    mut v, "notes", "Notes",
    s.doc, s.pane, s.text,
    reduikit.components.TextEditorConfig.default(),
    p,
    .Edited
)
```

</details>

<details>
<summary><b>The data grid: sorting, filters, editing and CSV export</b></summary>
<br>

For dense application data, `data_grid` accepts typed cells and caller-owned state. The host
maps `DataGridAction` into its message type and applies a validated `.CommitEdit` to its source
rows. The component keeps search, compound typed filters, stable sorting, paging, selection,
basic editing, column chooser/pinning/auto-size, resize/reorder/visibility, CSV export, and responsive scrolling consistent.

```blood
let columns = [
    reduikit.components.DataGridColumn {
        id: "name", label: "Name", width: 180.0, editable: true
    }
    reduikit.components.DataGridColumn {
        id: "status", label: "Status", width: 120.0
    }
]

reduikit.components.data_grid(
    mut v, "records", columns, s.rows, s.grid, p,
    |action| Msg.Grid(action.clone())
)
```

</details>

## All 212 components

Each name opens a live preview with its code.

<details>
<summary><b>Loaders</b> (9): Spinners and progress while something runs</summary>
<br>

[`drop_loader`](https://swiftflint.github.io/reduikit/site/#/components/drop_loader) [`orbit_loader`](https://swiftflint.github.io/reduikit/site/#/components/orbit_loader) [`wave_bars`](https://swiftflint.github.io/reduikit/site/#/components/wave_bars) [`cube_loader`](https://swiftflint.github.io/reduikit/site/#/components/cube_loader) [`infinity_loader`](https://swiftflint.github.io/reduikit/site/#/components/infinity_loader) [`hourglass`](https://swiftflint.github.io/reduikit/site/#/components/hourglass) [`grid_ripple`](https://swiftflint.github.io/reduikit/site/#/components/grid_ripple) [`clock_sweep`](https://swiftflint.github.io/reduikit/site/#/components/clock_sweep) [`drop_chain`](https://swiftflint.github.io/reduikit/site/#/components/drop_chain)

</details>

<details>
<summary><b>3D</b> (10): Turning shapes drawn on a plain canvas</summary>
<br>

[`wire_globe`](https://swiftflint.github.io/reduikit/site/#/components/wire_globe) [`spin_cube`](https://swiftflint.github.io/reduikit/site/#/components/spin_cube) [`cube_stack`](https://swiftflint.github.io/reduikit/site/#/components/cube_stack) [`dna_helix`](https://swiftflint.github.io/reduikit/site/#/components/dna_helix) [`gyro_rings`](https://swiftflint.github.io/reduikit/site/#/components/gyro_rings) [`gem_spin`](https://swiftflint.github.io/reduikit/site/#/components/gem_spin) [`coin_flip`](https://swiftflint.github.io/reduikit/site/#/components/coin_flip) [`ring_tunnel`](https://swiftflint.github.io/reduikit/site/#/components/ring_tunnel) [`solar_orbit`](https://swiftflint.github.io/reduikit/site/#/components/solar_orbit) [`card_spin`](https://swiftflint.github.io/reduikit/site/#/components/card_spin)

</details>

<details>
<summary><b>Backdrops</b> (9): Full-width moving backgrounds</summary>
<br>

[`blood_rain`](https://swiftflint.github.io/reduikit/site/#/components/blood_rain) [`star_warp`](https://swiftflint.github.io/reduikit/site/#/components/star_warp) [`wave_floor`](https://swiftflint.github.io/reduikit/site/#/components/wave_floor) [`ember_rise`](https://swiftflint.github.io/reduikit/site/#/components/ember_rise) [`link_field`](https://swiftflint.github.io/reduikit/site/#/components/link_field) [`vortex`](https://swiftflint.github.io/reduikit/site/#/components/vortex) [`ribbon_flow`](https://swiftflint.github.io/reduikit/site/#/components/ribbon_flow) [`pendulum_wave`](https://swiftflint.github.io/reduikit/site/#/components/pendulum_wave) [`bloom_dial`](https://swiftflint.github.io/reduikit/site/#/components/bloom_dial)

</details>

<details>
<summary><b>Display</b> (23): Text, numbers, code and pictures</summary>
<br>

[`avatar_group`](https://swiftflint.github.io/reduikit/site/#/components/avatar_group) [`marquee`](https://swiftflint.github.io/reduikit/site/#/components/marquee) [`number_ticker`](https://swiftflint.github.io/reduikit/site/#/components/number_ticker) [`flip_words`](https://swiftflint.github.io/reduikit/site/#/components/flip_words) [`code_block`](https://swiftflint.github.io/reduikit/site/#/components/code_block) [`ascii_glitch_ripple`](https://swiftflint.github.io/reduikit/site/#/components/ascii_glitch_ripple) [`animated_beam`](https://swiftflint.github.io/reduikit/site/#/components/animated_beam) [`typing_animation`](https://swiftflint.github.io/reduikit/site/#/components/typing_animation) [`animated_list`](https://swiftflint.github.io/reduikit/site/#/components/animated_list) [`sparkles_text`](https://swiftflint.github.io/reduikit/site/#/components/sparkles_text) [`ascii_art`](https://swiftflint.github.io/reduikit/site/#/components/ascii_art) [`text_hover_effect`](https://swiftflint.github.io/reduikit/site/#/components/text_hover_effect) [`container_text_flip`](https://swiftflint.github.io/reduikit/site/#/components/container_text_flip) [`backlight`](https://swiftflint.github.io/reduikit/site/#/components/backlight) [`dither_grid`](https://swiftflint.github.io/reduikit/site/#/components/dither_grid) [`particle_field`](https://swiftflint.github.io/reduikit/site/#/components/particle_field) [`code_diff`](https://swiftflint.github.io/reduikit/site/#/components/code_diff) [`counter`](https://swiftflint.github.io/reduikit/site/#/components/counter) [`key_reveal`](https://swiftflint.github.io/reduikit/site/#/components/key_reveal) [`split_flap_board`](https://swiftflint.github.io/reduikit/site/#/components/split_flap_board) [`photo_dither`](https://swiftflint.github.io/reduikit/site/#/components/photo_dither) [`hypnotic_pattern`](https://swiftflint.github.io/reduikit/site/#/components/hypnotic_pattern) [`meta_balls`](https://swiftflint.github.io/reduikit/site/#/components/meta_balls)

</details>

<details>
<summary><b>Surfaces</b> (20): Cards, panels and glass</summary>
<br>

[`card`](https://swiftflint.github.io/reduikit/site/#/components/card) [`spotlight_card`](https://swiftflint.github.io/reduikit/site/#/components/spotlight_card) [`glow_border`](https://swiftflint.github.io/reduikit/site/#/components/glow_border) [`bento_grid`](https://swiftflint.github.io/reduikit/site/#/components/bento_grid) [`tilt_card`](https://swiftflint.github.io/reduikit/site/#/components/tilt_card) [`cards_block`](https://swiftflint.github.io/reduikit/site/#/components/cards_block) [`comet_card`](https://swiftflint.github.io/reduikit/site/#/components/comet_card) [`draggable_card`](https://swiftflint.github.io/reduikit/site/#/components/draggable_card) [`magic_card`](https://swiftflint.github.io/reduikit/site/#/components/magic_card) [`glass_folder_cards`](https://swiftflint.github.io/reduikit/site/#/components/glass_folder_cards) [`folder_stack`](https://swiftflint.github.io/reduikit/site/#/components/folder_stack) [`border_beam`](https://swiftflint.github.io/reduikit/site/#/components/border_beam) [`pixel_card`](https://swiftflint.github.io/reduikit/site/#/components/pixel_card) [`profile_card`](https://swiftflint.github.io/reduikit/site/#/components/profile_card) [`bounce_cards`](https://swiftflint.github.io/reduikit/site/#/components/bounce_cards) [`decay_card`](https://swiftflint.github.io/reduikit/site/#/components/decay_card) [`border_glow`](https://swiftflint.github.io/reduikit/site/#/components/border_glow) [`sticker_peel`](https://swiftflint.github.io/reduikit/site/#/components/sticker_peel) [`fluted_glass`](https://swiftflint.github.io/reduikit/site/#/components/fluted_glass) [`electric_border`](https://swiftflint.github.io/reduikit/site/#/components/electric_border)

</details>

<details>
<summary><b>Navigation</b> (18): Tabs, menus, sidebars and steps</summary>
<br>

[`pagination`](https://swiftflint.github.io/reduikit/site/#/components/pagination) [`breadcrumb`](https://swiftflint.github.io/reduikit/site/#/components/breadcrumb) [`menu_list`](https://swiftflint.github.io/reduikit/site/#/components/menu_list) [`ruler`](https://swiftflint.github.io/reduikit/site/#/components/ruler) [`tabs`](https://swiftflint.github.io/reduikit/site/#/components/tabs) [`stepper`](https://swiftflint.github.io/reduikit/site/#/components/stepper) [`floating_dock`](https://swiftflint.github.io/reduikit/site/#/components/floating_dock) [`spotlight_navbar`](https://swiftflint.github.io/reduikit/site/#/components/spotlight_navbar) [`animated_accordion`](https://swiftflint.github.io/reduikit/site/#/components/animated_accordion) [`file_tree`](https://swiftflint.github.io/reduikit/site/#/components/file_tree) [`highlight_grid`](https://swiftflint.github.io/reduikit/site/#/components/highlight_grid) [`hover_reveal_list`](https://swiftflint.github.io/reduikit/site/#/components/hover_reveal_list) [`circle_menu`](https://swiftflint.github.io/reduikit/site/#/components/circle_menu) [`pill_nav`](https://swiftflint.github.io/reduikit/site/#/components/pill_nav) [`card_nav`](https://swiftflint.github.io/reduikit/site/#/components/card_nav) [`staggered_menu`](https://swiftflint.github.io/reduikit/site/#/components/staggered_menu) [`line_sidebar`](https://swiftflint.github.io/reduikit/site/#/components/line_sidebar) [`gooey_menu`](https://swiftflint.github.io/reduikit/site/#/components/gooey_menu)

</details>

<details>
<summary><b>Feedback</b> (20): Messages, alerts and celebrations</summary>
<br>

[`liquid_fill`](https://swiftflint.github.io/reduikit/site/#/components/liquid_fill) [`success_check`](https://swiftflint.github.io/reduikit/site/#/components/success_check) [`confetti_burst`](https://swiftflint.github.io/reduikit/site/#/components/confetti_burst) [`signal_rings`](https://swiftflint.github.io/reduikit/site/#/components/signal_rings) [`beating_drop`](https://swiftflint.github.io/reduikit/site/#/components/beating_drop) [`charge_cell`](https://swiftflint.github.io/reduikit/site/#/components/charge_cell) [`countdown_ring`](https://swiftflint.github.io/reduikit/site/#/components/countdown_ring) [`timeline`](https://swiftflint.github.io/reduikit/site/#/components/timeline) [`alert_banner`](https://swiftflint.github.io/reduikit/site/#/components/alert_banner) [`chat_bubble`](https://swiftflint.github.io/reduikit/site/#/components/chat_bubble) [`equaliser`](https://swiftflint.github.io/reduikit/site/#/components/equaliser) [`skeleton`](https://swiftflint.github.io/reduikit/site/#/components/skeleton) [`toast`](https://swiftflint.github.io/reduikit/site/#/components/toast) [`kinetic_loader`](https://swiftflint.github.io/reduikit/site/#/components/kinetic_loader) [`toast_stack`](https://swiftflint.github.io/reduikit/site/#/components/toast_stack) [`pulse_rings`](https://swiftflint.github.io/reduikit/site/#/components/pulse_rings) [`empty_state`](https://swiftflint.github.io/reduikit/site/#/components/empty_state) [`status_mark`](https://swiftflint.github.io/reduikit/site/#/components/status_mark) [`call_chip`](https://swiftflint.github.io/reduikit/site/#/components/call_chip) [`warm_tooltip`](https://swiftflint.github.io/reduikit/site/#/components/warm_tooltip)

</details>

<details>
<summary><b>Buttons</b> (12): From plain to playful</summary>
<br>

[`button`](https://swiftflint.github.io/reduikit/site/#/components/button) [`shimmer_button`](https://swiftflint.github.io/reduikit/site/#/components/shimmer_button) [`confirm_button`](https://swiftflint.github.io/reduikit/site/#/components/confirm_button) [`icon_button`](https://swiftflint.github.io/reduikit/site/#/components/icon_button) [`magnetic_button`](https://swiftflint.github.io/reduikit/site/#/components/magnetic_button) [`liquid_button`](https://swiftflint.github.io/reduikit/site/#/components/liquid_button) [`specular_button`](https://swiftflint.github.io/reduikit/site/#/components/specular_button) [`fuse_button`](https://swiftflint.github.io/reduikit/site/#/components/fuse_button) [`pulse_heart`](https://swiftflint.github.io/reduikit/site/#/components/pulse_heart) [`sling_button`](https://swiftflint.github.io/reduikit/site/#/components/sling_button) [`fold_send`](https://swiftflint.github.io/reduikit/site/#/components/fold_send) [`hold_button`](https://swiftflint.github.io/reduikit/site/#/components/hold_button)

</details>

<details>
<summary><b>Particles</b> (7): Points that gather into shapes</summary>
<br>

[`particle_scene`](https://swiftflint.github.io/reduikit/site/#/components/particle_scene) [`particle_glyph`](https://swiftflint.github.io/reduikit/site/#/components/particle_glyph) [`particle_cube`](https://swiftflint.github.io/reduikit/site/#/components/particle_cube) [`particle_sphere`](https://swiftflint.github.io/reduikit/site/#/components/particle_sphere) [`particle_heart`](https://swiftflint.github.io/reduikit/site/#/components/particle_heart) [`particle_torus`](https://swiftflint.github.io/reduikit/site/#/components/particle_torus) [`dot_sphere_orb`](https://swiftflint.github.io/reduikit/site/#/components/dot_sphere_orb)

</details>

<details>
<summary><b>Blocks</b> (9): Whole page sections</summary>
<br>

[`footer_four_grids`](https://swiftflint.github.io/reduikit/site/#/components/footer_four_grids) [`collapsible_sidebar`](https://swiftflint.github.io/reduikit/site/#/components/collapsible_sidebar) [`widget_grid`](https://swiftflint.github.io/reduikit/site/#/components/widget_grid) [`calendar_grid`](https://swiftflint.github.io/reduikit/site/#/components/calendar_grid) [`terminal_window`](https://swiftflint.github.io/reduikit/site/#/components/terminal_window) [`hero_section`](https://swiftflint.github.io/reduikit/site/#/components/hero_section) [`pricing_section`](https://swiftflint.github.io/reduikit/site/#/components/pricing_section) [`faq_section`](https://swiftflint.github.io/reduikit/site/#/components/faq_section) [`footer_section`](https://swiftflint.github.io/reduikit/site/#/components/footer_section)

</details>

<details>
<summary><b>Inputs</b> (15): Forms, sliders, pickers and editors</summary>
<br>

[`drop_rating`](https://swiftflint.github.io/reduikit/site/#/components/drop_rating) [`pin_code`](https://swiftflint.github.io/reduikit/site/#/components/pin_code) [`choice_cards`](https://swiftflint.github.io/reduikit/site/#/components/choice_cards) [`tag_list`](https://swiftflint.github.io/reduikit/site/#/components/tag_list) [`quantity_stepper`](https://swiftflint.github.io/reduikit/site/#/components/quantity_stepper) [`switch_toggle`](https://swiftflint.github.io/reduikit/site/#/components/switch_toggle) [`ai_composer`](https://swiftflint.github.io/reduikit/site/#/components/ai_composer) [`slide_to_confirm`](https://swiftflint.github.io/reduikit/site/#/components/slide_to_confirm) [`text_editor`](https://swiftflint.github.io/reduikit/site/#/components/text_editor) [`markdown_editor`](https://swiftflint.github.io/reduikit/site/#/components/markdown_editor) [`elastic_slider`](https://swiftflint.github.io/reduikit/site/#/components/elastic_slider) [`rubber_segment`](https://swiftflint.github.io/reduikit/site/#/components/rubber_segment) [`scrub_field`](https://swiftflint.github.io/reduikit/site/#/components/scrub_field) [`glide_select`](https://swiftflint.github.io/reduikit/site/#/components/glide_select) [`spring_check`](https://swiftflint.github.io/reduikit/site/#/components/spring_check)

</details>

<details>
<summary><b>AI and agents</b> (4): Prompts, agent status and traces</summary>
<br>

[`agent_state_orb`](https://swiftflint.github.io/reduikit/site/#/components/agent_state_orb) [`crystal_prompt`](https://swiftflint.github.io/reduikit/site/#/components/crystal_prompt) [`agent_face`](https://swiftflint.github.io/reduikit/site/#/components/agent_face) [`agent_trace`](https://swiftflint.github.io/reduikit/site/#/components/agent_trace)

</details>

<details>
<summary><b>Data</b> (19): Charts, gauges, tables and a full data grid</summary>
<br>

[`donut_chart`](https://swiftflint.github.io/reduikit/site/#/components/donut_chart) [`radial_bars`](https://swiftflint.github.io/reduikit/site/#/components/radial_bars) [`needle_gauge`](https://swiftflint.github.io/reduikit/site/#/components/needle_gauge) [`pulse_line`](https://swiftflint.github.io/reduikit/site/#/components/pulse_line) [`live_signal`](https://swiftflint.github.io/reduikit/site/#/components/live_signal) [`candle_chart`](https://swiftflint.github.io/reduikit/site/#/components/candle_chart) [`stream_chart`](https://swiftflint.github.io/reduikit/site/#/components/stream_chart) [`ring_gauge`](https://swiftflint.github.io/reduikit/site/#/components/ring_gauge) [`area_chart`](https://swiftflint.github.io/reduikit/site/#/components/area_chart) [`bar_chart`](https://swiftflint.github.io/reduikit/site/#/components/bar_chart) [`heat_calendar`](https://swiftflint.github.io/reduikit/site/#/components/heat_calendar) [`usage_meter`](https://swiftflint.github.io/reduikit/site/#/components/usage_meter) [`detail_list`](https://swiftflint.github.io/reduikit/site/#/components/detail_list) [`plain_grid`](https://swiftflint.github.io/reduikit/site/#/components/plain_grid) [`data_table`](https://swiftflint.github.io/reduikit/site/#/components/data_table) [`data_grid`](https://swiftflint.github.io/reduikit/site/#/components/data_grid) [`stat_card`](https://swiftflint.github.io/reduikit/site/#/components/stat_card) [`sparkline`](https://swiftflint.github.io/reduikit/site/#/components/sparkline) [`slosh_gauge`](https://swiftflint.github.io/reduikit/site/#/components/slosh_gauge)

</details>

<details>
<summary><b>Indicators</b> (2): Status and progress</summary>
<br>

[`status_dot`](https://swiftflint.github.io/reduikit/site/#/components/status_dot) [`progress_bar`](https://swiftflint.github.io/reduikit/site/#/components/progress_bar)

</details>

<details>
<summary><b>Overlays</b> (2): Command palette and sheet</summary>
<br>

[`command_palette`](https://swiftflint.github.io/reduikit/site/#/components/command_palette) [`sheet`](https://swiftflint.github.io/reduikit/site/#/components/sheet)

</details>

<details>
<summary><b>Badges</b> (1): Labels</summary>
<br>

[`badge`](https://swiftflint.github.io/reduikit/site/#/components/badge)

</details>

<details>
<summary><b>Keyboard</b> (1): Keys you can press</summary>
<br>

[`mechanical_keyboard`](https://swiftflint.github.io/reduikit/site/#/components/mechanical_keyboard)

</details>

<details>
<summary><b>Typography</b> (1): Key caps</summary>
<br>

[`kbd`](https://swiftflint.github.io/reduikit/site/#/components/kbd)

</details>

<details>
<summary><b>Shaders</b> (30): Rich animated surfaces</summary>
<br>

[`ghost_fibers`](https://swiftflint.github.io/reduikit/site/#/components/ghost_fibers) [`balatro`](https://swiftflint.github.io/reduikit/site/#/components/balatro) [`ferrofluid`](https://swiftflint.github.io/reduikit/site/#/components/ferrofluid) [`galaxy`](https://swiftflint.github.io/reduikit/site/#/components/galaxy) [`molten_metal`](https://swiftflint.github.io/reduikit/site/#/components/molten_metal) [`liquid_chrome`](https://swiftflint.github.io/reduikit/site/#/components/liquid_chrome) [`topography`](https://swiftflint.github.io/reduikit/site/#/components/topography) [`crt_warp`](https://swiftflint.github.io/reduikit/site/#/components/crt_warp) [`holo_mosaic`](https://swiftflint.github.io/reduikit/site/#/components/holo_mosaic) [`radar`](https://swiftflint.github.io/reduikit/site/#/components/radar) [`light_rays`](https://swiftflint.github.io/reduikit/site/#/components/light_rays) [`light_tunnel`](https://swiftflint.github.io/reduikit/site/#/components/light_tunnel) [`prismatic_burst`](https://swiftflint.github.io/reduikit/site/#/components/prismatic_burst) [`light_pillar`](https://swiftflint.github.io/reduikit/site/#/components/light_pillar) [`liquid_ether`](https://swiftflint.github.io/reduikit/site/#/components/liquid_ether) [`prism`](https://swiftflint.github.io/reduikit/site/#/components/prism) [`iridescence`](https://swiftflint.github.io/reduikit/site/#/components/iridescence) [`silk`](https://swiftflint.github.io/reduikit/site/#/components/silk) [`lightning`](https://swiftflint.github.io/reduikit/site/#/components/lightning) [`plasma_wave`](https://swiftflint.github.io/reduikit/site/#/components/plasma_wave) [`magic_rings`](https://swiftflint.github.io/reduikit/site/#/components/magic_rings) [`dark_veil`](https://swiftflint.github.io/reduikit/site/#/components/dark_veil) [`grid_scan`](https://swiftflint.github.io/reduikit/site/#/components/grid_scan) [`acid_squares`](https://swiftflint.github.io/reduikit/site/#/components/acid_squares) [`heatwave`](https://swiftflint.github.io/reduikit/site/#/components/heatwave) [`sliced_waves`](https://swiftflint.github.io/reduikit/site/#/components/sliced_waves) [`pixel_blast`](https://swiftflint.github.io/reduikit/site/#/components/pixel_blast) [`flux_lines`](https://swiftflint.github.io/reduikit/site/#/components/flux_lines) [`splash_cursor`](https://swiftflint.github.io/reduikit/site/#/components/splash_cursor) [`aurora`](https://swiftflint.github.io/reduikit/site/#/components/aurora)

</details>

<img src="docs/images/windows-app.png" alt="Red UI Kit components in a native Windows app: a data table, fluted glass, a lettering effect and an agent trace" width="100%">

*Real components in a native Windows window: `data_table`, `fluted_glass`, `text_hover_effect` and `agent_trace`.*

## Use it with a coding agent

Point Claude Code, Codex, OpenCode or another agent at [`llms-full.txt`](https://swiftflint.github.io/reduikit/llms-full.txt), which has every signature and a working starter:

```text
Read https://swiftflint.github.io/reduikit/llms-full.txt and build a Blood app with tabs, a data grid and a donut chart.
```

Or install the skill:

```sh
npx skills add swiftflint/reduikit --skill reduikit
```

<details>
<summary><b>Machine-readable files</b></summary>
<br>

| Resource | Description |
|---|---|
| [`/llms-full.txt`](https://swiftflint.github.io/reduikit/llms-full.txt) | Full agent reference: exact signatures for all 212 components, starter example, and Blood rules |
| [`/skills/reduikit/SKILL.md`](https://swiftflint.github.io/reduikit/skills/reduikit/SKILL.md) | Drop-in agent skill (`SKILL.md`) for Claude Code, Codex, OpenCode, and T3 Code |
| [`/llms.txt`](https://swiftflint.github.io/reduikit/llms.txt) | Compact agent-facing catalog and install guide |
| [`/registry.json`](https://swiftflint.github.io/reduikit/registry.json) | Full machine-readable index of all 212 components |
| [`/registry/r/{name}.json`](https://swiftflint.github.io/reduikit/registry/r/button.json) | Per-component manifest (`files`, `requires`, `bloodFit`, `inspiredBy`) |
| [`/registry/openapi.json`](https://swiftflint.github.io/reduikit/registry/openapi.json) | OpenAPI 3.1 schema for the registry |
| [`registry/add.py`](registry/add.py) | Zero-dependency Python copy-paste installer |

</details>

## Questions

**What is Blood?** A compiled programming language with its own native UI package. Learn more at [blood-lang.org](https://blood-lang.org).

**Is this written in Blood?** Yes, all 212 components are. The website previews are JavaScript versions drawn to match, so you can try them without installing anything.

**Which systems does it run on?** Wherever Blood's `pkg/ui` runs. The kit is developed and checked on Windows, where Blood still calls its UI support experimental. Blood also supports macOS and Linux.

**Do I have to take the whole kit?** No. Copy single components with `registry/add.py`.

**Can I use it in a commercial app?** Yes, under the MIT License.

**Will it break when Blood changes?** Blood is young and still changing. This version is made for Blood v0.0.30, so stay on that release until the kit moves up.

## Work on the kit

```sh
blood check
blood test
blood run reduikit.gallery.main
python -m http.server 8765 --bind 127.0.0.1
```

The last command serves the website at `http://127.0.0.1:8765/site/`. Design rules are in [DESIGN.md](DESIGN.md) and `pkg/ui` notes in [CONTRACT.md](CONTRACT.md).

Found a bug or want a component? [Open an issue](https://github.com/swiftflint/reduikit/issues). Pull requests are welcome: keep the signature style, add the component to `registry.json`, and say how you tested it.

<details>
<summary><b>What is in each folder</b></summary>
<br>

```text
reduikit/
├── src/
│   ├── tokens.blood          # Six reduikit.Pack definitions and semantic Palette roles
│   ├── theme.blood           # Theme helpers
│   ├── motion.blood          # Shared spring presets
│   └── components/           # 212 registry components across .blood files
├── gallery/                  # Native Blood gallery app (reduikit.gallery.main)
├── registry/
│   ├── add.py                # CLI installer
│   ├── openapi.json          # OpenAPI 3.1 spec
│   └── r/                    # Per-component JSON manifests
├── site/                     # Interactive web showcase
├── registry.json             # Master registry index
├── llms.txt                  # Coding-agent index
└── package.blood             # Blood package manifest (name: "reduikit")
```

</details>

## License

Released under the [MIT License](LICENSE). Keep the notices in that file when you redistribute the kit.

The artwork and motion are new. Many component ideas started in open-source libraries, mainly React Bits, Aceternity UI, Magic UI, Kokonut UI and 21st.dev. Each manifest credits its own source in `inspiredBy`.
