window.REDUIKIT = {
  packs: {
    Safelight: { label: "Safelight", note: "Blood red on near-black. The default.", dark: true, colors: { "bg":"#0d0002", "sunken":"#060001", "surface":"#1b0307", "raised":"#2a060d", "overlay":"#2a060d", "selected":"#400a14", "border":"#651823", "text":"#fff1ef", "muted":"#d6a5a4", "faint":"#b07e80", "accent":"#d00a17", "on-accent":"#ffffff", "link":"#ffb9a0", "ok":"#8fd9a0", "warn":"#ffc25c", "danger":"#ff9e9a", "accent-ink":"#ff6f69", "spark":"#ffb627", "cool":"#7cc4ff", bw:"1px" } },
    Paper: { label: "Paper", note: "Rose-tinted daylight with cherry ink.", dark: false, colors: { "bg":"#fff7f6", "sunken":"#fbe9e7", "surface":"#ffffff", "raised":"#fbe4e1", "overlay":"#ffffff", "selected":"#f6d0cc", "border":"#d99a98", "text":"#33070f", "muted":"#7a3f47", "faint":"#8a5860", "accent":"#c4000f", "on-accent":"#ffffff", "link":"#9a2b0c", "ok":"#1d6a3a", "warn":"#7d4c00", "danger":"#a31515", "accent-ink":"#a60011", "spark":"#ffb020", "cool":"#4aa8f0", bw:"1px" } },
    Graphite: { label: "Graphite", note: "Neutral grey for dense developer tools.", dark: true, colors: { "bg":"#17181a", "sunken":"#101113", "surface":"#212326", "raised":"#2b2e32", "overlay":"#2b2e32", "selected":"#383c41", "border":"#4b5057", "text":"#f0f1f2", "muted":"#b0b4b9", "faint":"#949aa1", "accent":"#d8141f", "on-accent":"#ffffff", "link":"#9cc3f5", "ok":"#83d69a", "warn":"#f0bd5e", "danger":"#ffa09a", "accent-ink":"#ff7d77", "spark":"#ffc04a", "cool":"#86b8ff", bw:"1px" } },
    Rosewood: { label: "Rosewood", note: "Warm brown with a fired-orange red.", dark: true, colors: { "bg":"#21120d", "sunken":"#190c08", "surface":"#2f1b14", "raised":"#3d251c", "overlay":"#3d251c", "selected":"#503226", "border":"#6b4636", "text":"#fbeee4", "muted":"#d2b3a0", "faint":"#b08d76", "accent":"#cf2a18", "on-accent":"#ffffff", "link":"#f3c58b", "ok":"#a6cf8a", "warn":"#f3c058", "danger":"#ff9c8c", "accent-ink":"#ff8b70", "spark":"#ffc15c", "cool":"#8fd0c4", bw:"1px" } },
    HighContrast: { label: "High contrast", note: "Black, white and 2pt outlines for accessibility.", dark: true, colors: { "bg":"#000000", "sunken":"#000000", "surface":"#000000", "raised":"#1a1a1a", "overlay":"#1a1a1a", "selected":"#333333", "border":"#ffffff", "text":"#ffffff", "muted":"#e0e0e0", "faint":"#bdbdbd", "accent":"#ff3b3b", "on-accent":"#000000", "link":"#9ecbff", "ok":"#80ffa0", "warn":"#ffd166", "danger":"#ffa8a2", "accent-ink":"#ff8f8a", "spark":"#ffd60a", "cool":"#66c7ff", bw:"2px" } },
    Midnight: { label: "Midnight", note: "Deep indigo with a coral red.", dark: true, colors: { "bg":"#0d1230", "sunken":"#080c24", "surface":"#161d42", "raised":"#202955", "overlay":"#202955", "selected":"#2d386c", "border":"#44518c", "text":"#eceffe", "muted":"#b0b9e3", "faint":"#8f99c9", "accent":"#d61440", "on-accent":"#ffffff", "link":"#9fc4ff", "ok":"#84dcae", "warn":"#f6c766", "danger":"#ffa3a6", "accent-ink":"#ff7f95", "spark":"#ffbf47", "cool":"#5fd0ff", bw:"1px" } }
  },
  categories: [
    { id: "backdrops", label: "Backdrops", items: ["bloom_dial", "pendulum_wave", "ribbon_flow", "vortex", "link_field", "ember_rise", "wave_floor", "star_warp", "blood_rain", ] },
    { id: "depth", label: "3D", items: ["card_spin", "solar_orbit", "ring_tunnel", "coin_flip", "gem_spin", "gyro_rings", "dna_helix", "cube_stack", "spin_cube", "wire_globe", ] },
    { id: "loaders", label: "Loaders", items: ["drop_chain", "clock_sweep", "grid_ripple", "hourglass", "infinity_loader", "cube_loader", "wave_bars", "orbit_loader", "drop_loader", ] },
    { id: "buttons", label: "Buttons", items: ["button", "shimmer_button", "confirm_button", "icon_button", "magnetic_button", "liquid_button", "specular_button", "fuse_button", "pulse_heart", "sling_button", "fold_send", "hold_button"] },
    { id: "display", label: "Display", items: ["avatar_group", "badge", "status_dot", "kbd", "ruler", "equaliser", "progress_bar", "skeleton", "marquee", "number_ticker", "flip_words", "code_block", "ascii_glitch_ripple", "animated_beam", "typing_animation", "animated_list", "sparkles_text", "ascii_art", "text_hover_effect", "container_text_flip", "backlight", "dither_grid", "particle_field", "code_diff", "counter", "key_reveal", "split_flap_board", "photo_dither", "hypnotic_pattern", "meta_balls"] },
    { id: "particles", label: "Particles", items: ["particle_scene", "particle_glyph", "particle_cube", "particle_sphere", "particle_heart", "particle_torus", "dot_sphere_orb"] },
    { id: "surfaces", label: "Surfaces", items: ["card", "spotlight_card", "glow_border", "bento_grid", "tilt_card", "cards_block", "comet_card", "draggable_card", "magic_card", "glass_folder_cards", "folder_stack", "border_beam", "pixel_card", "profile_card", "bounce_cards", "decay_card", "border_glow", "sticker_peel", "fluted_glass", "electric_border"] },
    { id: "nav", label: "Navigation", items: ["menu_list", "breadcrumb", "pagination", "tabs", "stepper", "command_palette", "floating_dock", "spotlight_navbar", "animated_accordion", "file_tree", "highlight_grid", "hover_reveal_list", "circle_menu", "pill_nav", "card_nav", "staggered_menu", "line_sidebar", "gooey_menu"] },
    { id: "feedback", label: "Feedback", items: ["countdown_ring", "charge_cell", "beating_drop", "signal_rings", "confetti_burst", "success_check", "liquid_fill", "chat_bubble", "alert_banner", "timeline", "toast", "sheet", "kinetic_loader", "toast_stack", "pulse_rings", "empty_state", "status_mark", "call_chip", "warm_tooltip"] },
    { id: "data", label: "Data", items: ["stream_chart", "candle_chart", "live_signal", "pulse_line", "needle_gauge", "radial_bars", "donut_chart", "detail_list", "usage_meter", "heat_calendar", "bar_chart", "area_chart", "ring_gauge", "plain_grid", "data_table", "data_grid", "stat_card", "sparkline", "slosh_gauge"] },
    { id: "inputs", label: "Inputs & AI", items: ["quantity_stepper", "tag_list", "choice_cards", "pin_code", "drop_rating", "switch_toggle", "ai_composer", "slide_to_confirm", "text_editor", "markdown_editor", "agent_state_orb", "crystal_prompt", "elastic_slider", "rubber_segment", "scrub_field", "glide_select", "spring_check", "agent_face", "agent_trace"] },
    { id: "blocks", label: "Blocks", items: ["footer_four_grids", "collapsible_sidebar", "widget_grid", "calendar_grid", "terminal_window", "hero_section", "pricing_section", "faq_section", "footer_section"] },
    { id: "keyboard", label: "Keyboard", items: ["mechanical_keyboard"] },
    { id: "shaders", label: "Shaders", items: ["ghost_fibers", "balatro", "ferrofluid", "galaxy", "molten_metal", "liquid_chrome", "topography", "crt_warp", "holo_mosaic", "radar", "light_rays", "light_tunnel", "prismatic_burst", "light_pillar", "liquid_ether", "prism", "iridescence", "silk", "lightning", "plasma_wave", "magic_rings", "dark_veil", "grid_scan", "acid_squares", "heatwave", "sliced_waves", "pixel_blast", "flux_lines", "splash_cursor", "aurora"] }
  ],
  components: {
    button: {
      title: "Button", file: "src/components/button.blood", category: "Buttons", fit: "D",
      description: "A solid drop-shaped button with six looks and three sizes, each sending one message.",
      signature: "pub fn button<Msg>(mut v: ui.View<Msg>, key: str, label: str, spec: ButtonSpec, p: reduikit.Palette, move msg: Msg)",
      props: [
        ["key", "str", "Frame-stable identity for view reuse"],
        ["label", "str", "Button caption"],
        ["spec", "ButtonSpec", "kind, size, disabled, fill, radius"],
        ["p", "reduikit.Palette", "Active Red UI Kit palette"],
        ["msg", "Msg", "Message emitted on activation"]
      ],
      usage: "reduikit.components.button(\n    mut v, \"save\", \"Save changes\",\n    ButtonSpec { kind: .Primary, size: .Md },\n    p, .Save\n)"
    },
    shimmer_button: {
      title: "Shimmer button", file: "src/components/button.blood", category: "Buttons", fit: "A",
      description: "A large red button whose right edge opens into three coloured bands when it is active.",
      signature: "pub fn shimmer_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, active: bool, p: reduikit.Palette, move msg: Msg)",
      props: [
        ["key", "str", "Frame-stable identity"],
        ["label", "str", "Button caption"],
        ["active", "bool", "Enables the light sweep"],
        ["p", "reduikit.Palette", "Active Red UI Kit palette"],
        ["msg", "Msg", "Message emitted on activation"]
      ],
      usage: "reduikit.components.shimmer_button(\n    mut v, \"cta\", \"Deploy to Blood\",\n    true, p, .Deploy\n)"
    },
    confirm_button: {
      title: "Confirm button", file: "src/components/button.blood", category: "Buttons", fit: "D",
      description: "A button for risky actions that asks for a second press and shows each stage as a small drop.",
      signature: "pub fn confirm_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, armed: bool, p: reduikit.Palette, move arm: Msg, move confirm: Msg)",
      props: [
        ["armed", "bool", "True shows danger styling and confirm label"],
        ["arm", "Msg", "Emitted on the first press"],
        ["confirm", "Msg", "Emitted on the second press"]
      ],
      usage: "reduikit.components.confirm_button(\n    mut v, \"del\", \"Delete project\",\n    s.armed, p, .ArmDelete, .ConfirmDelete\n)"
    },
    icon_button: {
      title: "Icon button", file: "src/components/button.blood", category: "Buttons", fit: "D",
      description: "A single icon on a whole drop, in three sizes, with a spoken label for screen readers.",
      signature: "pub fn icon_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, symbol: str, spec: ButtonSpec, p: reduikit.Palette, move msg: Msg)",
      props: [
        ["label", "str", "Accessibility description"],
        ["symbol", "str", "Glyph or short symbol"],
        ["spec", "ButtonSpec", "Variant and size"]
      ],
      usage: "reduikit.components.icon_button(\n    mut v, \"add\", \"Add item\", \"+\",\n    ButtonSpec { kind: .Secondary },\n    p, .Add\n)"
    },
    badge: {
      title: "Badge", file: "src/components/badge.blood", category: "Display", fit: "D",
      description: "A short status word on a small tinted drop.",
      signature: "pub fn badge<Msg>(mut v: ui.View<Msg>, key: str, label: str, tone: BadgeTone, p: reduikit.Palette)",
      props: [
        ["label", "str", "Badge text"],
        ["tone", "BadgeTone", "Accent | Neutral | Ok | Warn | Danger | Link"]
      ],
      usage: "reduikit.components.badge(\n    mut v, \"live\", \"v0.3.0\", .Accent, p\n)"
    },
    status_dot: {
      title: "Status dot", file: "src/components/badge.blood", category: "Display", fit: "D",
      description: "A status label whose mark changes shape as well as colour, so it reads without colour.",
      signature: "pub fn status_dot<Msg>(mut v: ui.View<Msg>, key: str, label: str, tone: BadgeTone, p: reduikit.Palette)",
      props: [
        ["label", "str", "Status text"],
        ["tone", "BadgeTone", "Semantic color"]
      ],
      usage: "reduikit.components.status_dot(\n    mut v, \"index\", \"Index ready\", .Ok, p\n)"
    },
    kbd: {
      title: "Kbd", file: "src/components/kbd.blood", category: "Display", fit: "D",
      description: "A keyboard key drawn as a small raised cap.",
      signature: "pub fn kbd<Msg>(mut v: ui.View<Msg>, key: str, label: str, p: reduikit.Palette)",
      props: [
        ["label", "str", "Key label, e.g. \"⌘ K\""]
      ],
      usage: "reduikit.components.kbd(mut v, \"k1\", \"⌘ K\", p)"
    },
    ruler: {
      title: "Ruler", file: "src/components/ruler.blood", category: "Display", fit: "A",
      description: "A row of marks that rise around the current value, with the finished part in red.",
      signature: "pub fn ruler<Msg>(mut v: ui.View<Msg>, key: str, progress: f32, ticks: u64, p: reduikit.Palette)",
      props: [
        ["progress", "f32", "Clamped to 0.0–1.0"],
        ["ticks", "u64", "Tick count, clamped to <= 64"]
      ],
      usage: "reduikit.components.ruler(\n    mut v, \"progress\", s.progress, 24, p\n)"
    },
    equaliser: {
      title: "Equaliser", file: "src/components/equaliser.blood", category: "Display", fit: "A",
      description: "Five columns of beads that light up to match sound levels.",
      signature: "pub fn equaliser<Msg>(mut v: ui.View<Msg>, key: str, levels: [f32; 5], p: reduikit.Palette)",
      props: [
        ["levels", "[f32; 5]", "Normalized bar heights"]
      ],
      usage: "reduikit.components.equaliser(\n    mut v, \"eq\", [0.4, 0.9, 0.6, 1.0, 0.5], p\n)"
    },
    progress_bar: {
      title: "Progress bar", file: "src/components/progress.blood", category: "Display", fit: "D",
      description: "A thick rounded bar that fills to show how much is done.",
      signature: "pub fn progress_bar<Msg>(mut v: ui.View<Msg>, key: str, progress: f32, label: str, p: reduikit.Palette)",
      props: [
        ["progress", "f32", "Clamped to 0.0–1.0"],
        ["label", "str", "Optional caption, empty hides it"]
      ],
      usage: "reduikit.components.progress_bar(\n    mut v, \"load\", 0.64, \"Indexing files\", p\n)"
    },
    skeleton: {
      title: "Skeleton", file: "src/components/progress.blood", category: "Display", fit: "D",
      description: "A loading placeholder that fills like a rising tide.",
      signature: "pub fn skeleton<Msg>(mut v: ui.View<Msg>, key: str, w: f32, h: f32, p: reduikit.Palette)",
      props: [
        ["w, h", "f32", "Width and height in points, clamped positive"]
      ],
      usage: "reduikit.components.skeleton(mut v, \"sk\", 220.0, 12.0, p)"
    },
    card: {
      title: "Card", file: "src/components/card.blood", category: "Surfaces", fit: "D",
      description: "A plain surface with a title, a short line and room for your own content.",
      signature: "pub fn card<Msg>(mut v: ui.View<Msg>, key: str, title: str, subtitle: str, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())",
      props: [
        ["title", "str", "Optional card heading"],
        ["subtitle", "str", "Optional secondary line"],
        ["body", "closure", "Receives mut ui.View<Msg> to draw nested content"]
      ],
      usage: "reduikit.components.card(mut v, \"c\", \"Overview\", \"Last 24h\", p, |mut v| {\n    reduikit.components.stat_card(mut v, \"s\", \"Builds\", \"1,284\", \"+12%\", true, p)\n})"
    },
    tabs: {
      title: "Tabs", file: "src/components/tabs.blood", category: "Navigation", fit: "D",
      description: "A row of choices where a red block slides under the one you pick.",
      signature: "pub fn tabs<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], selected: u64, width: f32, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["labels", "[str]", "Tab captions"],
        ["selected", "u64", "Clamped active index"],
        ["width", "f32", "Total strip width in points"],
        ["pick", "closure", "Maps index to Msg"]
      ],
      usage: "reduikit.components.tabs(\n    mut v, \"tabs\", [\"Primitives\", \"Composites\"],\n    s.tab, 320.0, p, .Tab\n)"
    },
    stepper: {
      title: "Stepper", file: "src/components/stepper.blood", category: "Navigation", fit: "D",
      description: "Numbered drops joined by bars that fill as you finish each step.",
      signature: "pub fn stepper<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], current: u64, p: reduikit.Palette)",
      props: [
        ["labels", "[str]", "Step captions"],
        ["current", "u64", "Clamped active step index"]
      ],
      usage: "reduikit.components.stepper(\n    mut v, \"steps\", [\"Install\", \"Configure\", \"Ship\"], 1, p\n)"
    },
    command_palette: {
      title: "Command palette", file: "src/components/command.blood", category: "Navigation", fit: "A",
      description: "A search panel with a large red field and a list of commands you can run from the keyboard.",
      signature: "pub fn command_palette<Msg>(mut v: ui.View<Msg>, key: str, query: str, items: [str], selected: u64, p: reduikit.Palette, pick: |u64| -> Msg, move close: Msg)",
      props: [
        ["query", "str", "Current search text (caller owns the TextField)"],
        ["items", "[str]", "Result labels"],
        ["selected", "u64", "Clamped highlighted row"],
        ["pick", "closure", "Maps chosen index to Msg"],
        ["close", "Msg", "Sent by scrim click or Escape"]
      ],
      usage: "reduikit.components.command_palette(\n    mut v, \"cmd\", s.query, items, s.selected,\n    p, .Pick, .Close\n)"
    },
    toast: {
      title: "Toast", file: "src/components/toast.blood", category: "Feedback", fit: "D",
      description: "A short notice with a status drop, a title, a detail and one action.",
      signature: "pub fn toast<Msg>(mut v: ui.View<Msg>, key: str, title: str, detail: str, tone: BadgeTone, p: reduikit.Palette, move action: Msg, action_label: str)",
      props: [
        ["title", "str", "Primary message"],
        ["detail", "str", "Secondary line"],
        ["tone", "BadgeTone", "Semantic tone"],
        ["action_label", "str", "Empty hides the action button"]
      ],
      usage: "reduikit.components.toast(\n    mut v, \"t\", \"Component copied\", \"src/components/button.blood\",\n    .Ok, p, .Undo, \"Undo\"\n)"
    },
    sheet: {
      title: "Sheet", file: "src/components/sheet.blood", category: "Feedback", fit: "A",
      description: "A panel that slides up from the bottom edge over the current page.",
      signature: "pub fn sheet<Msg>(mut v: ui.View<Msg>, key: str, title: str, p: reduikit.Palette, body: |mut ui.View<Msg>| -> (), move close: Msg)",
      props: [
        ["title", "str", "Sheet header"],
        ["body", "closure", "Nested view content"],
        ["close", "Msg", "Emitted on scrim or close button"]
      ],
      usage: "reduikit.components.sheet(mut v, \"sheet\", \"Documentation\", p, |mut v| {\n    v.text(\"body\", \"Ready to ship.\")\n}, .CloseSheet)"
    },
    plain_grid: {
      title: "PlainGrid", file: "src/components/plain_grid.blood", category: "Data", fit: "D",
      description: "A simple table with no lines, alternating row tones and one selected row.",
      signature: "pub fn plain_grid<Msg>(mut v: ui.View<Msg>, key: str, headers: [str], rows: Vec<Vec<str>>, selected: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["headers", "[str]", "Column names"],
        ["rows", "Vec<Vec<str>>", "Row data"],
        ["selected", "u64", "Clamped selected row"],
        ["pick", "closure", "Maps clicked row index to Msg"]
      ],
      usage: "reduikit.components.plain_grid(\n    mut v, \"tbl\", headers, rows, s.selected, p, .Pick\n)"
    },
    data_table: {
      title: "Data table", file: "src/components/data_table.blood", category: "Data", fit: "D",
      description: "A table with a red heading bar and a coloured spine of row names. The chosen row lifts into a marigold tab.",
      signature: "pub fn data_table<Msg>(mut v: ui.View<Msg>, key: str, headers: [str], rows: Vec<Vec<str>>, selected: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["headers", "[str]", "Column names"],
        ["rows", "Vec<Vec<str>>", "Row data"],
        ["selected", "u64", "Clamped selected row"],
        ["pick", "closure", "Maps clicked row index to Msg"]
      ],
      usage: "reduikit.components.data_table(\n    mut v, \"tbl\", headers, rows, s.selected, p, .Pick\n)"
    },
    data_grid: {
      title: "DataGrid", file: "src/components/data_grid.blood", category: "Data", fit: "D",
      description: "Controlled typed data grid with responsive wide/narrow layout, with search, filters, sorting, paging, selection, editing and CSV export.",
      signature: "pub fn data_grid<Msg>(mut v: ui.View<Msg>, key: str, columns: [DataGridColumn], rows: Vec<DataGridRow>, state: DataGridState, p: reduikit.Palette, on_action: |DataGridAction| -> Msg)",
      props: [
        ["v", "ui.View<Msg>", "Mutable borrowed view from the caller"],
        ["key", "str", "Stable component scope key"],
        ["columns", "[DataGridColumn]", "Stable IDs, labels, width and interaction capabilities"],
        ["rows", "Vec<DataGridRow>", "Typed cells with stable row IDs"],
        ["state", "DataGridState", "Caller-owned sort, typed filter, page, layout, selection and edit state"],
        ["p", "reduikit.Palette", "Active Red UI Kit palette"],
        ["on_action", "|DataGridAction| -> Msg", "Maps each emitted action into the host message type"]
      ],
      usage: "@derive(Eq) enum Msg { Grid(DataGridAction) }\n\nstruct State {\n    rows: Vec<DataGridRow> = []\n    grid: DataGridState = DataGridState {}\n}\n\nfn grid_columns() -> [DataGridColumn] { [\n    DataGridColumn { id: \"name\", label: \"Record\", editable: true }\n    DataGridColumn { id: \"score\", label: \"Score\", format: .Plain }\n] }\n\nfn draw_grid(state: State, mut v: ui.View<Msg>, p: reduikit.Palette) {\n    reduikit.components.data_grid(\n        mut v, \"records\", grid_columns(), state.rows, state.grid, p,\n        |action| .Grid(action.clone())\n    )\n}\n\nfn update_grid(mut state: State, move action: DataGridAction) {\n    if action is .CommitEdit {\n        for row in mut state.rows {\n            if row.id == state.grid.edit_row {\n                let column = grid_columns()[state.grid.edit_column]\n                if data_grid_edit_value(column, row.cells[state.grid.edit_column], state.grid.edit_text) is .Some(value) {\n                    row.cells[state.grid.edit_column] = value\n                }\n                break\n            }\n        }\n    }\n    state.grid = data_grid_apply(\n        state.grid, action, state.rows, grid_columns()\n    )\n}"
    },
    stat_card: {
      title: "Stat card", file: "src/components/statcard.blood", category: "Data", fit: "D",
      description: "One large number with its label and how much it has changed.",
      signature: "pub fn stat_card<Msg>(mut v: ui.View<Msg>, key: str, label: str, value: str, delta: str, positive: bool, p: reduikit.Palette)",
      props: [
        ["label", "str", "Metric name"],
        ["value", "str", "Formatted big number"],
        ["delta", "str", "Change label, e.g. \"+12.4%\""],
        ["positive", "bool", "Selects ok vs danger tone"]
      ],
      usage: "reduikit.components.stat_card(\n    mut v, \"kpi\", \"Active installs\", \"1,284\", \"+12.4%\", true, p\n)"
    },
    sparkline: {
      title: "Sparkline", file: "src/components/sparkline.blood", category: "Data", fit: "A",
      description: "A small filled trend line with the latest point marked.",
      signature: "pub fn sparkline<Msg>(mut v: ui.View<Msg>, key: str, values: [f32], w: f32, h: f32, p: reduikit.Palette)",
      props: [
        ["values", "[f32]", "Series values"],
        ["w, h", "f32", "Width and height in points, clamped positive"]
      ],
      usage: "reduikit.components.sparkline(\n    mut v, \"spark\", [3.0, 5.0, 4.0, 8.0], 260.0, 56.0, p\n)"
    },
    magnetic_button: {
      title: "Magnetic button", file: "src/components/magnetic_button.blood", category: "Buttons", fit: "A",
      description: "A label and a gold bead that join into one shape when the pointer comes near.",
      signature: "pub fn magnetic_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, hovered: bool, p: reduikit.Palette, move msg: Msg)",
      props: [
        ["hovered", "bool", "Drives the 1.045 scale spring"],
        ["msg", "Msg", "Message emitted on activation"]
      ],
      usage: "reduikit.components.magnetic_button(\n    mut v, \"cta\", \"Get started\",\n    s.hovered, p, .Start\n)"
    },
    marquee: {
      title: "Marquee", file: "src/components/marquee.blood", category: "Display", fit: "A",
      description: "A wide red band of large words that scrolls past without stopping.",
      signature: "pub fn marquee<Msg>(mut v: ui.View<Msg>, key: str, items: [str], phase: f32, width: f32, p: reduikit.Palette)",
      props: [
        ["items", "[str]", "Marquee labels"],
        ["phase", "f32", "Clamped 0.0–1.0 scroll offset"],
        ["width", "f32", "Clamped positive viewport width"]
      ],
      usage: "reduikit.components.marquee(\n    mut v, \"strip\", [\"Native\", \"Fast\", \"Blood\"],\n    s.phase, 520.0, p\n)"
    },
    number_ticker: {
      title: "Number ticker", file: "src/components/number_ticker.blood", category: "Display", fit: "A",
      description: "A big number whose digits each stand on a column as tall as their value.",
      signature: "pub fn number_ticker<Msg>(mut v: ui.View<Msg>, key: str, value: u64, label: str, p: reduikit.Palette)",
      props: [
        ["value", "u64", "Current numeric value"],
        ["label", "str", "Caption above the number"]
      ],
      usage: "reduikit.components.number_ticker(\n    mut v, \"installs\", s.count, \"Active installs\", p\n)"
    },
    flip_words: {
      title: "Flip words", file: "src/components/flip_words.blood", category: "Display", fit: "A",
      description: "A sentence whose last word changes on a tilted red label.",
      signature: "pub fn flip_words<Msg>(mut v: ui.View<Msg>, key: str, prefix: str, words: [str], index: u64, p: reduikit.Palette)",
      props: [
        ["prefix", "str", "Static leading text"],
        ["words", "[str]", "Words to cycle"],
        ["index", "u64", "Active word, wrapped modulo length"]
      ],
      usage: "reduikit.components.flip_words(\n    mut v, \"hero\", \"Built for \",\n    [\"Blood\", \"Speed\", \"Native\"], s.tick, p\n)"
    },
    code_block: {
      title: "Code block", file: "src/components/code_block.blood", category: "Display", fit: "D",
      description: "A code sample with a solid red spine for line numbers and a copy button.",
      signature: "pub fn code_block<Msg>(mut v: ui.View<Msg>, key: str, lang: str, lines: [str], p: reduikit.Palette, move copy: Msg)",
      props: [
        ["lang", "str", "Language pill"],
        ["lines", "[str]", "Up to 24 source lines"],
        ["copy", "Msg", "Emitted by the copy button"]
      ],
      usage: "reduikit.components.code_block(\n    mut v, \"snippet\", \"blood\", lines, p, .Copy\n)"
    },
    spotlight_card: {
      title: "Spotlight card", file: "src/components/spotlight_card.blood", category: "Surfaces", fit: "A",
      description: "A card with a red and gold sun in its corner that grows when you point at it.",
      signature: "pub fn spotlight_card<Msg>(mut v: ui.View<Msg>, key: str, title: str, subtitle: str, lit: bool, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())",
      props: [
        ["lit", "bool", "Activates the crimson glow layer"],
        ["body", "closure", "Nested draw closure"]
      ],
      usage: "reduikit.components.spotlight_card(\n    mut v, \"sp\", \"Spotlight\", \"Hover to illuminate\",\n    true, p, |mut v| { ... }\n)"
    },
    glow_border: {
      title: "Glow border", file: "src/components/glow_border.blood", category: "Surfaces", fit: "A",
      description: "A card in a thick red frame, with gold and sky bands for extra notice.",
      signature: "pub fn glow_border<Msg>(mut v: ui.View<Msg>, key: str, title: str, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())",
      props: [
        ["title", "str", "Card heading"],
        ["body", "closure", "Nested draw closure"]
      ],
      usage: "reduikit.components.glow_border(\n    mut v, \"gb\", \"Release notes\", p, |mut v| { ... }\n)"
    },
    floating_dock: {
      title: "Floating dock", file: "src/components/floating_dock.blood", category: "Navigation", fit: "A",
      description: "A tray of keys where the open section stands taller than the rest.",
      signature: "pub fn floating_dock<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], active: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["labels", "[str]", "Dock item names"],
        ["active", "u64", "Clamped active index, scaled to 1.12"],
        ["pick", "closure", "Maps clicked item to Msg"]
      ],
      usage: "reduikit.components.floating_dock(\n    mut v, \"dock\", [\"Home\", \"Search\", \"Inbox\", \"Settings\"],\n    s.dock, p, .Dock\n)"
    },
    spotlight_navbar: {
      title: "Spotlight navbar", file: "src/components/spotlight_navbar.blood", category: "Navigation", fit: "A",
      description: "A red navigation bar whose current page opens into the content below it.",
      signature: "pub fn spotlight_navbar<Msg>(mut v: ui.View<Msg>, key: str, brand: str, labels: [str], active: u64, width: f32, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["brand", "str", "Left brand text"],
        ["labels", "[str]", "Nav items"],
        ["width", "f32", "Clamped positive width"],
        ["active", "u64", "Clamped active index"]
      ],
      usage: "reduikit.components.spotlight_navbar(\n    mut v, \"nav\", \"Red UI Kit\", [\"Docs\", \"Components\", \"Registry\"],\n    s.nav, 520.0, p, .Nav\n)"
    },
    animated_accordion: {
      title: "Animated accordion", file: "src/components/animated_accordion.blood", category: "Navigation", fit: "A",
      description: "Questions on separate cards, where the open one turns red and shows its answer.",
      signature: "pub fn animated_accordion<Msg>(mut v: ui.View<Msg>, key: str, titles: [str], details: [str], expanded: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["titles", "[str]", "Row headings"],
        ["details", "[str]", "Expanded body text"],
        ["expanded", "u64", "Currently open row"]
      ],
      usage: "reduikit.components.animated_accordion(\n    mut v, \"faq\", qs, answers, s.open, p, .Expand\n)"
    },
    file_tree: {
      title: "File tree", file: "src/components/file_tree.blood", category: "Navigation", fit: "D",
      description: "Nested folders and files with a solid red row for the selected one.",
      signature: "pub fn file_tree<Msg>(mut v: ui.View<Msg>, key: str, paths: [str], selected: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["paths", "[str]", "Slash-separated paths"],
        ["selected", "u64", "Clamped active row"],
        ["pick", "closure", "Maps clicked row to Msg"]
      ],
      usage: "reduikit.components.file_tree(\n    mut v, \"tree\", paths, s.selected, p, .Pick\n)"
    },
    kinetic_loader: {
      title: "Kinetic loader", file: "src/components/kinetic_loader.blood", category: "Feedback", fit: "A",
      description: "Three coloured drops that hop in turn while something loads.",
      signature: "pub fn kinetic_loader<Msg>(mut v: ui.View<Msg>, key: str, label: str, tick: u64, p: reduikit.Palette)",
      props: [
        ["label", "str", "Loading caption"],
        ["tick", "u64", "Frame counter driving the stagger"]
      ],
      usage: "reduikit.components.kinetic_loader(\n    mut v, \"load\", \"Compiling Blood\", s.tick, p\n)"
    },
    switch_toggle: {
      title: "Switch toggle", file: "src/components/switch_toggle.blood", category: "Inputs & AI", fit: "D",
      description: "An on and off switch with a drop that slides across.",
      signature: "pub fn switch_toggle<Msg>(mut v: ui.View<Msg>, key: str, label: str, on: bool, p: reduikit.Palette, move msg: Msg)",
      props: [
        ["label", "str", "Caption beside the switch"],
        ["on", "bool", "Knob position and track tone"],
        ["msg", "Msg", "Emitted on click"]
      ],
      usage: "reduikit.components.switch_toggle(\n    mut v, \"semantic\", \"Semantic index\", s.on, p, .Toggle\n)"
    },
    ai_composer: {
      title: "AI composer", file: "src/components/ai_composer.blood", category: "Inputs & AI", fit: "A",
      description: "A large prompt box whose corner becomes the send button once you type.",
      signature: "pub fn ai_composer<Msg>(mut v: ui.View<Msg>, key: str, placeholder: str, model: str, ready: bool, p: reduikit.Palette, move send: Msg)",
      props: [
        ["placeholder", "str", "Prompt hint"],
        ["model", "str", "Model chip label"],
        ["ready", "bool", "Enables the send action"],
        ["send", "Msg", "Emitted on send"]
      ],
      usage: "reduikit.components.ai_composer(\n    mut v, \"prompt\", \"Ask your workspace…\",\n    \"reduikit-mini\", s.ready, p, .Send\n)"
    },
    liquid_button: {
      title: "Liquid button", file: "src/components/liquid_button.blood", category: "Buttons", fit: "A",
      description: "A button filled like a tank, with two waves that sink when you hold it down.",
      signature: "pub fn liquid_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, phase: u64, pressed: bool, p: reduikit.Palette, move msg: Msg)",
      props: [
        ["phase", "u64", "Drives organic ink-blob displacement"],
        ["pressed", "bool", "Scale recoil on press"],
        ["msg", "Msg", "Emitted on activation"]
      ],
      usage: "reduikit.components.liquid_button(\n    mut v, \"liquid\", \"Create\",\n    s.tick, s.pressed, p, .Create\n)"
    },
    ascii_glitch_ripple: {
      title: "ASCII glitch ripple", file: "src/components/ascii_glitch_ripple.blood", category: "Display", fit: "A",
      description: "A line of text with a wave of scrambled letters running through it.",
      signature: "pub fn ascii_glitch_ripple<Msg>(mut v: ui.View<Msg>, key: str, text: str, tick: u64, active: bool, p: reduikit.Palette)",
      props: [
        ["text", "str", "Source headline"],
        ["tick", "u64", "Wave position"],
        ["active", "bool", "Enables scramble"]
      ],
      usage: "reduikit.components.ascii_glitch_ripple(\n    mut v, \"glitch\", \"BLOOD NATIVE UI\",\n    s.tick, s.hovered, p\n)"
    },
    highlight_grid: {
      title: "Highlight grid", file: "src/components/highlight_grid.blood", category: "Navigation", fit: "A",
      description: "A board of choices with one red tile that slides to the selection.",
      signature: "pub fn highlight_grid<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], active: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["labels", "[str]", "Cell captions"],
        ["active", "u64", "Clamped highlighted cell"],
        ["pick", "closure", "Maps clicked cell to Msg"]
      ],
      usage: "reduikit.components.highlight_grid(\n    mut v, \"grid\", [\"UI\", \"Motion\", \"Data\", \"AI\"],\n    s.cell, p, .Cell\n)"
    },
    animated_beam: {
      title: "Animated beam", file: "src/components/animated_beam.blood", category: "Display", fit: "A",
      description: "Two stations joined by a pipe, with a red pulse travelling from one to the other.",
      signature: "pub fn animated_beam<Msg>(mut v: ui.View<Msg>, key: str, from: str, to: str, phase: f32, p: reduikit.Palette)",
      props: [
        ["from, to", "str", "Endpoint labels"],
        ["phase", "f32", "Clamped 0..1 beam position"]
      ],
      usage: "reduikit.components.animated_beam(\n    mut v, \"beam\", \"Source\", \"Indexed\",\n    s.phase, p\n)"
    },
    typing_animation: {
      title: "Typing animation", file: "src/components/typing_animation.blood", category: "Display", fit: "A",
      description: "A speech bubble that types its message, then swaps the cursor for a drop.",
      signature: "pub fn typing_animation<Msg>(mut v: ui.View<Msg>, key: str, text: str, chars: u64, p: reduikit.Palette)",
      props: [
        ["text", "str", "Full phrase"],
        ["chars", "u64", "Visible character count, boundary-clamped"]
      ],
      usage: "reduikit.components.typing_animation(\n    mut v, \"type\", \"Compiled in 42 ms\", s.chars, p\n)"
    },
    animated_list: {
      title: "Animated list", file: "src/components/animated_list.blood", category: "Display", fit: "A",
      description: "A feed where the newest item is large and red and older ones step back above it.",
      signature: "pub fn animated_list<Msg>(mut v: ui.View<Msg>, key: str, items: [str], reveal: u64, p: reduikit.Palette)",
      props: [
        ["items", "[str]", "Feed entries"],
        ["reveal", "u64", "Number of visible rows"]
      ],
      usage: "reduikit.components.animated_list(\n    mut v, \"events\", [\"Indexed 128 files\", \"Ready\"], s.reveal, p\n)"
    },
    sparkles_text: {
      title: "Sparkles text", file: "src/components/sparkles_text.blood", category: "Display", fit: "A",
      description: "A headline with three coloured stars turning beside it.",
      signature: "pub fn sparkles_text<Msg>(mut v: ui.View<Msg>, key: str, text: str, tick: u64, p: reduikit.Palette)",
      props: [
        ["text", "str", "Headline"],
        ["tick", "u64", "Sparkle animation phase"]
      ],
      usage: "reduikit.components.sparkles_text(\n    mut v, \"spark\", \"Red UI Kit v0.3\", s.tick, p\n)"
    },
    slide_to_confirm: {
      title: "Slide to confirm", file: "src/components/slide_to_confirm.blood", category: "Inputs & AI", fit: "A",
      description: "A track you drag a knob across to confirm something important.",
      signature: "pub fn slide_to_confirm<Msg>(mut v: ui.View<Msg>, key: str, label: str, progress: f32, p: reduikit.Palette, move confirm: Msg)",
      props: [
        ["progress", "f32", "Clamped 0..1 knob travel"],
        ["confirm", "Msg", "Emitted by the knob"]
      ],
      usage: "reduikit.components.slide_to_confirm(\n    mut v, \"slide\", \"Slide to publish\", s.progress, p, .Publish\n)"
    },
    bento_grid: {
      title: "Bento grid", file: "src/components/bento_grid.blood", category: "Surfaces", fit: "A",
      description: "Uneven tiles with large coloured corners for showing a few features at once.",
      signature: "pub fn bento_grid<Msg>(mut v: ui.View<Msg>, key: str, titles: [str], subtitles: [str], accented: [bool], p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["titles, subtitles", "[str]", "Parallel cell copy"],
        ["accented", "[bool]", "Spotlight highlight flags"],
        ["pick", "closure", "Maps clicked cell to Msg"]
      ],
      usage: "reduikit.components.bento_grid(\n    mut v, \"bento\", titles, subs, accented, p, .Cell\n)"
    },
    hover_reveal_list: {
      title: "Hover reveal list", file: "src/components/hover_reveal_list.blood", category: "Navigation", fit: "A",
      description: "A list of names beside a large poster that changes as you move through them.",
      signature: "pub fn hover_reveal_list<Msg>(mut v: ui.View<Msg>, key: str, items: [str], active: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["items", "[str]", "Row labels"],
        ["active", "u64", "Clamped previewed row"],
        ["pick", "closure", "Maps clicked row to Msg"]
      ],
      usage: "reduikit.components.hover_reveal_list(\n    mut v, \"list\", projects, s.active, p, .Pick\n)"
    },
    toast_stack: {
      title: "Toast stack", file: "src/components/toast_stack.blood", category: "Feedback", fit: "A",
      description: "A pile of notices that shows the front one and how many are waiting.",
      signature: "pub fn toast_stack<Msg>(mut v: ui.View<Msg>, key: str, titles: [str], p: reduikit.Palette)",
      props: [
        ["titles", "[str]", "Up to 3 stacked messages"]
      ],
      usage: "reduikit.components.toast_stack(\n    mut v, \"stack\", [\"Saved\", \"Indexed\", \"Ready\"], p\n)"
    },
    pulse_rings: {
      title: "Pulse rings", file: "src/components/pulse_rings.blood", category: "Feedback", fit: "A",
      description: "Filled ripples spreading from a drop to show that something is live.",
      signature: "pub fn pulse_rings<Msg>(mut v: ui.View<Msg>, key: str, tick: u64, p: reduikit.Palette)",
      props: [
        ["tick", "u64", "Drives the 3-phase expansion"]
      ],
      usage: "reduikit.components.pulse_rings(mut v, \"pulse\", s.tick, p)"
    },
    tilt_card: {
      title: "Tilt card", file: "src/components/tilt_card.blood", category: "Surfaces", fit: "A",
      description: "A thick card that leans towards a corner while its picture shifts in layers.",
      signature: "pub fn tilt_card<Msg>(mut v: ui.View<Msg>, key: str, title: str, subtitle: str, tilt: u64, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())",
      props: [
        ["tilt", "u64", "Direction phase (mod 4)"],
        ["body", "closure", "Nested draw content"]
      ],
      usage: "reduikit.components.tilt_card(mut v, \"tilt\", \"Native 3D\", \"Hover me\", s.tilt, p, |mut v| { ... })"
    },
    ascii_art: {
      title: "ASCII art", file: "src/components/ascii_art.blood", category: "Display", fit: "A",
      description: "A picture made of characters that pours in from the bottom on a red field.",
      signature: "pub fn ascii_art<Msg>(mut v: ui.View<Msg>, key: str, rows: [str], tick: u64, p: reduikit.Palette)",
      props: [
        ["rows", "[str]", "ASCII lines"],
        ["tick", "u64", "Wave phase"]
      ],
      usage: "reduikit.components.ascii_art(mut v, \"art\", rows, s.tick, p)"
    },
    cards_block: {
      title: "Cards block", file: "src/components/cards_block.blood", category: "Surfaces", fit: "D",
      description: "Up to three story cards, each with its own drawing on a flat field of colour.",
      signature: "pub fn cards_block<Msg>(mut v: ui.View<Msg>, key: str, titles: [str], bodies: [str], p: reduikit.Palette)",
      props: [
        ["titles, bodies", "[str]", "Parallel card copy (up to 3)"]
      ],
      usage: "reduikit.components.cards_block(mut v, \"features\", titles, bodies, p)"
    },
    text_hover_effect: {
      title: "Text hover effect", file: "src/components/text_hover_effect.blood", category: "Display", fit: "A",
      description: "A word standing on coloured blocks that rise under the letter you point at.",
      signature: "pub fn text_hover_effect<Msg>(mut v: ui.View<Msg>, key: str, text: str, hover_index: u64, p: reduikit.Palette)",
      props: [
        ["text", "str", "Headline"],
        ["hover_index", "u64", "Wave center character"]
      ],
      usage: "reduikit.components.text_hover_effect(mut v, \"hover\", \"RED UI KIT\", s.hover, p)"
    },
    comet_card: {
      title: "Comet card", file: "src/components/comet_card.blood", category: "Surfaces", fit: "A",
      description: "A card with a comet that loops behind and in front of a planet.",
      signature: "pub fn comet_card<Msg>(mut v: ui.View<Msg>, key: str, title: str, tick: u64, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())",
      props: [
        ["tick", "u64", "Streak phase"],
        ["body", "closure", "Nested draw content"]
      ],
      usage: "reduikit.components.comet_card(mut v, \"comet\", \"Release\", s.tick, p, |mut v| { ... })"
    },
    container_text_flip: {
      title: "Container text flip", file: "src/components/container_text_flip.blood", category: "Display", fit: "A",
      description: "Two words on the faces of a solid block that rolls from one to the other.",
      signature: "pub fn container_text_flip<Msg>(mut v: ui.View<Msg>, key: str, front: str, back: str, progress: f32, p: reduikit.Palette)",
      props: [
        ["front, back", "str", "Two faces"],
        ["progress", "f32", "Clamped 0..1 flip"]
      ],
      usage: "reduikit.components.container_text_flip(mut v, \"flip\", \"Blood\", \"Native\", s.flip, p)"
    },
    draggable_card: {
      title: "Draggable card", file: "src/components/draggable_card.blood", category: "Surfaces", fit: "A",
      description: "A card you can pull around on a stretchy neck of liquid.",
      signature: "pub fn draggable_card<Msg>(mut v: ui.View<Msg>, key: str, title: str, dx: f32, dy: f32, p: reduikit.Palette)",
      props: [
        ["dx, dy", "f32", "Clamped pointer offsets in points"]
      ],
      usage: "reduikit.components.draggable_card(mut v, \"drag\", \"Move me\", s.dx, s.dy, p)"
    },
    footer_four_grids: {
      title: "Footer four grids", file: "src/components/footer_four_grids.blood", category: "Blocks", fit: "D",
      description: "A page footer with a red brand panel beside four tiles of links.",
      signature: "pub fn footer_four_grids<Msg>(mut v: ui.View<Msg>, key: str, brand: str, groups: [str], links: [str], p: reduikit.Palette)",
      props: [
        ["brand", "str", "Brand wordmark"],
        ["groups, links", "[str]", "Up to 3 groups x 3 links"]
      ],
      usage: "reduikit.components.footer_four_grids(mut v, \"footer\", \"Red UI Kit\", groups, links, p)"
    },
    backlight: {
      title: "Backlight", file: "src/components/backlight.blood", category: "Display", fit: "A",
      description: "A dark drop lit from behind by bands of colour that spread with the brightness.",
      signature: "pub fn backlight<Msg>(mut v: ui.View<Msg>, key: str, label: str, intensity: f32, p: reduikit.Palette)",
      props: [
        ["label", "str", "Centered content"],
        ["intensity", "f32", "Clamped 0..1 glow strength"]
      ],
      usage: "reduikit.components.backlight(mut v, \"glow\", \"Blood Native\", 0.8, p)"
    },
    dither_grid: {
      title: "Dither grid", file: "src/components/dither_grid.blood", category: "Display", fit: "A",
      description: "A pond of dots in four sizes and colours that shows rings spreading from a moving point.",
      signature: "pub fn dither_grid<Msg>(mut v: ui.View<Msg>, key: str, cols: u64, rows: u64, tick: u64, p: reduikit.Palette)",
      props: [
        ["cols, rows", "u64", "Clamped so cols*rows <= 144"],
        ["tick", "u64", "Pattern phase"]
      ],
      usage: "reduikit.components.dither_grid(mut v, \"dither\", 16, 9, s.tick, p)"
    },
    particle_field: {
      title: "Particle field", file: "src/components/particle_field.blood", category: "Display", fit: "A",
      description: "Blood cells and bright platelets flowing through a vessel at three depths.",
      signature: "pub fn particle_field<Msg>(mut v: ui.View<Msg>, key: str, count: u64, tick: u64, p: reduikit.Palette)",
      props: [
        ["count", "u64", "Clamped <= 48"],
        ["tick", "u64", "Drift phase"]
      ],
      usage: "reduikit.components.particle_field(mut v, \"particles\", 36, s.tick, p)"
    },
    magic_card: {
      title: "Magic card", file: "src/components/magic_card.blood", category: "Surfaces", fit: "A",
      description: "A card topped with a field of drops that swell and point towards the pointer.",
      signature: "pub fn magic_card<Msg>(mut v: ui.View<Msg>, key: str, title: str, glow_x: f32, glow_y: f32, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())",
      props: [
        ["glow_x, glow_y", "f32", "Clamped 0..1 pointer position"],
        ["body", "closure", "Nested draw content"]
      ],
      usage: "reduikit.components.magic_card(mut v, \"magic\", \"Border glow\", s.gx, s.gy, p, |mut v| { ... })"
    },
    glass_folder_cards: {
      title: "Glass folder cards", file: "src/components/glass_folder_cards.blood", category: "Surfaces", fit: "A",
      description: "Three solid folders in a drawer, where the active one rises and shows its page.",
      signature: "pub fn glass_folder_cards<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], active: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["labels", "[str]", "Up to 4 tab names"],
        ["active", "u64", "Clamped active tab"]
      ],
      usage: "reduikit.components.glass_folder_cards(mut v, \"folders\", labels, s.active, p, .Pick)"
    },
    collapsible_sidebar: {
      title: "Collapsible sidebar", file: "src/components/collapsible_sidebar.blood", category: "Blocks", fit: "A",
      description: "A red sidebar that folds down to initials, with the current item cut out to join the page.",
      signature: "pub fn collapsible_sidebar<Msg>(mut v: ui.View<Msg>, key: str, items: [str], active: u64, expanded: bool, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["items", "[str]", "Nav entries"],
        ["expanded", "bool", "Show label column"],
        ["active", "u64", "Clamped active row"]
      ],
      usage: "reduikit.components.collapsible_sidebar(mut v, \"side\", items, s.active, s.expanded, p, .Pick)"
    },
    widget_grid: {
      title: "Widget grid", file: "src/components/widget_grid.blood", category: "Blocks", fit: "A",
      description: "Four tiles of two widths with small charts, one of which can be lifted and moved.",
      signature: "pub fn widget_grid<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], dragged: u64, dx: f32, dy: f32, p: reduikit.Palette)",
      props: [
        ["labels", "[str]", "Up to 4 widget titles"],
        ["dragged", "u64", "Lifted tile index"],
        ["dx, dy", "f32", "Clamped offsets"]
      ],
      usage: "reduikit.components.widget_grid(mut v, \"widgets\", labels, s.dragged, s.dx, s.dy, p)"
    },
    calendar_grid: {
      title: "Calendar grid", file: "src/components/calendar_grid.blood", category: "Blocks", fit: "A",
      description: "A month of days under a large red date, with the chosen day in a drop.",
      signature: "pub fn calendar_grid<Msg>(mut v: ui.View<Msg>, key: str, month: str, days: u64, selected: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["month", "str", "Header label"],
        ["days", "u64", "Clamped <= 31"],
        ["selected", "u64", "1-based selected day"]
      ],
      usage: "reduikit.components.calendar_grid(mut v, \"cal\", \"December 2026\", 31, s.day, p, .Day)"
    },
    folder_stack: {
      title: "Folder stack", file: "src/components/folder_stack.blood", category: "Surfaces", fit: "A",
      description: "A pile of solid trays seen at an angle, where the chosen one slides out.",
      signature: "pub fn folder_stack<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], active: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["labels", "[str]", "Up to 4 folder names"],
        ["active", "u64", "Clamped active tab"]
      ],
      usage: "reduikit.components.folder_stack(mut v, \"stack\", labels, s.active, p, .Pick)"
    },
    border_beam: {
      title: "Border beam", file: "src/components/border_beam.blood", category: "Surfaces", fit: "A",
      description: "A card with a channel round its edge where a bead of liquid runs laps.",
      signature: "pub fn border_beam<Msg>(mut v: ui.View<Msg>, key: str, title: str, phase: f32, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())",
      props: [
        ["phase", "f32", "Clamped 0..1 perimeter position"],
        ["body", "closure", "Nested draw content"]
      ],
      usage: "reduikit.components.border_beam(mut v, \"beam\", \"Deploy\", s.phase, p, |mut v| { ... })"
    },
    circle_menu: {
      title: "Circle menu", file: "src/components/circle_menu.blood", category: "Navigation", fit: "A",
      description: "Up to eight choices round a red hub, with a neck of liquid reaching to the chosen one.",
      signature: "pub fn circle_menu<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], active: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["labels", "[str]", "Up to 8 satellite labels"],
        ["active", "u64", "Clamped active item"]
      ],
      usage: "reduikit.components.circle_menu(mut v, \"radial\", labels, s.active, p, .Pick)"
    },
    terminal_window: {
      title: "Terminal window", file: "src/components/terminal_window.blood", category: "Blocks", fit: "D",
      description: "Command line output grouped by command, with success and failure in their own colours.",
      signature: "pub fn terminal_window<Msg>(mut v: ui.View<Msg>, key: str, lines: [str], p: reduikit.Palette)",
      props: [
        ["lines", "[str]", "Up to 24 terminal lines"]
      ],
      usage: "reduikit.components.terminal_window(mut v, \"term\", [\"$ blood check\", \"ok: check\"], p)"
    },
    code_diff: {
      title: "Code diff", file: "src/components/code_diff.blood", category: "Display", fit: "D",
      description: "A code change shown as shifted blocks, with removed lines to the left and added lines to the right.",
      signature: "pub fn code_diff<Msg>(mut v: ui.View<Msg>, key: str, lines: [str], p: reduikit.Palette)",
      props: [
        ["lines", "[str]", "Up to 24 diff lines"]
      ],
      usage: "reduikit.components.code_diff(mut v, \"diff\", [\"- let mut x\", \"+ let x\"], p)"
    },
    empty_state: {
      title: "Empty state", file: "src/components/empty_state.blood", category: "Feedback", fit: "D",
      description: "An open box waiting for its first drop, with a plain sentence and one action.",
      signature: "pub fn empty_state<Msg>(mut v: ui.View<Msg>, key: str, title: str, detail: str, p: reduikit.Palette, move action: Msg, action_label: str)",
      props: [
        ["title, detail", "str", "Empty-state copy"],
        ["action_label", "str", "Empty hides the button"]
      ],
      usage: "reduikit.components.empty_state(mut v, \"empty\", \"No projects\", \"Create one to start\", p, .New, \"New\")"
    },
    mechanical_keyboard: {
      title: "Mechanical keyboard", file: "src/components/mechanical_keyboard.blood", category: "Keyboard", fit: "A",
      description: "A full keyboard of tall sculpted keys in a coloured case, with a strip that names the key you press.",
      signature: "pub fn mechanical_keyboard<Msg>(mut v: ui.View<Msg>, key: str, active_code: str, theme: KeyboardTheme, p: reduikit.Palette, on_key: |str| -> Msg)",
      props: [
        ["active_code", "str", "Currently pressed key code (e.g. KeyA, Space, Escape)"],
        ["theme", "KeyboardTheme", "Classic, Crimson, Dolch, or Scarlet colorway"],
        ["on_key", "|str| -> Msg", "Callback emitted on key press"]
      ],
      usage: "reduikit.components.mechanical_keyboard(mut v, \"kb\", s.active_key, .Crimson, p, .KeyPress)"
    },
    particle_scene: {
      title: "Particle scene", file: "src/components/particle_scene.blood", category: "Particles", fit: "A",
      description: "A stage where a cloud of beads gathers into a drop, cube, ball, heart or ring.",
      signature: "pub fn particle_scene<Msg>(mut v: ui.View<Msg>, key: str, shape: u64, phase: f32, tick: u64, burst: f32, p: reduikit.Palette)",
      props: [
        ["shape", "u64", "Active form: 0 blood drop, 1 cube, 2 sphere, 3 heart, 4 torus (clamped)"],
        ["phase", "f32", "Journey progress 0..1 (clamped) driving the orbit arc"],
        ["tick", "u64", "Frame counter at 60 ticks per second"],
        ["burst", "f32", "Energy pulse 0..1 — expands the flock, adds rings and embers"]
      ],
      usage: "reduikit.components.particle_scene(mut v, \"scene\", s.shape, s.phase, s.tick, s.burst, p)"
    },
    particle_glyph: {
      title: "Particle glyph", file: "src/components/particle_glyph.blood", category: "Particles", fit: "A",
      description: "A blood drop made of beads, with a red level that laps inside it.",
      signature: "pub fn particle_glyph<Msg>(mut v: ui.View<Msg>, key: str, tick: u64, burst: f32, p: reduikit.Palette)",
      props: [
        ["tick", "u64", "Frame counter at 60 ticks per second"],
        ["burst", "f32", "Energy pulse 0..1 — expands the flock and brightens particles"]
      ],
      usage: "reduikit.components.particle_glyph(mut v, \"glyph\", s.tick, s.burst, p)"
    },
    particle_cube: {
      title: "Particle cube", file: "src/components/particle_cube.blood", category: "Particles", fit: "A",
      description: "A cube of beads with colour rolling from corner to corner.",
      signature: "pub fn particle_cube<Msg>(mut v: ui.View<Msg>, key: str, tick: u64, burst: f32, p: reduikit.Palette)",
      props: [
        ["tick", "u64", "Frame counter at 60 ticks per second"],
        ["burst", "f32", "Energy pulse 0..1 — expands the flock and brightens particles"]
      ],
      usage: "reduikit.components.particle_cube(mut v, \"cube\", s.tick, s.burst, p)"
    },
    particle_sphere: {
      title: "Particle sphere", file: "src/components/particle_sphere.blood", category: "Particles", fit: "A",
      description: "A striped ball of beads that spins and bursts apart.",
      signature: "pub fn particle_sphere<Msg>(mut v: ui.View<Msg>, key: str, tick: u64, burst: f32, p: reduikit.Palette)",
      props: [
        ["tick", "u64", "Frame counter at 60 ticks per second"],
        ["burst", "f32", "Energy pulse 0..1 — expands the flock and brightens particles"]
      ],
      usage: "reduikit.components.particle_sphere(mut v, \"sphere\", s.tick, s.burst, p)"
    },
    particle_heart: {
      title: "Particle heart", file: "src/components/particle_heart.blood", category: "Particles", fit: "A",
      description: "A heart made of beads that beats, and scatters when you burst it.",
      signature: "pub fn particle_heart<Msg>(mut v: ui.View<Msg>, key: str, tick: u64, burst: f32, p: reduikit.Palette)",
      props: [
        ["tick", "u64", "Frame counter at 60 ticks per second"],
        ["burst", "f32", "Energy pulse 0..1 — expands the flock and brightens particles"]
      ],
      usage: "reduikit.components.particle_heart(mut v, \"heart\", s.tick, s.burst, p)"
    },
    particle_torus: {
      title: "Particle torus", file: "src/components/particle_torus.blood", category: "Particles", fit: "A",
      description: "A fat ring of beads with candy stripes that roll around it.",
      signature: "pub fn particle_torus<Msg>(mut v: ui.View<Msg>, key: str, tick: u64, burst: f32, p: reduikit.Palette)",
      props: [
        ["tick", "u64", "Frame counter at 60 ticks per second"],
        ["burst", "f32", "Energy pulse 0..1 — expands the flock and brightens particles"]
      ],
      usage: "reduikit.components.particle_torus(mut v, \"torus\", s.tick, s.burst, p)"
    },
    text_editor: {
      title: "Text editor", file: "src/components/text_editor.blood", category: "Inputs & AI", fit: "D",
      description: "A writing page for prose or code, with line and character counts.",
      signature: "pub fn text_editor<Msg>(mut v: ui.View<Msg>, key: str, label: str, doc: ui.SharedDocument, owner: ui.authority.Owner, text: str, cfg: TextEditorConfig, p: reduikit.Palette)",
      props: [
        ["doc, owner", "SharedDocument, Owner", "Authoritative document and mounted pane owner from pkg/ui/editor.blood"],
        ["text", "str", "Committed text mirror used for live line and character counts"],
        ["cfg", "TextEditorConfig", "title, height, mono, show_stats, read_only"]
      ],
      usage: "reduikit.components.text_editor(mut v, \"notes\", \"Notes\", s.doc, s.pane, s.text, TextEditorConfig.default(), p)"
    },
    markdown_editor: {
      title: "Markdown editor", file: "src/components/markdown_editor.blood", category: "Inputs & AI", fit: "D",
      description: "A Markdown editor with the formatted page shown beside your text.",
      signature: "pub fn markdown_editor<Msg>(mut v: ui.View<Msg>, key: str, title: str, doc: ui.SharedDocument, owner: ui.authority.Owner, preview_lines: [str], mode: MarkdownMode, height: f32, p: reduikit.Palette, on_mode: |MarkdownMode| -> Msg, on_action: |MarkdownAction| -> Msg)",
      props: [
        ["mode", "MarkdownMode", "Write, Split, or Preview layout"],
        ["preview_lines", "[str]", "Bounded line slice rendered by markdown_preview (up to 64 rows)"],
        ["on_action", "|MarkdownAction| -> Msg", "Toolbar action emitted so the host commits ui.doc.Edit"]
      ],
      usage: "reduikit.components.markdown_editor(mut v, \"md\", \"README.md\", s.doc, s.pane, s.lines, s.mode, 300.0, p, .SetMode, .Format)"
    },
    galaxy: {
      title: "Galaxy", file: "src/components/galaxy.blood", category: "Shaders", fit: "W",
      description: "A tilted pinwheel of bright round stars turning around a marigold sun on a blood red sky.",
      signature: "pub fn galaxy<Msg>(mut v: ui.View<Msg>, key: str, density: f32, warp: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["density", "f32", "Star layer density 0..1"],
        ["warp", "f32", "Warp jump streak strength 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.galaxy(\n    mut v, \"galaxy\", 0.7, 0.4, s.tick, p\n)"
    },
    light_tunnel: {
      title: "Light tunnel", file: "src/components/light_tunnel.blood", category: "Shaders", fit: "W",
      description: "Fly through nested drop-shaped gates in red, marigold, white and sky towards a small light.",
      signature: "pub fn light_tunnel<Msg>(mut v: ui.View<Msg>, key: str, speed: f32, glow: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["speed", "f32", "Flight speed 0..1"],
        ["glow", "f32", "Comet luminance 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.light_tunnel(\n    mut v, \"tunnel\", 0.6, 0.8, s.tick, p\n)"
    },
    prismatic_burst: {
      title: "Prismatic burst", file: "src/components/prismatic_burst.blood", category: "Shaders", fit: "W",
      description: "Petals of red, white and marigold burst from one corner and reach for the pointer.",
      signature: "pub fn prismatic_burst<Msg>(mut v: ui.View<Msg>, key: str, rays: u64, intensity: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["rays", "u64", "Ray fan count"],
        ["intensity", "f32", "Spectral brightness 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.prismatic_burst(\n    mut v, \"burst\", 12u64, 0.8, s.tick, p\n)"
    },
    light_pillar: {
      title: "Light pillar", file: "src/components/light_pillar.blood", category: "Shaders", fit: "W",
      description: "A column of stacked pill-shaped lights that breathe in turn and lean towards the pointer.",
      signature: "pub fn light_pillar<Msg>(mut v: ui.View<Msg>, key: str, width: f32, glow: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["width", "f32", "Column radius 0..1"],
        ["glow", "f32", "Aura intensity 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.light_pillar(\n    mut v, \"pillar\", 0.5, 0.7, s.tick, p\n)"
    },
    liquid_ether: {
      title: "Liquid ether", file: "src/components/liquid_ether.blood", category: "Shaders", fit: "W",
      description: "Two thick liquids reach across a blue gap, stretch into necks and pinch off glossy drops.",
      signature: "pub fn liquid_ether<Msg>(mut v: ui.View<Msg>, key: str, force: f32, viscosity: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["force", "f32", "Cursor impulse 0..1"],
        ["viscosity", "f32", "Fluid damping 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.liquid_ether(\n    mut v, \"ether\", 0.7, 0.3, s.tick, p\n)"
    },
    prism: {
      title: "Prism", file: "src/components/prism.blood", category: "Shaders", fit: "W",
      description: "Three solid prisms turn on a pale table and throw fans of coloured light across it.",
      signature: "pub fn prism<Msg>(mut v: ui.View<Msg>, key: str, scale: f32, glow: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["scale", "f32", "Prism scale 0..1"],
        ["glow", "f32", "Dispersion bloom 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.prism(\n    mut v, \"prism\", 0.8, 0.75, s.tick, p\n)"
    },
    iridescence: {
      title: "Iridescence", file: "src/components/iridescence.blood", category: "Shaders", fit: "W",
      description: "A sheet of overlapping scales that shifts from red to marigold, pearl and sky as light rolls over it.",
      signature: "pub fn iridescence<Msg>(mut v: ui.View<Msg>, key: str, amplitude: f32, speed: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["amplitude", "f32", "Fold distortion 0..1"],
        ["speed", "f32", "Phase speed 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.iridescence(\n    mut v, \"irid\", 0.5, 0.6, s.tick, p\n)"
    },
    silk: {
      title: "Silk", file: "src/components/silk.blood", category: "Shaders", fit: "W",
      description: "Two long silk ribbons roll across a marigold field, showing a white or sky back with each twist.",
      signature: "pub fn silk<Msg>(mut v: ui.View<Msg>, key: str, sheen: f32, speed: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["sheen", "f32", "Specular highlight 0..1"],
        ["speed", "f32", "Drift speed 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.silk(\n    mut v, \"silk\", 0.8, 0.5, s.tick, p\n)"
    },
    lightning: {
      title: "Lightning", file: "src/components/lightning.blood", category: "Shaders", fit: "W",
      description: "Chunky marigold bolts strike from a white cloud through falling drops, and land where you click.",
      signature: "pub fn lightning<Msg>(mut v: ui.View<Msg>, key: str, intensity: f32, branches: u64, tick: u64, p: reduikit.Palette)",
      props: [
        ["intensity", "f32", "Arc energy 0..1"],
        ["branches", "u64", "Fork count"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.lightning(\n    mut v, \"bolt\", 0.85, 6u64, s.tick, p\n)"
    },
    plasma_wave: {
      title: "Plasma wave", file: "src/components/plasma_wave.blood", category: "Shaders", fit: "W",
      description: "Red and white cells ride golden plasma through a winding vessel that bulges with each pulse.",
      signature: "pub fn plasma_wave<Msg>(mut v: ui.View<Msg>, key: str, speed: f32, amplitude: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["speed", "f32", "Ribbon drift 0..1"],
        ["amplitude", "f32", "Wave sweep 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.plasma_wave(\n    mut v, \"pwave\", 0.6, 0.7, s.tick, p\n)"
    },
    magic_rings: {
      title: "Magic rings", file: "src/components/magic_rings.blood", category: "Shaders", fit: "W",
      description: "Solid rings stay linked in a chain while they bob, and glint where they cross.",
      signature: "pub fn magic_rings<Msg>(mut v: ui.View<Msg>, key: str, rings: u64, pulse: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["rings", "u64", "Ring count"],
        ["pulse", "f32", "Expansion energy 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.magic_rings(\n    mut v, \"mrings\", 8u64, 0.6, s.tick, p\n)"
    },
    dark_veil: {
      title: "Dark veil", file: "src/components/dark_veil.blood", category: "Shaders", fit: "W",
      description: "Sheer blood red curtains sway and part around the pointer to show a marigold moon.",
      signature: "pub fn dark_veil<Msg>(mut v: ui.View<Msg>, key: str, warp: f32, speed: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["warp", "f32", "Field warp 0..1"],
        ["speed", "f32", "Flow speed 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.dark_veil(\n    mut v, \"dveil\", 0.7, 0.5, s.tick, p\n)"
    },
    grid_scan: {
      title: "Grid scan", file: "src/components/grid_scan.blood", category: "Shaders", fit: "W",
      description: "A bar of light sweeps across small tiles, swelling them and revealing a hidden drop.",
      signature: "pub fn grid_scan<Msg>(mut v: ui.View<Msg>, key: str, depth: f32, scan_pos: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["depth", "f32", "Corridor depth 0..1"],
        ["scan_pos", "f32", "Scan sweep 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.grid_scan(\n    mut v, \"gscan\", 0.7, 0.5, s.tick, p\n)"
    },
    acid_squares: {
      title: "Acid squares", file: "src/components/acid_squares.blood", category: "Shaders", fit: "W",
      description: "A bright patchwork of nested squares that twist one after another in a rolling wave.",
      signature: "pub fn acid_squares<Msg>(mut v: ui.View<Msg>, key: str, density: u64, wave: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["density", "u64", "Grid density"],
        ["wave", "f32", "Height amplitude 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.acid_squares(\n    mut v, \"acid\", 8u64, 0.7, s.tick, p\n)"
    },
    heatwave: {
      title: "Heatwave", file: "src/components/heatwave.blood", category: "Shaders", fit: "W",
      description: "A red sun wobbles in hot air above the dunes, and each click sends a surge of heat through it.",
      signature: "pub fn heatwave<Msg>(mut v: ui.View<Msg>, key: str, heat: f32, arcs: u64, tick: u64, p: reduikit.Palette)",
      props: [
        ["heat", "f32", "Thermal glow 0..1"],
        ["arcs", "u64", "Arc count"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.heatwave(\n    mut v, \"heat\", 0.8, 10u64, s.tick, p\n)"
    },
    sliced_waves: {
      title: "Sliced waves", file: "src/components/sliced_waves.blood", category: "Shaders", fit: "W",
      description: "Stacked strips of colour with round ends slide past each other to draw a moving wave.",
      signature: "pub fn sliced_waves<Msg>(mut v: ui.View<Msg>, key: str, slices: u64, amplitude: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["slices", "u64", "Bar slice count"],
        ["amplitude", "f32", "Wave lift 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.sliced_waves(\n    mut v, \"swaves\", 14u64, 0.65, s.tick, p\n)"
    },
    pixel_blast: {
      title: "Pixel blast", file: "src/components/pixel_blast.blood", category: "Shaders", fit: "W",
      description: "A pixel drop that blows into tumbling squares when clicked, then pulls itself back together.",
      signature: "pub fn pixel_blast<Msg>(mut v: ui.View<Msg>, key: str, pixel_size: f32, density: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["pixel_size", "f32", "Block scale 0..1"],
        ["density", "f32", "Cloud density 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.pixel_blast(\n    mut v, \"pblast\", 0.5, 0.7, s.tick, p\n)"
    },
    flux_lines: {
      title: "Flux lines", file: "src/components/flux_lines.blood", category: "Shaders", fit: "W",
      description: "A field of needles lines up between a red and a blue magnet, and one of them follows the pointer.",
      signature: "pub fn flux_lines<Msg>(mut v: ui.View<Msg>, key: str, curl: f32, lines: u64, tick: u64, p: reduikit.Palette)",
      props: [
        ["curl", "f32", "Magnetic curl 0..1"],
        ["lines", "u64", "Field line count"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.flux_lines(\n    mut v, \"flux\", 0.6, 12u64, s.tick, p\n)"
    },
    splash_cursor: {
      title: "Splash cursor", file: "src/components/splash_cursor.blood", category: "Shaders", fit: "W",
      description: "Move to leave round beads of paint behind the pointer, and click to throw a big splat.",
      signature: "pub fn splash_cursor<Msg>(mut v: ui.View<Msg>, key: str, swirl: f32, radius: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["swirl", "f32", "Vorticity curl 0..1"],
        ["radius", "f32", "Splat radius 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.splash_cursor(\n    mut v, \"splash\", 0.8, 0.5, s.tick, p\n)"
    },
    ghost_fibers: {
      title: "Ghost fibers", file: "src/components/ghost_fibers.blood", category: "Shaders", fit: "W",
      description: "Three ghosts made of loose hanging threads that sway, flare out and watch the pointer.",
      signature: "pub fn ghost_fibers<Msg>(mut v: ui.View<Msg>, key: str, ribbons: u64, depth: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["ribbons", "u64", "Fiber strand count"],
        ["depth", "f32", "Depth focus spread 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.ghost_fibers(\n    mut v, \"ghost\", 10u64, 0.7, s.tick, p\n)"
    },
    aurora: {
      title: "Aurora", file: "src/components/aurora.blood", category: "Shaders", fit: "W",
      description: "Folded curtains of northern light that sway above a lit house and a lake.",
      signature: "pub fn aurora<Msg>(mut v: ui.View<Msg>, key: str, amplitude: f32, blend: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["amplitude", "f32", "Ribbon wave height 0..1"],
        ["blend", "f32", "Softness between sky and glow 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.aurora(\n    mut v, \"aurora\", 0.7, 0.5, s.tick, p\n)"
    },
    balatro: {
      title: "Balatro", file: "src/components/balatro.blood", category: "Shaders", fit: "W",
      description: "A whirlpool of bold paint that carries card suits around its eye.",
      signature: "pub fn balatro<Msg>(mut v: ui.View<Msg>, key: str, swirl: f32, pixel_size: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["swirl", "f32", "Vortex twist strength 0..1"],
        ["pixel_size", "f32", "Pixel block granularity"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.balatro(\n    mut v, \"balatro\", 0.6, 4.0, s.tick, p\n)"
    },
    ferrofluid: {
      title: "Ferrofluid", file: "src/components/ferrofluid.blood", category: "Shaders", fit: "W",
      description: "A glossy ball of magnetic fluid that throws spikes at a magnet circling around it.",
      signature: "pub fn ferrofluid<Msg>(mut v: ui.View<Msg>, key: str, intensity: f32, spikes: u64, tick: u64, p: reduikit.Palette)",
      props: [
        ["intensity", "f32", "Magnetic field strength 0..1"],
        ["spikes", "u64", "Spike count (clamped safely)"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.ferrofluid(\n    mut v, \"ferro\", 0.8, 12u64, s.tick, p\n)"
    },
    molten_metal: {
      title: "Molten metal", file: "src/components/molten_metal.blood", category: "Shaders", fit: "W",
      description: "A ladle pours glowing metal into a mould while finished bars cool beside it.",
      signature: "pub fn molten_metal<Msg>(mut v: ui.View<Msg>, key: str, heat: f32, flow: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["heat", "f32", "Core luminance intensity 0..1"],
        ["flow", "f32", "Filament advection speed 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.molten_metal(\n    mut v, \"molten\", 0.75, 0.5, s.tick, p\n)"
    },
    liquid_chrome: {
      title: "Liquid chrome", file: "src/components/liquid_chrome.blood", category: "Shaders", fit: "W",
      description: "A wobbling pool of liquid chrome with bold reflections and small satellites.",
      signature: "pub fn liquid_chrome<Msg>(mut v: ui.View<Msg>, key: str, speed: f32, amplitude: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["speed", "f32", "Flow speed 0..1"],
        ["amplitude", "f32", "Wave distortion 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.liquid_chrome(\n    mut v, \"chrome\", 0.5, 0.6, s.tick, p\n)"
    },
    topography: {
      title: "Topography", file: "src/components/topography.blood", category: "Shaders", fit: "W",
      description: "A paper-cut island whose stacked layers rise with the height you set.",
      signature: "pub fn topography<Msg>(mut v: ui.View<Msg>, key: str, elevation: f32, levels: u64, tick: u64, p: reduikit.Palette)",
      props: [
        ["elevation", "f32", "Ridge height 0..1"],
        ["levels", "u64", "Contour line count"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.topography(\n    mut v, \"topo\", 0.7, 8u64, s.tick, p\n)"
    },
    crt_warp: {
      title: "CRT warp", file: "src/components/crt_warp.blood", category: "Shaders", fit: "W",
      description: "A little television with a curved tube, colour bars and a bouncing drop.",
      signature: "pub fn crt_warp<Msg>(mut v: ui.View<Msg>, key: str, curvature: f32, scanlines: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["curvature", "f32", "Tube barrel warp 0..1"],
        ["scanlines", "f32", "Scanline contrast 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.crt_warp(\n    mut v, \"crt\", 0.4, 0.7, s.tick, p\n)"
    },
    holo_mosaic: {
      title: "Holo mosaic", file: "src/components/holo_mosaic.blood", category: "Shaders", fit: "W",
      description: "A wall of 3D blocks that changes colour like foil as light sweeps across.",
      signature: "pub fn holo_mosaic<Msg>(mut v: ui.View<Msg>, key: str, tiles: u64, shimmer: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["tiles", "u64", "Mosaic density"],
        ["shimmer", "f32", "Spectral glint intensity 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.holo_mosaic(\n    mut v, \"holo\", 24u64, 0.8, s.tick, p\n)"
    },
    light_rays: {
      title: "Light rays", file: "src/components/light_rays.blood", category: "Shaders", fit: "W",
      description: "Sunlight that slants through arched windows and lands in pools on the floor.",
      signature: "pub fn light_rays<Msg>(mut v: ui.View<Msg>, key: str, spread: f32, intensity: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["spread", "f32", "Beam cone width 0..1"],
        ["intensity", "f32", "Ray brightness 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.light_rays(\n    mut v, \"rays\", 0.6, 0.8, s.tick, p\n)"
    },
    radar: {
      title: "Radar", file: "src/components/radar.blood", category: "Shaders", fit: "W",
      description: "A tilted radar dish where contacts pop up as pins when the beam passes.",
      signature: "pub fn radar<Msg>(mut v: ui.View<Msg>, key: str, sweep_speed: f32, contacts: u64, tick: u64, p: reduikit.Palette)",
      props: [
        ["sweep_speed", "f32", "Sweep rotation speed 0..1"],
        ["contacts", "u64", "Active target blips"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.radar(\n    mut v, \"radar\", 0.5, 6u64, s.tick, p\n)"
    },
    meta_balls: {
      title: "Meta balls", file: "src/components/meta_balls.blood", category: "Display", fit: "W",
      description: "Blobs of goo that rise and fall between two pools, stretching before they snap.",
      signature: "pub fn meta_balls<Msg>(mut v: ui.View<Msg>, key: str, count: u64, merge: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["count", "u64", "Blob count"],
        ["merge", "f32", "Metaball threshold blend 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.meta_balls(\n    mut v, \"meta\", 5u64, 0.7, s.tick, p\n)"
    },
    electric_border: {
      title: "Electric border", file: "src/components/electric_border.blood", category: "Surfaces", fit: "A",
      description: "A card ringed with studs, and lightning that jumps between them.",
      signature: "pub fn electric_border<Msg>(mut v: ui.View<Msg>, key: str, label: str, chaos: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["label", "str", "Card caption"],
        ["chaos", "f32", "Arc turbulence 0..1"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.electric_border(\n    mut v, \"eb\", \"High voltage\", 0.5, s.tick, p\n)"
    },
    hold_button: {
      title: "Hold button", file: "src/components/hold_button.blood", category: "Buttons", fit: "A",
      description: "A thick block you hold to push down until it sits flush and the action is confirmed.",
      signature: "pub fn hold_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, progress: f32, done: bool, p: reduikit.Palette, move msg: Msg)",
      props: [
        ["label", "str", "Action caption"],
        ["progress", "f32", "Fill ratio 0..1"],
        ["done", "bool", "Confirmed state"],
        ["msg", "Msg", "Message on confirm"]
      ],
      usage: "reduikit.components.hold_button(\n    mut v, \"hb\", \"Hold to purge\", s.fill, s.done, p, .Purge\n)"
    },
    slosh_gauge: {
      title: "Slosh gauge", file: "src/components/slosh_gauge.blood", category: "Data", fit: "A",
      description: "A glass jar of liquid that shows a level and sloshes when it moves.",
      signature: "pub fn slosh_gauge<Msg>(mut v: ui.View<Msg>, key: str, label: str, level: f32, tilt: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["label", "str", "Metric label"],
        ["level", "f32", "Fill level 0..1"],
        ["tilt", "f32", "Meniscus slosh angle"],
        ["tick", "u64", "Frame clock"]
      ],
      usage: "reduikit.components.slosh_gauge(\n    mut v, \"sg\", \"Load\", 0.62, 0.2, s.tick, p\n)"
    },
    agent_trace: {
      title: "Agent trace", file: "src/components/agent_trace.blood", category: "Inputs & AI", fit: "D",
      description: "A running log of what an agent did, with a step that waits for your approval.",
      signature: "pub fn agent_trace<Msg>(mut v: ui.View<Msg>, key: str, status: u64, label: str, seconds: f32, expanded: bool, p: reduikit.Palette)",
      props: [
        ["status", "u64", "0 thinking, 1 verifying, 2 done, 3 stopped"],
        ["label", "str", "Current reasoning step"],
        ["seconds", "f32", "Elapsed reasoning time"],
        ["expanded", "bool", "Show the trace rows"]
      ],
      usage: "reduikit.components.agent_trace(\n    mut v, \"trace\", 0u64, \"Reading the calendar\",\n    2.4, true, p\n)"
    },
    hypnotic_pattern: {
      title: "Hypnotic pattern", file: "src/components/hypnotic_pattern.blood", category: "Display", fit: "D",
      description: "Six moving patterns: drops, rings, spiral, checks, waves and rays.",
      signature: "pub fn hypnotic_pattern<Msg>(mut v: ui.View<Msg>, key: str, style: u64, tiles: u64, tick: u64, p: reduikit.Palette)",
      props: [
        ["style", "u64", "0 lotus, 1 moiré, 2 spiral, 3 checker, 4 lattice, 5 rays"],
        ["tiles", "u64", "Tile repetitions"],
        ["tick", "u64", "Loop clock"]
      ],
      usage: "reduikit.components.hypnotic_pattern(\n    mut v, \"tile\", 0u64, 2u64,\n    s.tick, p\n)"
    },
    photo_dither: {
      title: "Photo dither", file: "src/components/photo_dither.blood", category: "Display", fit: "D",
      description: "A picture printed in dots, lines or dashes, with coarse or fine grain.",
      signature: "pub fn photo_dither<Msg>(mut v: ui.View<Msg>, key: str, mode: u64, cell: u64, level: f32, p: reduikit.Palette)",
      props: [
        ["mode", "u64", "0 Bayer, 1 Atkinson, 2 Floyd, 3 halftone, 4 duotone, 5 ASCII"],
        ["cell", "u64", "Sample cell size"],
        ["level", "f32", "Contrast / threshold bias"]
      ],
      usage: "reduikit.components.photo_dither(\n    mut v, \"dither\", 1u64, 3u64,\n    1.15, p\n)"
    },
    dot_sphere_orb: {
      title: "Dot sphere orb", file: "src/components/dot_sphere_orb.blood", category: "Particles", fit: "W",
      description: "A ball of beads that listens, thinks, speaks and works in its own way.",
      signature: "pub fn dot_sphere_orb<Msg>(mut v: ui.View<Msg>, key: str, state: u64, amplitude: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["state", "u64", "0 idle, 1 listening, 2 thinking, 3 speaking, 4 working"],
        ["amplitude", "f32", "Voice ripple strength 0..1"],
        ["tick", "u64", "Rotation clock"]
      ],
      usage: "reduikit.components.dot_sphere_orb(\n    mut v, \"orb\", 3u64, s.amp,\n    s.tick, p\n)"
    },
    split_flap_board: {
      title: "Split-flap board", file: "src/components/split_flap_board.blood", category: "Display", fit: "D",
      description: "Station-board tiles that flip over, one after another, to spell a message.",
      signature: "pub fn split_flap_board<Msg>(mut v: ui.View<Msg>, key: str, text: str, flip: f32, accent: bool, p: reduikit.Palette)",
      props: [
        ["text", "str", "Row of characters"],
        ["flip", "f32", "0..1 flap transition progress"],
        ["accent", "bool", "Highlight the active row"]
      ],
      usage: "reduikit.components.split_flap_board(\n    mut v, \"board\", \"RED UI KIT 0.0.25\",\n    s.flip, true, p\n)"
    },
    fluted_glass: {
      title: "Fluted glass", file: "src/components/fluted_glass.blood", category: "Surfaces", fit: "W",
      description: "A ribbed glass pane that slides over a landscape and bends the view behind it.",
      signature: "pub fn fluted_glass<Msg>(mut v: ui.View<Msg>, key: str, ribs: u64, cover: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["ribs", "u64", "Flute count across the pane"],
        ["cover", "f32", "0..1 pane coverage"],
        ["tick", "u64", "Caustic drift clock"]
      ],
      usage: "reduikit.components.fluted_glass(\n    mut v, \"glass\", 24u64, 0.7,\n    s.tick, p\n)"
    },
    sticker_peel: {
      title: "Sticker peel", file: "src/components/sticker_peel.blood", category: "Surfaces", fit: "A",
      description: "A sticker you can peel back from its sheet until it comes off.",
      signature: "pub fn sticker_peel<Msg>(mut v: ui.View<Msg>, key: str, label: str, peel: f32, detached: bool, round: bool, p: reduikit.Palette)",
      props: [
        ["label", "str", "Sticker face caption"],
        ["peel", "f32", "0..1 corner curl"],
        ["detached", "bool", "Pulled-off state"],
        ["round", "bool", "Circular die-cut"]
      ],
      usage: "reduikit.components.sticker_peel(\n    mut v, \"sticker\", \"RED UI KIT\",\n    s.peel, s.detached, true, p\n)"
    },
    gooey_menu: {
      title: "Gooey menu", file: "src/components/gooey_menu.blood", category: "Navigation", fit: "A",
      description: "A round button that drips its menu out as liquid pills.",
      signature: "pub fn gooey_menu<Msg>(mut v: ui.View<Msg>, key: str, selected: u64, progress: f32, expanded: bool, p: reduikit.Palette)",
      props: [
        ["selected", "u64", "Selected option index"],
        ["progress", "f32", "0..1 drop and merge progress"],
        ["expanded", "bool", "Show option rows"]
      ],
      usage: "reduikit.components.gooey_menu(\n    mut v, \"menu\", s.selected,\n    s.progress, s.open, p\n)"
    },
    crystal_prompt: {
      title: "Crystal prompt", file: "src/components/crystal_prompt.blood", category: "Inputs & AI", fit: "A",
      description: "A prompt box with crystals that rise while it listens and lean from the pointer.",
      signature: "pub fn crystal_prompt<Msg>(mut v: ui.View<Msg>, key: str, text: str, model: str, listening: bool, hover_x: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["text", "str", "Current prompt text"],
        ["model", "str", "Active model chip"],
        ["listening", "bool", "Voice listening state"],
        ["hover_x", "f32", "Normalized pointer X for the crystal spire"],
        ["tick", "u64", "Wave animation clock"]
      ],
      usage: "reduikit.components.crystal_prompt(\n    mut v, \"prompt\", s.text, \"Auto\",\n    true, s.hover_x, s.tick, p\n)"
    },
    agent_face: {
      title: "Agent face", file: "src/components/agent_face.blood", category: "Inputs & AI", fit: "A",
      description: "A blood-drop character that follows the pointer and pulls six faces.",
      signature: "pub fn agent_face<Msg>(mut v: ui.View<Msg>, key: str, state: u64, gaze_x: f32, gaze_y: f32, level: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["state", "u64", "Expression 0..5"],
        ["gaze_x", "f32", "Horizontal eye/head turn -1..1"],
        ["gaze_y", "f32", "Vertical eye/head turn -1..1"],
        ["level", "f32", "Voice amplitude 0..1"],
        ["tick", "u64", "Ambient clock"]
      ],
      usage: "reduikit.components.agent_face(\n    mut v, \"face\", 1u64, s.gaze_x, s.gaze_y,\n    s.level, s.tick, p\n)"
    },
    agent_state_orb: {
      title: "Agent state orb", file: "src/components/agent_state_orb.blood", category: "Inputs & AI", fit: "A",
      description: "Fourteen beads that regroup into a small picture for each agent action.",
      signature: "pub fn agent_state_orb<Msg>(mut v: ui.View<Msg>, key: str, action: u64, from: u64, morph: f32, tick: u64, p: reduikit.Palette)",
      props: [
        ["action", "u64", "Target formation 0..8"],
        ["from", "u64", "Previous formation for the morph"],
        ["morph", "f32", "0..1 morph progress"],
        ["tick", "u64", "Ambient motion clock"]
      ],
      usage: "reduikit.components.agent_state_orb(\n    mut v, \"orb\", 0u64, 3u64, s.morph,\n    s.tick, p\n)"
    },
    specular_button: {
      title: "Specular button", file: "src/components/specular_button.blood", category: "Buttons", fit: "A",
      description: "A button cut in facets like a stone, with a light that follows the pointer across them.",
      signature: "pub fn specular_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, glow: f32, p: reduikit.Palette, move msg: Msg)",
      props: [
        ["label", "str", "Button caption"],
        ["glow", "f32", "Pointer-driven highlight intensity 0..1"],
        ["msg", "Msg", "Message emitted on press"]
      ],
      usage: "reduikit.components.specular_button(\n    mut v, \"deploy\", \"Deploy to production\", s.glow, p, .Deploy\n)"
    },
    fuse_button: {
      title: "Fuse button", file: "src/components/fuse_button.blood", category: "Buttons", fit: "A",
      description: "A two-step button whose coiled fuse burns inwards, so you can stop it before it acts and undo it after.",
      signature: "pub fn fuse_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, progress: f32, done: bool, p: reduikit.Palette, move arm: Msg, move undo: Msg)",
      props: [
        ["label", "str", "Idle action caption"],
        ["progress", "f32", "Fuse burn progress 0..1"],
        ["done", "bool", "Completed state showing Undo"],
        ["arm, undo", "Msg", "First press and undo messages"]
      ],
      usage: "reduikit.components.fuse_button(\n    mut v, \"erase\", \"Erase workspace\", s.fuse, s.done, p, .ArmErase, .UndoErase\n)"
    },
    pulse_heart: {
      title: "Pulse heart", file: "src/components/pulse_heart.blood", category: "Buttons", fit: "A",
      description: "A like button that floods red, beats once and throws off coloured drops.",
      signature: "pub fn pulse_heart<Msg>(mut v: ui.View<Msg>, key: str, count: u32, liked: bool, p: reduikit.Palette, move toggle: Msg)",
      props: [
        ["count", "u32", "Current like total"],
        ["liked", "bool", "Highlighted state"],
        ["toggle", "Msg", "Message emitted on press"]
      ],
      usage: "reduikit.components.pulse_heart(\n    mut v, \"like\", s.likes, s.liked, p, .ToggleLike\n)"
    },
    sling_button: {
      title: "Sling button", file: "src/components/sling_button.blood", category: "Buttons", fit: "A",
      description: "A send button with a slingshot inside: pull the ball back, let go and it lands in the target.",
      signature: "pub fn sling_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, pull: f32, fired: bool, p: reduikit.Palette, move send: Msg)",
      props: [
        ["pull", "f32", "Pull-back stretch 0..1"],
        ["fired", "bool", "Arrow released state"],
        ["send", "Msg", "Message emitted when the sling fires"]
      ],
      usage: "reduikit.components.sling_button(\n    mut v, \"send\", \"Send brief\", s.pull, s.fired, p, .Send\n)"
    },
    fold_send: {
      title: "Fold send", file: "src/components/fold_send.blood", category: "Buttons", fit: "A",
      description: "A send button where the letter slips into its envelope, the flap closes and it flies off.",
      signature: "pub fn fold_send<Msg>(mut v: ui.View<Msg>, key: str, label: str, stage: u32, p: reduikit.Palette, move send: Msg)",
      props: [
        ["label", "str", "Idle button caption"],
        ["stage", "u32", "0 idle, 1 folding, 2 flying, 3 sent, 4 retry"],
        ["send", "Msg", "Message emitted when send or retry is pressed"]
      ],
      usage: "reduikit.components.fold_send(\n    mut v, \"brief\", \"Send brief\", s.stage, p, .SendBrief\n)"
    },
    border_glow: {
      title: "Border glow", file: "src/components/border_glow.blood", category: "Surfaces", fit: "A",
      description: "A card ringed with coloured rays that reach out towards the pointer.",
      signature: "pub fn border_glow<Msg>(mut v: ui.View<Msg>, key: str, title: str, focus: f32, p: reduikit.Palette)",
      props: [
        ["title", "str", "Card heading"],
        ["focus", "f32", "Glow intensity 0..1"],
        ["p", "reduikit.Palette", "Active Red UI Kit palette"]
      ],
      usage: "reduikit.components.border_glow(\n    mut v, \"glow-card\", \"Edge-lit surface\", s.focus, p\n)"
    },
    pixel_card: {
      title: "Pixel card", file: "src/components/pixel_card.blood", category: "Surfaces", fit: "A",
      description: "A marigold poster whose scattered pixels snap together into a drop.",
      signature: "pub fn pixel_card<Msg>(mut v: ui.View<Msg>, key: str, label: str, active: bool, p: reduikit.Palette)",
      props: [
        ["label", "str", "Card caption"],
        ["active", "bool", "True dissolves the pixel grid"],
        ["p", "reduikit.Palette", "Active Red UI Kit palette"]
      ],
      usage: "reduikit.components.pixel_card(\n    mut v, \"pixels\", \"Pixel surface\", s.hover, p\n)"
    },
    profile_card: {
      title: "Profile card", file: "src/components/profile_card.blood", category: "Surfaces", fit: "A",
      description: "A name card with a cut-paper portrait whose layers slide apart as the card tilts.",
      signature: "pub fn profile_card<Msg>(mut v: ui.View<Msg>, key: str, name: str, role: str, tiltX: f32, tiltY: f32, p: reduikit.Palette)",
      props: [
        ["name, role", "str", "Identity shown on the card"],
        ["tiltX, tiltY", "f32", "Pointer tilt in -1..1"],
        ["p", "reduikit.Palette", "Active Red UI Kit palette"]
      ],
      usage: "reduikit.components.profile_card(\n    mut v, \"profile\", \"Noor Adeyemi\", \"Design engineer\", s.tx, s.ty, p\n)"
    },
    bounce_cards: {
      title: "Bounce cards", file: "src/components/bounce_cards.blood", category: "Surfaces", fit: "A",
      description: "A stack of thick coloured tiles that spring apart and lift the top one.",
      signature: "pub fn bounce_cards<Msg>(mut v: ui.View<Msg>, key: str, spread: f32, pressed: bool, p: reduikit.Palette, move toggle: Msg)",
      props: [
        ["spread", "f32", "Fan-open progress 0..1"],
        ["pressed", "bool", "Held state"],
        ["toggle", "Msg", "Message emitted on press"]
      ],
      usage: "reduikit.components.bounce_cards(\n    mut v, \"fan\", s.spread, s.pressed, p, .ToggleFan\n)"
    },
    decay_card: {
      title: "Decay card", file: "src/components/decay_card.blood", category: "Surfaces", fit: "W",
      description: "A red poster that melts into running drips and pulls itself back together.",
      signature: "pub fn decay_card<Msg>(mut v: ui.View<Msg>, key: str, title: str, decay: f32, p: reduikit.Palette)",
      props: [
        ["title", "str", "Card heading"],
        ["decay", "f32", "Decay amount 0..1"],
        ["p", "reduikit.Palette", "Active Red UI Kit palette"]
      ],
      usage: "reduikit.components.decay_card(\n    mut v, \"decay\", \"Nothing lasts\", s.decay, p\n)"
    },
    pill_nav: {
      title: "Pill nav", file: "src/components/pill_nav.blood", category: "Navigation", fit: "A",
      description: "A solid red navigation bar with a pale tile that stretches from page to page like liquid.",
      signature: "pub fn pill_nav<Msg>(mut v: ui.View<Msg>, key: str, active: u32, p: reduikit.Palette, select: |u32| -> Msg)",
      props: [
        ["active", "u32", "Index of the active link"],
        ["select", "|u32| -> Msg", "Message constructor for the chosen link"]
      ],
      usage: "reduikit.components.pill_nav(\n    mut v, \"pill-nav\", s.tab, p, .PickTab\n)"
    },
    card_nav: {
      title: "Card nav", file: "src/components/card_nav.blood", category: "Navigation", fit: "A",
      description: "A menu bar that opens into three big colour tiles of different sizes.",
      signature: "pub fn card_nav<Msg>(mut v: ui.View<Msg>, key: str, open: bool, p: reduikit.Palette, move toggle: Msg)",
      props: [
        ["open", "bool", "Expanded card state"],
        ["toggle", "Msg", "Message emitted by the menu button"]
      ],
      usage: "reduikit.components.card_nav(\n    mut v, \"card-nav\", s.menuOpen, p, .ToggleMenu\n)"
    },
    staggered_menu: {
      title: "Staggered menu", file: "src/components/staggered_menu.blood", category: "Navigation", fit: "A",
      description: "A menu that comes down as a staircase of five wide coloured steps.",
      signature: "pub fn staggered_menu<Msg>(mut v: ui.View<Msg>, key: str, open: bool, p: reduikit.Palette, move toggle: Msg)",
      props: [
        ["open", "bool", "Menu visible state"],
        ["toggle", "Msg", "Message emitted by the menu toggle"]
      ],
      usage: "reduikit.components.staggered_menu(\n    mut v, \"menu\", s.open, p, .ToggleMenu\n)"
    },
    line_sidebar: {
      title: "Line sidebar", file: "src/components/line_sidebar.blood", category: "Navigation", fit: "A",
      description: "A list beside one flowing line that bends out to carry a drop to the current entry.",
      signature: "pub fn line_sidebar<Msg>(mut v: ui.View<Msg>, key: str, active: u32, p: reduikit.Palette, select: |u32| -> Msg)",
      props: [
        ["active", "u32", "Index of the selected row"],
        ["select", "|u32| -> Msg", "Message constructor for the chosen row"]
      ],
      usage: "reduikit.components.line_sidebar(\n    mut v, \"side-nav\", s.section, p, .PickSection\n)"
    },
    elastic_slider: {
      title: "Elastic slider", file: "src/components/elastic_slider.blood", category: "Inputs & AI", fit: "A",
      description: "A slider made of a taut string, with the value hanging from it in a drop.",
      signature: "pub fn elastic_slider<Msg>(mut v: ui.View<Msg>, key: str, value: f32, p: reduikit.Palette, change: |f32| -> Msg)",
      props: [
        ["value", "f32", "Current value 0..1"],
        ["change", "|f32| -> Msg", "Message constructor for the new value"]
      ],
      usage: "reduikit.components.elastic_slider(\n    mut v, \"volume\", s.volume, p, .SetVolume\n)"
    },
    rubber_segment: {
      title: "Rubber segment", file: "src/components/rubber_segment.blood", category: "Inputs & AI", fit: "A",
      description: "A row of separate blocks where the chosen one swells and pushes its neighbours along.",
      signature: "pub fn rubber_segment<Msg>(mut v: ui.View<Msg>, key: str, options: [str], active: u32, p: reduikit.Palette, select: |u32| -> Msg)",
      props: [
        ["options", "[str]", "Segment labels (2 to 4)"],
        ["active", "u32", "Selected index"],
        ["select", "|u32| -> Msg", "Message constructor for the chosen segment"]
      ],
      usage: "reduikit.components.rubber_segment(\n    mut v, \"density\", [\"Comfortable\", \"Compact\", \"Dense\"], s.density, p, .SetDensity\n)"
    },
    scrub_field: {
      title: "Scrub field", file: "src/components/scrub_field.blood", category: "Inputs & AI", fit: "A",
      description: "A number field you drag across, with bars that swell around the value.",
      signature: "pub fn scrub_field<Msg>(mut v: ui.View<Msg>, key: str, label: str, value: f32, p: reduikit.Palette, change: |f32| -> Msg)",
      props: [
        ["label", "str", "Field label"],
        ["value", "f32", "Current number"],
        ["change", "|f32| -> Msg", "Message constructor for the new value"]
      ],
      usage: "reduikit.components.scrub_field(\n    mut v, \"radius\", \"Corner radius\", s.radius, p, .SetRadius\n)"
    },
    glide_select: {
      title: "Glide select", file: "src/components/glide_select.blood", category: "Inputs & AI", fit: "A",
      description: "A select with a red drawer and a pale plate that slides to the option you point at.",
      signature: "pub fn glide_select<Msg>(mut v: ui.View<Msg>, key: str, options: [str], active: u32, open: bool, p: reduikit.Palette, select: |u32| -> Msg, move toggle: Msg)",
      props: [
        ["options", "[str]", "Option labels"],
        ["active", "u32", "Selected index"],
        ["open", "bool", "Popover state"],
        ["select, toggle", "Msgs", "Select and open/close messages"]
      ],
      usage: "reduikit.components.glide_select(\n    mut v, \"region\", [\"Frankfurt\", \"Virginia\", \"Singapore\"], s.region, s.open, p, .SetRegion, .ToggleRegion\n)"
    },
    spring_check: {
      title: "Spring check", file: "src/components/spring_check.blood", category: "Inputs & AI", fit: "A",
      description: "A checkbox seen from above that raises a red block out of its slot.",
      signature: "pub fn spring_check<Msg>(mut v: ui.View<Msg>, key: str, label: str, checked: bool, p: reduikit.Palette, move toggle: Msg)",
      props: [
        ["label", "str", "Checkbox caption"],
        ["checked", "bool", "Checked state"],
        ["toggle", "Msg", "Message emitted on toggle"]
      ],
      usage: "reduikit.components.spring_check(\n    mut v, \"terms\", \"Email me on new drops\", s.checked, p, .ToggleTerms\n)"
    },
    counter: {
      title: "Counter", file: "src/components/counter.blood", category: "Display", fit: "A",
      description: "An odometer whose digits turn on round drums, with the last one in red.",
      signature: "pub fn counter<Msg>(mut v: ui.View<Msg>, key: str, value: i64, bump: f32, p: reduikit.Palette)",
      props: [
        ["value", "i64", "Displayed integer"],
        ["bump", "f32", "Extra roll energy 0..1"],
        ["p", "reduikit.Palette", "Active Red UI Kit palette"]
      ],
      usage: "reduikit.components.counter(\n    mut v, \"requests\", s.requests, s.bump, p\n)"
    },
    key_reveal: {
      title: "Key reveal", file: "src/components/key_reveal.blood", category: "Display", fit: "A",
      description: "A secret field with a padlock button that turns each coloured drop into the character it hides.",
      signature: "pub fn key_reveal<Msg>(mut v: ui.View<Msg>, key: str, secret: str, revealed: bool, p: reduikit.Palette, move toggle: Msg)",
      props: [
        ["secret", "str", "Full secret value"],
        ["revealed", "bool", "True shows the masked run"],
        ["toggle", "Msg", "Message emitted by the eye button"]
      ],
      usage: "reduikit.components.key_reveal(\n    mut v, \"api-key\", s.key, s.revealed, p, .ToggleReveal\n)"
    },
    status_mark: {
      title: "Status mark", file: "src/components/status_mark.blood", category: "Feedback", fit: "A",
      description: "A drop that waits, fills, gets a tick, cracks or spills to show how a job went.",
      signature: "pub fn status_mark<Msg>(mut v: ui.View<Msg>, key: str, status: u32, progress: f32, label: str, p: reduikit.Palette)",
      props: [
        ["status", "u32", "0 pending, 1 running, 2 done, 3 failed, 4 cancelled"],
        ["progress", "f32", "Determinate progress 0..1 for running"],
        ["label", "str", "Optional state label"],
        ["p", "reduikit.Palette", "Active Red UI Kit palette"]
      ],
      usage: "reduikit.components.status_mark(\n    mut v, \"deploy\", s.state, s.progress, \"Deploying\", p\n)"
    },
    call_chip: {
      title: "Call chip", file: "src/components/call_chip.blood", category: "Feedback", fit: "A",
      description: "A tool call drawn as a plug and socket that meet when the answer comes back.",
      signature: "pub fn call_chip<Msg>(mut v: ui.View<Msg>, key: str, tool: str, arg: str, status: u32, ms: u32, p: reduikit.Palette, move retry: Msg)",
      props: [
        ["tool, arg", "str", "Tool name and argument line"],
        ["status", "u32", "0 idle, 1 running, 2 done, 3 error"],
        ["ms", "u32", "Elapsed milliseconds"],
        ["retry", "Msg", "Message emitted when the error chip is pressed"]
      ],
      usage: "reduikit.components.call_chip(\n    mut v, \"call\", \"bash\", \"npm test\", s.state, s.ms, p, .RetryCall\n)"
    },
    warm_tooltip: {
      title: "Warm tooltip", file: "src/components/warm_tooltip.blood", category: "Feedback", fit: "A",
      description: "A marigold tip that grows out of its trigger through two small drops.",
      signature: "pub fn warm_tooltip<Msg>(mut v: ui.View<Msg>, key: str, label: str, side: u32, p: reduikit.Palette)",
      props: [
        ["label", "str", "Tooltip text"],
        ["side", "u32", "0 top, 1 right, 2 bottom, 3 left"],
        ["p", "reduikit.Palette", "Active Red UI Kit palette"]
      ],
      usage: "reduikit.components.warm_tooltip(\n    mut v, \"tip\", \"Align left\", 0, p\n)"
    },
    hero_section: {
      title: "Hero section", file: "src/components/hero_section.blood", category: "Blocks", fit: "D",
      description: "A red page opener with the message on one side and a small city of blocks on the other.",
      signature: "pub fn hero_section<Msg>(mut v: ui.View<Msg>, key: str, title: str, sub: str, p: reduikit.Palette, move primary: Msg, move secondary: Msg)",
      props: [
        ["title, sub", "str", "Headline and supporting line"],
        ["primary, secondary", "Msg", "Call-to-action messages"]
      ],
      usage: "reduikit.components.hero_section(\n    mut v, \"hero\", \"Components with a pulse.\", \"128 native components.\", p, .Explore, .Palettes\n)"
    },
    pricing_section: {
      title: "Pricing section", file: "src/components/pricing_section.blood", category: "Blocks", fit: "D",
      description: "Three plans as wide rows, each with a pile of blocks that grows with the plan.",
      signature: "pub fn pricing_section<Msg>(mut v: ui.View<Msg>, key: str, yearly: bool, p: reduikit.Palette, move toggle: Msg, choose: |u32| -> Msg)",
      props: [
        ["yearly", "bool", "Yearly billing state"],
        ["toggle", "Msg", "Message emitted by the billing toggle"],
        ["choose", "|u32| -> Msg", "Plan selection constructor"]
      ],
      usage: "reduikit.components.pricing_section(\n    mut v, \"pricing\", s.yearly, p, .ToggleBilling, .ChoosePlan\n)"
    },
    faq_section: {
      title: "FAQ section", file: "src/components/faq_section.blood", category: "Blocks", fit: "D",
      description: "Six questions on the left and one large answer on the right, with a drop for each question.",
      signature: "pub fn faq_section<Msg>(mut v: ui.View<Msg>, key: str, open: u32, p: reduikit.Palette, toggle: |u32| -> Msg)",
      props: [
        ["open", "u32", "Index of the open question, or 999 for none"],
        ["toggle", "|u32| -> Msg", "Message constructor for the pressed question"]
      ],
      usage: "reduikit.components.faq_section(\n    mut v, \"faq\", s.openFaq, p, .ToggleFaq\n)"
    },
    footer_section: {
      title: "Footer section", file: "src/components/footer_section.blood", category: "Blocks", fit: "D",
      description: "A footer that rises like a tide, with one large line, a sign-up card and links.",
      signature: "pub fn footer_section<Msg>(mut v: ui.View<Msg>, key: str, subscribed: bool, p: reduikit.Palette, move subscribe: Msg)",
      props: [
        ["subscribed", "bool", "Shows the confirmation state"],
        ["subscribe", "Msg", "Message emitted by the newsletter form"]
      ],
      usage: "reduikit.components.footer_section(\n    mut v, \"footer\", s.subscribed, p, .Subscribe\n)"
    },
    ring_gauge: {
      title: "Ring gauge", file: "src/components/ring_gauge.blood", category: "Data", fit: "A",
      description: "Circular gauge with the value in the middle.",
      signature: "pub fn ring_gauge<Msg>(mut v: ui.View<Msg>, key: str, value: f32, label: str, size: f32, p: reduikit.Palette)",
      props: [
        ["value", "f32", ""],
        ["label", "str", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.ring_gauge(mut v, \"ring_gauge\", 0.6, \"Label\", 0.6, p)"
    },
    area_chart: {
      title: "Area chart", file: "src/components/area_chart.blood", category: "Data", fit: "A",
      description: "Filled line chart with a marked latest value. Draws up to 60 points.",
      signature: "pub fn area_chart<Msg>(mut v: ui.View<Msg>, key: str, values: [f32], w: f32, h: f32, p: reduikit.Palette)",
      props: [
        ["values", "[f32]", ""],
        ["w", "f32", ""],
        ["h", "f32", ""]
      ],
      usage: "reduikit.components.area_chart(mut v, \"area_chart\", values, 0.6, 0.6, p)"
    },
    bar_chart: {
      title: "Bar chart", file: "src/components/bar_chart.blood", category: "Data", fit: "D",
      description: "Labelled columns. Picking a column highlights it.",
      signature: "pub fn bar_chart<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], values: [f32], selected: u64, h: f32, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["labels", "[str]", ""],
        ["values", "[f32]", ""],
        ["selected", "u64", ""],
        ["h", "f32", ""],
        ["pick", "|u64| -> Msg", ""]
      ],
      usage: "reduikit.components.bar_chart(mut v, \"bar_chart\", labels, values, 1, 0.6, p, |i| Msg.Pick(i))"
    },
    heat_calendar: {
      title: "Heat calendar", file: "src/components/heat_calendar.blood", category: "Data", fit: "D",
      description: "Activity grid: weeks across, seven days down, five heat levels.",
      signature: "pub fn heat_calendar<Msg>(mut v: ui.View<Msg>, key: str, levels: [f32], p: reduikit.Palette)",
      props: [
        ["levels", "[f32]", ""]
      ],
      usage: "reduikit.components.heat_calendar(mut v, \"heat_calendar\", values, p)"
    },
    usage_meter: {
      title: "Usage meter", file: "src/components/usage_meter.blood", category: "Data", fit: "D",
      description: "One bar split into parts, with a legend. Parts are shares of the whole, 0 to 1.",
      signature: "pub fn usage_meter<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], shares: [f32], w: f32, p: reduikit.Palette)",
      props: [
        ["labels", "[str]", ""],
        ["shares", "[f32]", ""],
        ["w", "f32", ""]
      ],
      usage: "reduikit.components.usage_meter(mut v, \"usage_meter\", labels, values, 0.6, p)"
    },
    detail_list: {
      title: "Detail list", file: "src/components/detail_list.blood", category: "Data", fit: "D",
      description: "Names and values in two aligned columns.",
      signature: "pub fn detail_list<Msg>(mut v: ui.View<Msg>, key: str, names: [str], values: [str], p: reduikit.Palette)",
      props: [
        ["names", "[str]", ""],
        ["values", "[str]", ""]
      ],
      usage: "reduikit.components.detail_list(mut v, \"detail_list\", labels, labels, p)"
    },
    timeline: {
      title: "Timeline", file: "src/components/timeline.blood", category: "Feedback", fit: "D",
      description: "Vertical list of events in time order, with the current one marked.",
      signature: "pub fn timeline<Msg>(mut v: ui.View<Msg>, key: str, times: [str], titles: [str], details: [str], current: u64, p: reduikit.Palette)",
      props: [
        ["times", "[str]", ""],
        ["titles", "[str]", ""],
        ["details", "[str]", ""],
        ["current", "u64", ""]
      ],
      usage: "reduikit.components.timeline(mut v, \"timeline\", labels, labels, labels, 1, p)"
    },
    alert_banner: {
      title: "Alert banner", file: "src/components/alert_banner.blood", category: "Feedback", fit: "D",
      description: "Message that stays on the page until it is dealt with.",
      signature: "pub fn alert_banner<Msg>(mut v: ui.View<Msg>, key: str, title: str, detail: str, tone: BadgeTone, p: reduikit.Palette, action_label: str, move action: Msg)",
      props: [
        ["title", "str", ""],
        ["detail", "str", ""],
        ["tone", "BadgeTone", ""],
        ["action_label", "str", ""],
        ["action", "Msg", ""]
      ],
      usage: "reduikit.components.alert_banner(mut v, \"alert_banner\", \"Label\", \"Label\", .Accent, p, \"Label\", .Done)"
    },
    chat_bubble: {
      title: "Chat bubble", file: "src/components/chat_bubble.blood", category: "Feedback", fit: "D",
      description: "Chat message. The tight corner points at whoever sent it.",
      signature: "pub fn chat_bubble<Msg>(mut v: ui.View<Msg>, key: str, text: str, meta: str, mine: bool, p: reduikit.Palette)",
      props: [
        ["text", "str", ""],
        ["meta", "str", ""],
        ["mine", "bool", ""]
      ],
      usage: "reduikit.components.chat_bubble(mut v, \"chat_bubble\", \"Label\", \"Label\", true, p)"
    },
    avatar_group: {
      title: "Avatar group", file: "src/components/avatar_group.blood", category: "Display", fit: "D",
      description: "Row of initials with a count for anyone who does not fit.",
      signature: "pub fn avatar_group<Msg>(mut v: ui.View<Msg>, key: str, initials: [str], max_shown: u64, size: f32, p: reduikit.Palette)",
      props: [
        ["initials", "[str]", ""],
        ["max_shown", "u64", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.avatar_group(mut v, \"avatar_group\", labels, 1, 0.6, p)"
    },
    pagination: {
      title: "Pagination", file: "src/components/pagination.blood", category: "Navigation", fit: "D",
      description: "Page numbers that keep the current page in view. Pages start at 0.",
      signature: "pub fn pagination<Msg>(mut v: ui.View<Msg>, key: str, page: u64, pages: u64, p: reduikit.Palette, go: |u64| -> Msg)",
      props: [
        ["page", "u64", ""],
        ["pages", "u64", ""],
        ["go", "|u64| -> Msg", ""]
      ],
      usage: "reduikit.components.pagination(mut v, \"pagination\", 1, 1, p, |i| Msg.Pick(i))"
    },
    breadcrumb: {
      title: "Breadcrumb", file: "src/components/breadcrumb.blood", category: "Navigation", fit: "D",
      description: "Path back through parent pages. The last item is the current page.",
      signature: "pub fn breadcrumb<Msg>(mut v: ui.View<Msg>, key: str, items: [str], p: reduikit.Palette, go: |u64| -> Msg)",
      props: [
        ["items", "[str]", ""],
        ["go", "|u64| -> Msg", ""]
      ],
      usage: "reduikit.components.breadcrumb(mut v, \"breadcrumb\", labels, p, |i| Msg.Pick(i))"
    },
    menu_list: {
      title: "Menu list", file: "src/components/menu_list.blood", category: "Navigation", fit: "D",
      description: "Dropdown or context menu rows with optional shortcuts.",
      signature: "pub fn menu_list<Msg>(mut v: ui.View<Msg>, key: str, items: [str], shortcuts: [str], danger_from: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["items", "[str]", ""],
        ["shortcuts", "[str]", ""],
        ["danger_from", "u64", ""],
        ["pick", "|u64| -> Msg", ""]
      ],
      usage: "reduikit.components.menu_list(mut v, \"menu_list\", labels, labels, 1, p, |i| Msg.Pick(i))"
    },
    drop_rating: {
      title: "Drop rating", file: "src/components/drop_rating.blood", category: "Inputs & AI", fit: "D",
      description: "Rating input made of drops. Picking a drop sends its value, starting at 1.",
      signature: "pub fn drop_rating<Msg>(mut v: ui.View<Msg>, key: str, value: u64, max: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["value", "u64", ""],
        ["max", "u64", ""],
        ["pick", "|u64| -> Msg", ""]
      ],
      usage: "reduikit.components.drop_rating(mut v, \"drop_rating\", 1, 1, p, |i| Msg.Pick(i))"
    },
    pin_code: {
      title: "Pin code", file: "src/components/pin_code.blood", category: "Inputs & AI", fit: "D",
      description: "Boxes for a one-time code. The caller owns the digits.",
      signature: "pub fn pin_code<Msg>(mut v: ui.View<Msg>, key: str, digits: [str], length: u64, invalid: bool, p: reduikit.Palette, focus: |u64| -> Msg)",
      props: [
        ["digits", "[str]", ""],
        ["length", "u64", ""],
        ["invalid", "bool", ""],
        ["focus", "|u64| -> Msg", ""]
      ],
      usage: "reduikit.components.pin_code(mut v, \"pin_code\", labels, 1, true, p, |i| Msg.Pick(i))"
    },
    choice_cards: {
      title: "Choice cards", file: "src/components/choice_cards.blood", category: "Inputs & AI", fit: "D",
      description: "Pick one option from a row of cards, each with a short explanation.",
      signature: "pub fn choice_cards<Msg>(mut v: ui.View<Msg>, key: str, titles: [str], details: [str], selected: u64, p: reduikit.Palette, pick: |u64| -> Msg)",
      props: [
        ["titles", "[str]", ""],
        ["details", "[str]", ""],
        ["selected", "u64", ""],
        ["pick", "|u64| -> Msg", ""]
      ],
      usage: "reduikit.components.choice_cards(mut v, \"choice_cards\", labels, labels, 1, p, |i| Msg.Pick(i))"
    },
    tag_list: {
      title: "Tag list", file: "src/components/tag_list.blood", category: "Inputs & AI", fit: "D",
      description: "Tags that can each be removed.",
      signature: "pub fn tag_list<Msg>(mut v: ui.View<Msg>, key: str, tags: [str], p: reduikit.Palette, remove: |u64| -> Msg)",
      props: [
        ["tags", "[str]", ""],
        ["remove", "|u64| -> Msg", ""]
      ],
      usage: "reduikit.components.tag_list(mut v, \"tag_list\", labels, p, |i| Msg.Pick(i))"
    },
    quantity_stepper: {
      title: "Quantity stepper", file: "src/components/quantity_stepper.blood", category: "Inputs & AI", fit: "D",
      description: "Number with minus and plus buttons, held between a minimum and maximum.",
      signature: "pub fn quantity_stepper<Msg>(mut v: ui.View<Msg>, key: str, value: u64, min: u64, max: u64, p: reduikit.Palette, change: |u64| -> Msg)",
      props: [
        ["value", "u64", ""],
        ["min", "u64", ""],
        ["max", "u64", ""],
        ["change", "|u64| -> Msg", ""]
      ],
      usage: "reduikit.components.quantity_stepper(mut v, \"quantity_stepper\", 1, 1, 1, p, |i| Msg.Pick(i))"
    },
    drop_loader: {
      title: "Drop loader", file: "src/components/drop_loader.blood", category: "Loaders", fit: "A",
      description: "A drop swells, falls and sends out ripples. For short waits.",
      signature: "pub fn drop_loader<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.drop_loader(mut v, \"drop_loader\", s.seconds, 180.0, p)"
    },
    orbit_loader: {
      title: "Orbit loader", file: "src/components/orbit_loader.blood", category: "Loaders", fit: "A",
      description: "Three drops chase each other around tilted orbits.",
      signature: "pub fn orbit_loader<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.orbit_loader(mut v, \"orbit_loader\", s.seconds, 180.0, p)"
    },
    wave_bars: {
      title: "Wave bars", file: "src/components/wave_bars.blood", category: "Loaders", fit: "A",
      description: "Bars rise and fall in a travelling wave.",
      signature: "pub fn wave_bars<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.wave_bars(mut v, \"wave_bars\", s.seconds, 180.0, p)"
    },
    cube_loader: {
      title: "Cube loader", file: "src/components/cube_loader.blood", category: "Loaders", fit: "A",
      description: "A lit cube that tumbles a quarter turn at a time.",
      signature: "pub fn cube_loader<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.cube_loader(mut v, \"cube_loader\", s.seconds, 180.0, p)"
    },
    infinity_loader: {
      title: "Infinity loader", file: "src/components/infinity_loader.blood", category: "Loaders", fit: "A",
      description: "A glowing trail runs round a figure of eight.",
      signature: "pub fn infinity_loader<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.infinity_loader(mut v, \"infinity_loader\", s.seconds, 180.0, p)"
    },
    hourglass: {
      title: "Hourglass", file: "src/components/hourglass.blood", category: "Loaders", fit: "A",
      description: "Liquid drips from the top chamber to the bottom, then the glass turns over.",
      signature: "pub fn hourglass<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.hourglass(mut v, \"hourglass\", s.seconds, 180.0, p)"
    },
    grid_ripple: {
      title: "Grid ripple", file: "src/components/grid_ripple.blood", category: "Loaders", fit: "A",
      description: "A grid of tiles swells outward from the middle in waves.",
      signature: "pub fn grid_ripple<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.grid_ripple(mut v, \"grid_ripple\", s.seconds, 180.0, p)"
    },
    clock_sweep: {
      title: "Clock sweep", file: "src/components/clock_sweep.blood", category: "Loaders", fit: "A",
      description: "Twelve ticks light up behind a sweeping hand.",
      signature: "pub fn clock_sweep<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.clock_sweep(mut v, \"clock_sweep\", s.seconds, 180.0, p)"
    },
    drop_chain: {
      title: "Drop chain", file: "src/components/drop_chain.blood", category: "Loaders", fit: "A",
      description: "Five drops pass a push along a line.",
      signature: "pub fn drop_chain<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.drop_chain(mut v, \"drop_chain\", s.seconds, 420.0, 240.0, p)"
    },
    wire_globe: {
      title: "Wire globe", file: "src/components/wire_globe.blood", category: "3D", fit: "A",
      description: "A turning globe with cities and arcs between them.",
      signature: "pub fn wire_globe<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.wire_globe(mut v, \"wire_globe\", s.seconds, 180.0, p)"
    },
    spin_cube: {
      title: "Spin cube", file: "src/components/spin_cube.blood", category: "3D", fit: "A",
      description: "A solid, lit cube that turns slowly. Use it as a mark or an empty state.",
      signature: "pub fn spin_cube<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.spin_cube(mut v, \"spin_cube\", s.seconds, 180.0, p)"
    },
    cube_stack: {
      title: "Cube stack", file: "src/components/cube_stack.blood", category: "3D", fit: "A",
      description: "A three by three floor of cubes that rise in a wave.",
      signature: "pub fn cube_stack<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.cube_stack(mut v, \"cube_stack\", s.seconds, 180.0, p)"
    },
    dna_helix: {
      title: "Dna helix", file: "src/components/dna_helix.blood", category: "3D", fit: "A",
      description: "A double helix turning in depth.",
      signature: "pub fn dna_helix<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.dna_helix(mut v, \"dna_helix\", s.seconds, 420.0, 240.0, p)"
    },
    gyro_rings: {
      title: "Gyro rings", file: "src/components/gyro_rings.blood", category: "3D", fit: "A",
      description: "Three rings turning on different axes around a bright core.",
      signature: "pub fn gyro_rings<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.gyro_rings(mut v, \"gyro_rings\", s.seconds, 180.0, p)"
    },
    gem_spin: {
      title: "Gem spin", file: "src/components/gem_spin.blood", category: "3D", fit: "A",
      description: "A cut gem that catches the light as it turns.",
      signature: "pub fn gem_spin<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.gem_spin(mut v, \"gem_spin\", s.seconds, 180.0, p)"
    },
    coin_flip: {
      title: "Coin flip", file: "src/components/coin_flip.blood", category: "3D", fit: "A",
      description: "A thick coin flipping end over end.",
      signature: "pub fn coin_flip<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.coin_flip(mut v, \"coin_flip\", s.seconds, 180.0, p)"
    },
    ring_tunnel: {
      title: "Ring tunnel", file: "src/components/ring_tunnel.blood", category: "3D", fit: "A",
      description: "Rings fly toward you down a curving tunnel.",
      signature: "pub fn ring_tunnel<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.ring_tunnel(mut v, \"ring_tunnel\", s.seconds, 180.0, p)"
    },
    solar_orbit: {
      title: "Solar orbit", file: "src/components/solar_orbit.blood", category: "3D", fit: "A",
      description: "Planets on tilted orbits passing in front of and behind a sun.",
      signature: "pub fn solar_orbit<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.solar_orbit(mut v, \"solar_orbit\", s.seconds, 420.0, 240.0, p)"
    },
    card_spin: {
      title: "Card spin", file: "src/components/card_spin.blood", category: "3D", fit: "A",
      description: "Six cards circling in depth, the nearest one brightest.",
      signature: "pub fn card_spin<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.card_spin(mut v, \"card_spin\", s.seconds, 420.0, 240.0, p)"
    },
    donut_chart: {
      title: "Donut chart", file: "src/components/donut_chart.blood", category: "Data", fit: "A",
      description: "A donut that draws itself in. Up to eight shares.",
      signature: "pub fn donut_chart<Msg>(mut v: ui.View<Msg>, key: str, values: [f32], at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["values", "[f32]", ""],
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.donut_chart(mut v, \"donut_chart\", s.values, s.seconds, 180.0, p)"
    },
    radial_bars: {
      title: "Radial bars", file: "src/components/radial_bars.blood", category: "Data", fit: "A",
      description: "Concentric bars that sweep to their values.",
      signature: "pub fn radial_bars<Msg>(mut v: ui.View<Msg>, key: str, values: [f32], at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["values", "[f32]", ""],
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.radial_bars(mut v, \"radial_bars\", s.values, s.seconds, 180.0, p)"
    },
    needle_gauge: {
      title: "Needle gauge", file: "src/components/needle_gauge.blood", category: "Data", fit: "A",
      description: "A dial with a needle that swings to the value and settles.",
      signature: "pub fn needle_gauge<Msg>(mut v: ui.View<Msg>, key: str, level: f32, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["level", "f32", ""],
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.needle_gauge(mut v, \"needle_gauge\", s.progress, s.seconds, 420.0, 240.0, p)"
    },
    pulse_line: {
      title: "Pulse line", file: "src/components/pulse_line.blood", category: "Data", fit: "A",
      description: "A heartbeat trace that scrolls with a glowing head.",
      signature: "pub fn pulse_line<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.pulse_line(mut v, \"pulse_line\", s.seconds, 420.0, 240.0, p)"
    },
    live_signal: {
      title: "Live signal", file: "src/components/live_signal.blood", category: "Data", fit: "A",
      description: "Three sine signals layered into one moving band.",
      signature: "pub fn live_signal<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.live_signal(mut v, \"live_signal\", s.seconds, 420.0, 240.0, p)"
    },
    candle_chart: {
      title: "Candle chart", file: "src/components/candle_chart.blood", category: "Data", fit: "A",
      description: "Open, high, low and close candles that rise into place.",
      signature: "pub fn candle_chart<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.candle_chart(mut v, \"candle_chart\", s.seconds, 420.0, 240.0, p)"
    },
    stream_chart: {
      title: "Stream chart", file: "src/components/stream_chart.blood", category: "Data", fit: "A",
      description: "Flowing bands that swell and thin over time.",
      signature: "pub fn stream_chart<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.stream_chart(mut v, \"stream_chart\", s.seconds, 420.0, 240.0, p)"
    },
    blood_rain: {
      title: "Blood rain", file: "src/components/blood_rain.blood", category: "Backdrops", fit: "A",
      description: "Drops falling at different depths, with ripples where they land.",
      signature: "pub fn blood_rain<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.blood_rain(mut v, \"blood_rain\", s.seconds, 420.0, 240.0, p)"
    },
    star_warp: {
      title: "Star warp", file: "src/components/star_warp.blood", category: "Backdrops", fit: "A",
      description: "Stars streak past as if you were flying through them.",
      signature: "pub fn star_warp<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.star_warp(mut v, \"star_warp\", s.seconds, 420.0, 240.0, p)"
    },
    wave_floor: {
      title: "Wave floor", file: "src/components/wave_floor.blood", category: "Backdrops", fit: "A",
      description: "A wireframe sea rolling toward the horizon.",
      signature: "pub fn wave_floor<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.wave_floor(mut v, \"wave_floor\", s.seconds, 420.0, 240.0, p)"
    },
    ember_rise: {
      title: "Ember rise", file: "src/components/ember_rise.blood", category: "Backdrops", fit: "A",
      description: "Warm embers drift up and burn out.",
      signature: "pub fn ember_rise<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.ember_rise(mut v, \"ember_rise\", s.seconds, 420.0, 240.0, p)"
    },
    link_field: {
      title: "Link field", file: "src/components/link_field.blood", category: "Backdrops", fit: "A",
      description: "Drifting points that join up when they come close.",
      signature: "pub fn link_field<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.link_field(mut v, \"link_field\", s.seconds, 420.0, 240.0, p)"
    },
    vortex: {
      title: "Vortex", file: "src/components/vortex.blood", category: "Backdrops", fit: "A",
      description: "Points spiral into a slow whirlpool.",
      signature: "pub fn vortex<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.vortex(mut v, \"vortex\", s.seconds, 420.0, 240.0, p)"
    },
    ribbon_flow: {
      title: "Ribbon flow", file: "src/components/ribbon_flow.blood", category: "Backdrops", fit: "A",
      description: "Wide silk ribbons twisting across the view.",
      signature: "pub fn ribbon_flow<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.ribbon_flow(mut v, \"ribbon_flow\", s.seconds, 420.0, 240.0, p)"
    },
    pendulum_wave: {
      title: "Pendulum wave", file: "src/components/pendulum_wave.blood", category: "Backdrops", fit: "A",
      description: "Fifteen pendulums drift in and out of step.",
      signature: "pub fn pendulum_wave<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.pendulum_wave(mut v, \"pendulum_wave\", s.seconds, 420.0, 240.0, p)"
    },
    bloom_dial: {
      title: "Bloom dial", file: "src/components/bloom_dial.blood", category: "Backdrops", fit: "A",
      description: "Petals open and close in a turning flower.",
      signature: "pub fn bloom_dial<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.bloom_dial(mut v, \"bloom_dial\", s.seconds, 180.0, p)"
    },
    liquid_fill: {
      title: "Liquid fill", file: "src/components/liquid_fill.blood", category: "Feedback", fit: "A",
      description: "A round tank that fills with sloshing liquid to match a value.",
      signature: "pub fn liquid_fill<Msg>(mut v: ui.View<Msg>, key: str, level: f32, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["level", "f32", ""],
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.liquid_fill(mut v, \"liquid_fill\", s.progress, s.seconds, 180.0, p)"
    },
    success_check: {
      title: "Success check", file: "src/components/success_check.blood", category: "Feedback", fit: "A",
      description: "A ring closes, then a check mark draws itself with a burst.",
      signature: "pub fn success_check<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.success_check(mut v, \"success_check\", s.seconds, 180.0, p)"
    },
    confetti_burst: {
      title: "Confetti burst", file: "src/components/confetti_burst.blood", category: "Feedback", fit: "A",
      description: "Coloured paper bursts up and tumbles down once.",
      signature: "pub fn confetti_burst<Msg>(mut v: ui.View<Msg>, key: str, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.confetti_burst(mut v, \"confetti_burst\", s.seconds, 420.0, 240.0, p)"
    },
    signal_rings: {
      title: "Signal rings", file: "src/components/signal_rings.blood", category: "Feedback", fit: "A",
      description: "Calm rings that spread from a live point.",
      signature: "pub fn signal_rings<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.signal_rings(mut v, \"signal_rings\", s.seconds, 180.0, p)"
    },
    beating_drop: {
      title: "Beating drop", file: "src/components/beating_drop.blood", category: "Feedback", fit: "A",
      description: "A drop that pumps with a real heartbeat rhythm.",
      signature: "pub fn beating_drop<Msg>(mut v: ui.View<Msg>, key: str, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.beating_drop(mut v, \"beating_drop\", s.seconds, 180.0, p)"
    },
    charge_cell: {
      title: "Charge cell", file: "src/components/charge_cell.blood", category: "Feedback", fit: "A",
      description: "A battery whose liquid level charges up to a value.",
      signature: "pub fn charge_cell<Msg>(mut v: ui.View<Msg>, key: str, level: f32, at: f32, width: f32, height: f32, p: reduikit.Palette)",
      props: [
        ["level", "f32", ""],
        ["at", "f32", ""],
        ["width", "f32", ""],
        ["height", "f32", ""]
      ],
      usage: "reduikit.components.charge_cell(mut v, \"charge_cell\", s.progress, s.seconds, 420.0, 240.0, p)"
    },
    countdown_ring: {
      title: "Countdown ring", file: "src/components/countdown_ring.blood", category: "Feedback", fit: "A",
      description: "A ring that empties as time runs out, with a tick on each second.",
      signature: "pub fn countdown_ring<Msg>(mut v: ui.View<Msg>, key: str, seconds: f32, at: f32, size: f32, p: reduikit.Palette)",
      props: [
        ["seconds", "f32", ""],
        ["at", "f32", ""],
        ["size", "f32", ""]
      ],
      usage: "reduikit.components.countdown_ring(mut v, \"countdown_ring\", 10.0, s.seconds, 180.0, p)"
    }
  },
  docs: {
    introduction: { title: "Introduction", group: "Getting started" },
    installation: { title: "Installation", group: "Getting started" },
    theming:      { title: "Theming", group: "Getting started" },
    registry:     { title: "Registry & CLI", group: "Getting started" }
  }
};
