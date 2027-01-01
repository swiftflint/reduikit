<div align="center">

<a href="https://swiftflint.github.io/reduikit/site/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="site/assets/icon-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="site/assets/icon-light.svg">
    <img src="site/assets/icon-dark.svg" alt="Red UI Kit mark" width="76" height="76">
  </picture>
</a>

# Red UI Kit

**The UI kit for the [Blood programming language](https://blood-lang.org): 212 native, animated components you copy into your app and own.**

Buttons, forms, menus, charts, data grids, loaders, 3D shapes and full page sections, in 6 palettes

<br>

[![Blood v0.0.30](https://img.shields.io/badge/Blood-v0.0.30-c4000f?style=flat-square&labelColor=080b0f)](https://github.com/anomalyco/blood/releases/tag/v0.0.30)
[![Components](https://img.shields.io/badge/Components-212-dee2e7?style=flat-square&labelColor=080b0f)](https://swiftflint.github.io/reduikit/site/)
[![Palettes](https://img.shields.io/badge/Palettes-6-c4000f?style=flat-square&labelColor=080b0f)](https://swiftflint.github.io/reduikit/site/)
[![License: MIT](https://img.shields.io/badge/License-MIT-7ccd8e?style=flat-square&labelColor=080b0f)](LICENSE)

<br>

[**See every component live**](https://swiftflint.github.io/reduikit/site/) &nbsp;&middot;&nbsp;
[**Get started**](https://swiftflint.github.io/reduikit/site/#/start) &nbsp;&middot;&nbsp;
[**Agent skill**](skills/reduikit/SKILL.md) &nbsp;&middot;&nbsp;
[**llms.txt**](llms.txt)

<br>

<a href="https://swiftflint.github.io/reduikit/site/">
  <img src="site/og-image.png" alt="Red UI Kit, animated UI components for the Blood programming language" width="100%">
</a>

<br>


</div>

---

## What is Red UI Kit?

Red UI Kit is an open-source component library for building desktop and web interfaces in Blood. Each component is one typed Blood function that draws with `pkg/ui`. There is no CSS, no DOM wrapper and no runtime to ship: copy the source you need, and it is yours to change.

- **Animated by design:** 42 loaders, gauges, charts, backdrops and 3D shapes that take the time in seconds and draw a frame, plus motion across the rest of the kit.
- **Complete:** buttons, inputs, navigation, tables, charts, chat and AI agent views, page sections and shader-style backdrops.
- **Six palettes:** dark, light and high contrast. Pass one palette value and every component follows it.
- **Desktop:** drawn on the GPU by Blood's own UI package.
- **Web:** Blood apps can also run in the browser through `ui.web` and WebAssembly.
- **Ready for coding agents:** `llms.txt`, a full signature reference and an installable skill.

**[Open the live showcase](https://swiftflint.github.io/reduikit/site/)** to try every component in your browser. The showcase previews are written in JavaScript to match the Blood source, which is what you install.

> **Compatibility:** Red UI Kit targets **Blood `v0.0.30`**. Blood is pre-1.0 software with breaking changes expected before 1.0, and Windows `pkg/ui` support remains experimental. Verify changes against headless scene tests (`blood test`), `ui.web`, and macOS/Linux CI.

---

## Installation

### Option 1 — Add the package

```sh
blood pkg add github:swiftflint/reduikit
```

### Option 2 — Copy only what you need (`registry/add.py`)

Requires Python 3 and zero third-party packages.

```sh
blood pkg add ui --allow-ffi --allow-callback blood_ui_live_relayout_cb
blood pkg add motion
blood pkg add ui.authority
blood pkg add ui.tokens

# From a remote registry
python3 registry/add.py --registry https://swiftflint.github.io/reduikit --out ./src button tabs text_editor markdown_editor

# From a local checkout
python3 registry/add.py --registry . --out ./src button stat_card spotlight_card
python3 registry/add.py --list
```

### Option 3 — Install with a coding agent

Point OpenCode, Claude Code, Codex, or another coding agent at [`llms-full.txt`](https://swiftflint.github.io/reduikit/llms-full.txt) (exact signatures + working starter) or install the [`SKILL.md`](skills/reduikit/SKILL.md) skill:

```text
Read https://swiftflint.github.io/reduikit/llms-full.txt and build a Blood UI using button, tabs, and text_editor.
```

```sh
npx skills add swiftflint/reduikit --skill reduikit
```

---

## Usage

Animated components take the time in seconds and draw that frame. Keep a clock in your state, advance it on a tick, and pass it in:

```blood
reduikit.components.gem_spin(mut v, "gem", s.seconds, 200.0, p)
```

Pick one of the six `reduikit.Pack` palettes and pass it into any component draw helper:

```blood
let p = reduikit.palette(ui.tokens.Theme.Dark, .Safelight)

reduikit.components.button(
    mut v, "publish", "Publish",
    reduikit.components.ButtonSpec { kind: .Primary, size: .Md },
    p, .Publish
)
```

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

---

## Component Catalog (212)

Interactive previews, live palette switching, and full `.blood` source are available on the [**live showcase**](https://swiftflint.github.io/reduikit) — browse by category, e.g. [Buttons](https://swiftflint.github.io/reduikit/site/), [Surfaces](https://swiftflint.github.io/reduikit/c/surfaces/), [Display](https://swiftflint.github.io/reduikit/c/display/), [Shaders](https://swiftflint.github.io/reduikit/c/shaders/).

| Category | Count | Components |
|---|---:|---|
| **Loaders** | 9 | `drop_loader`, `orbit_loader`, `wave_bars`, `cube_loader`, `infinity_loader`, `hourglass`, `grid_ripple`, `clock_sweep`, `drop_chain` |
| **3D** | 10 | `wire_globe`, `spin_cube`, `cube_stack`, `dna_helix`, `gyro_rings`, `gem_spin`, `coin_flip`, `ring_tunnel`, `solar_orbit`, `card_spin` |
| **Backdrops** | 9 | `blood_rain`, `star_warp`, `wave_floor`, `ember_rise`, `link_field`, `vortex`, `ribbon_flow`, `pendulum_wave`, `bloom_dial` |
| **Display** | 23 | `avatar_group`, `marquee`, `number_ticker`, `flip_words`, `code_block`, `ascii_glitch_ripple`, `animated_beam`, `typing_animation`, `animated_list`, `sparkles_text`, `ascii_art`, `text_hover_effect`, `container_text_flip`, `backlight`, `dither_grid`, `particle_field`, `code_diff`, `counter`, `key_reveal`, `split_flap_board`, `photo_dither`, `hypnotic_pattern`, `meta_balls` |
| **Surfaces** | 20 | `card`, `spotlight_card`, `glow_border`, `bento_grid`, `tilt_card`, `cards_block`, `comet_card`, `draggable_card`, `magic_card`, `glass_folder_cards`, `folder_stack`, `border_beam`, `pixel_card`, `profile_card`, `bounce_cards`, `decay_card`, `border_glow`, `sticker_peel`, `fluted_glass`, `electric_border` |
| **Navigation** | 18 | `pagination`, `breadcrumb`, `menu_list`, `ruler`, `tabs`, `stepper`, `floating_dock`, `spotlight_navbar`, `animated_accordion`, `file_tree`, `highlight_grid`, `hover_reveal_list`, `circle_menu`, `pill_nav`, `card_nav`, `staggered_menu`, `line_sidebar`, `gooey_menu` |
| **Feedback** | 20 | `liquid_fill`, `success_check`, `confetti_burst`, `signal_rings`, `beating_drop`, `charge_cell`, `countdown_ring`, `timeline`, `alert_banner`, `chat_bubble`, `equaliser`, `skeleton`, `toast`, `kinetic_loader`, `toast_stack`, `pulse_rings`, `empty_state`, `status_mark`, `call_chip`, `warm_tooltip` |
| **Buttons** | 12 | `button`, `shimmer_button`, `confirm_button`, `icon_button`, `magnetic_button`, `liquid_button`, `specular_button`, `fuse_button`, `pulse_heart`, `sling_button`, `fold_send`, `hold_button` |
| **Particles** | 7 | `particle_scene`, `particle_glyph`, `particle_cube`, `particle_sphere`, `particle_heart`, `particle_torus`, `dot_sphere_orb` |
| **Blocks** | 9 | `footer_four_grids`, `collapsible_sidebar`, `widget_grid`, `calendar_grid`, `terminal_window`, `hero_section`, `pricing_section`, `faq_section`, `footer_section` |
| **Inputs** | 15 | `drop_rating`, `pin_code`, `choice_cards`, `tag_list`, `quantity_stepper`, `switch_toggle`, `ai_composer`, `slide_to_confirm`, `text_editor`, `markdown_editor`, `elastic_slider`, `rubber_segment`, `scrub_field`, `glide_select`, `spring_check` |
| **Inputs & AI** | 4 | `agent_state_orb`, `crystal_prompt`, `agent_face`, `agent_trace` |
| **Data** | 19 | `donut_chart`, `radial_bars`, `needle_gauge`, `pulse_line`, `live_signal`, `candle_chart`, `stream_chart`, `ring_gauge`, `area_chart`, `bar_chart`, `heat_calendar`, `usage_meter`, `detail_list`, `plain_grid`, `data_table`, `data_grid`, `stat_card`, `sparkline`, `slosh_gauge` |
| **Indicators** | 2 | `status_dot`, `progress_bar` |
| **Overlays** | 2 | `command_palette`, `sheet` |
| **Badges** | 1 | `badge` |
| **Keyboard** | 1 | `mechanical_keyboard` |
| **Typography** | 1 | `kbd` |
| **Shaders** | 30 | `ghost_fibers`, `balatro`, `ferrofluid`, `galaxy`, `molten_metal`, `liquid_chrome`, `topography`, `crt_warp`, `holo_mosaic`, `radar`, `light_rays`, `light_tunnel`, `prismatic_burst`, `light_pillar`, `liquid_ether`, `prism`, `iridescence`, `silk`, `lightning`, `plasma_wave`, `magic_rings`, `dark_veil`, `grid_scan`, `acid_squares`, `heatwave`, `sliced_waves`, `pixel_blast`, `flux_lines`, `splash_cursor`, `aurora` |

---

## Theme Packs

All six packs expose the same semantic roles: `bg`, `sunken`, `surface`, `raised`, `overlay`, `selected`, `border`, `subtle`, `text`, `muted`, `faint`, `accent`, `accent_soft`, `link`, `ok`, `warn`, `danger`, and `border_w`.

| Pack | Mode | Background | Accent | Intended Use |
|---|---|---|---|---|
| `Safelight` | Dark | `#0d0002` | `#d00a17` | Blood red on near-black. The default. |
| `Paper` | Light | `#fff7f6` | `#c4000f` | Rose-tinted daylight with cherry ink. |
| `Graphite` | Dark | `#17181a` | `#d8141f` | Neutral grey for dense developer tools. |
| `Rosewood` | Dark | `#21120d` | `#cf2a18` | Warm brown with a fired-orange red. |
| `HighContrast` | Dark | `#000000` | `#ff3b3b` | Black, white and 2pt outlines for accessibility. |
| `Midnight` | Dark | `#0d1230` | `#d61440` | Deep indigo with a coral red. |

---

## Registry Endpoints

| Resource | Description |
|---|---|
| [`/llms-full.txt`](https://swiftflint.github.io/reduikit/llms-full.txt) | Full agent reference: exact signatures for all 212 components, starter example, and Blood rules |
| [`/skills/reduikit/SKILL.md`](https://swiftflint.github.io/reduikit/skills/reduikit/SKILL.md) | Drop-in agent skill (`SKILL.md`) for Claude Code, Codex, OpenCode, and T3 Code |
| [`/llms.txt`](https://swiftflint.github.io/reduikit/llms.txt) | Compact agent-facing catalog and install guide |
| [`/registry.json`](https://swiftflint.github.io/reduikit/registry.json) | Full machine-readable index of all 212 components |
| [`/registry/r/{name}.json`](https://swiftflint.github.io/reduikit/registry/r/button.json) | Per-component manifest (`files`, `requires`, `bloodFit`, `inspiredBy`) |
| [`/registry/openapi.json`](https://swiftflint.github.io/reduikit/registry/openapi.json) | OpenAPI 3.1 schema for the registry |
| [`registry/add.py`](registry/add.py) | Zero-dependency Python copy-paste installer |

---

## Repository Structure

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

---

## Local Development

Run the native Blood package checks and gallery:

```sh
blood check
blood test
blood run reduikit.gallery.main
```

Preview the interactive web showcase locally:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
# Open http://127.0.0.1:8765/site/
```

The deployed showcase lives at <https://swiftflint.github.io/reduikit/>.

See [DESIGN.md](DESIGN.md), [CONTRACT.md](CONTRACT.md), and [API-CONTRACT.md](API-CONTRACT.md) for design rules and exact `pkg/ui` signatures.

---

## Contributing

Issues and pull requests are welcome — whether fixing `pkg/ui` compatibility across Blood releases, proposing new components, or improving interactive previews.

1. Keep component signatures aligned with `CONTRACT.md` and `reduikit.Palette`.
2. Add or update the corresponding manifest in `registry/r/` and entry in `registry.json`.
3. Include a concise description of how you verified the change (and note if `blood test` was not run locally).

---

## Questions

**Is this for the Blood programming language?** Yes. Every component is written in Blood and tested with Blood v0.0.30.

**Do I have to install the whole kit?** No. `registry/add.py` copies only the components you name, with the files they need.

**Can I use it in a commercial app?** Yes, under the MIT License.

---

## License

Released under the [MIT License](LICENSE). Keep the notices in that file when you redistribute the kit.

The artwork and motion are new. Many component ideas started in open-source libraries, mainly React Bits, Aceternity UI, Magic UI, Kokonut UI and 21st.dev. Each manifest credits its own source in `inspiredBy`.
