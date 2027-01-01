# Blood v0.0.23 API contract for Red UI Kit

Verified against `anomalyco/blood` `dev` branch (`skills/blood/SKILL.md`, `pkg/ui/README.md`,
`pkg/ui/AGENTS.md`, `pkg/ui/ui.blood`, `pkg/ui/view.blood`, `pkg/ui/tokens/theme.blood`,
`pkg/ui/kit/{button,card,surface,controls}.blood`, `pkg/ui/examples/checklist.blood`).

**Rule: do not invent API.** Only use symbols documented here or in those upstream files.
If you need something not listed, compose it from `v.style`, `v.col/row/stack/scroll/grid/list`,
`v.rect`, `v.text`, `v.on_click`, `v.canvas`, or `ui.kit.*`.

---

## 1. Language essentials

- `namespace reduikit.components` at the top of each file.
- `pub` on exported items/fields; `priv` on private.
- `@derive(Copy)` / `@derive(Copy, Eq)` / `@derive(std.Show)` on enums/structs as needed.
- `let x: u64 = 0`; `let mut` is **not** used — mutability goes at the call site: `f(mut v)`, `f(move msg)`.
- No trailing `;`. One statement per line. `//` comments only (`/* */` refused).
- String interpolation: `"${x}"`, `"$name"`. `s.push(t)` for strings.
- `Vec`: `[]`, `Vec.new<T>()`, `.len()`, `.push(move x)`, `.get(i)?`, `.get_cloned(i)->Option<T>`.
- `Option`: `.Some(v)` / `.None`, `o ?? fallback`, `if x is .Some(v)`, `let .Some(v) = x else { ... }`.
- `str` methods: `.len()`, `.is_empty()`, `.trim()`, `.split(str)->Vec<str>`, `.contains(str)`,
  `.starts_with(str)`, `.ends_with(str)`, `.find(str)->u64 fails { NotFound }`.
- Numbers: `x.to_f32()`, `x.to_u64()`, `std.num.parse_u64(s)?`, `std.f32.is_finite(x)`.
- `needs { S }` and `fails { E }` come **before** `-> U`: `fn f(x: T) -> U needs { S } fails { E }`.
- Closures: `|mut v| { ... }` or `|mut v| expr`; capturing closures are allowed inline
  (stored `fn(..)` closures cannot capture). `move` parameter for owned values.
- No `import` statement; refer to packages by full path (`ui`, `ui.kit`, `ui.tokens`, `motion`, `std`)
  unless declared in `@prelude` (`Vec`, `Option`, `Map`, `Ordering`, `NotFound`).
- `Dep { name: "motion", source: .Blood }` needed to name `motion.Spring` / `motion.SETTLE`.

## 2. Package manifest

```blood
Package {
    name: "reduikit"
    deps: [
        Dep { name: "ui", source: .Blood, allow_ffi: true, allow_callbacks: ["blood_ui_live_relayout_cb"] }
        Dep { name: "motion", source: .Blood }
        Dep { name: "ui.tokens", source: .Blood }
    ]
}
```
`allow_callbacks` accepted only on `.Blood` / `.Git` deps. `blood pkg add ui --allow-ffi --allow-callback blood_ui_live_relayout_cb`.

## 3. `ui.View<Msg>` layout & content

| Call | Purpose |
|---|---|
| `v.col(key, ui.Box { ... }) { mut v => ... }` | vertical stack |
| `v.row(key, ui.Box { ... }) { mut v => ... }` | horizontal stack |
| `v.stack(key, ui.Box { ... }) { mut v => ... }` | overlay children |
| `v.scroll(key, ui.Box { ... }) { mut v => ... }` | scrolling column |
| `v.grid(key, ui.Box { ... }, cols)` | columns of `ui.GridTrack.Fixed/Fr/Auto` |
| `v.list(key, ui.Box { ... }, at)` | virtualized visible window of long list |
| `v.col_ix(i, box)` / `v.row_ix(i, box)` | index-keyed containers |
| `v.col_rev(key, rev, box)` / `v.row_rev(key, rev, box)` | memoized whole container until `rev` changes |
| `v.vstack(gap)` / `v.hstack(gap)` / `v.zstack()` | auto-keyed shortcuts |
| `v.text(key, str, style_id)` / `v.label(str)` | text |
| `v.text_box(key, str, w, h, style_id)` | sized text |
| `v.button(key, label, msg)` / `v.button_box(key, label, w, h, style_id, move msg)` | button |
| `v.toggle(key, label, checked, fn(bool) -> Msg)` / `v.toggle_on` | toggle |
| `v.field(key, label, value, ui.FieldSpec, send)` | single-line field |
| `v.text_field(key, label, f: ui.TextField, spec, send)` | stateful text field |
| `v.image(key, size, image)` / `v.icon(key, name, size, spec)` | media |
| `v.system_symbol(key, symbol, size, font_pt, face, ui.IconTint.Color { color })` | SF/system symbol |
| `v.canvas(key, size, paint)` / `v.canvas_static` / `v.canvas_static_styled` | ≤256 strokes, ≤128 tris |
| `v.rect(key, ui.Box { style: ... })` | empty styled box |
| `v.space()` / `v.spacer(key, w, h)` | empty space |
| `v.on_click(move msg)` | makes previous leaf or innermost open container clickable (pointer + keyboard) |
| `v.on_right_click(move msg)` | right-click target |
| `v.on_input(send)` | `send: |move ui.InputEvent| -> ui.Reply<Msg>` (`.Send` / `.Take` / `.Pass`) |
| `v.key(key_in, ui.Mods {}, msg)` | window shortcut |
| `v.spring_size()` | springs a preceding fixed size change |
| `v.spring(name, target, token)` | springs a number for use in `draw` |
| `v.style(ui.Style { ... }) -> ui.StyleId` | frame-scoped style id (never cache StyleId across frames) |
| `v.scope_id() -> ui.Id` | `.child(key)` for `focus_for` |
| `v.describe(flag, "")` | accessibility (`ui.DISABLED`, `ui.SELECTABLE | ui.SELECTED`) |
| `v.decorative()` | removes node from a11y |
| `v.vp()` | viewport size without marking frame viewport-dependent |

`ui.Box` fields: `w`, `h` (`.Fill`, `.Hug`, `.Fixed { pt: f32 }`), `gap`, `align`, `justify`,
`pad`, `min_w`, `min_h`, `max_w`, `max_h`, `style`. Default `w: .Fill, h: .Hug, align: .Start`.

## 4. `ui.Style` fields (all optional in struct literal)

```blood
ui.Style {
    bg: .Some(color)              // Option<ui.Color>, .None = transparent
    hover_bg: .Some(color)
    pressed_bg: .Some(color)
    color: .Some(color)           // text color
    hover_color: .Some(color)
    border: .Some(color)
    border_w: 1.0
    radius: 8.0                   // or corners: .Capsule / .Squircle / .Rounded / .Sharp
    pad: ui.Insets.xy(12.0, 6.0)  // .all(16.0), .zero(), .unset()
    font: ui.Font.sized(13.0, ui.FACE_MEDIUM)
    opacity: 1.0
    scale: 1.0                    // anchor_x / anchor_y default 0.5
    animate: true                 // or transition: .Curve(motion.SETTLE)
    fade_enter: true / fade_exit: true
    focus_for: ui.Id
    overlay: true                 // defaults blocks_input: true; set blocks_input: false if needed
    blocks_input: false
    clip_children: true
    shadow_blur: 12.0, shadow_dy: 4.0, shadow_alpha: 0.36
    glass: ...                    // macOS only
    frost: ...                    // macOS only
}
```
Helpers: `ui.Style.plain()`, `.with_bg(c)`, `.with_radius(r)`, `.with_corners(c)`, `.with_pad_all(p)`,
`.with_font(f)`, `.with_color(c)`, `.with_border(w, c)`, and struct update `ui.Style { radius: 10.0, ..base }`.

`ui.Color`: `ui.Color.from_rgb(0xe8605bu32, 1.0)`, `ui.Color.clear()`,
`ui.Color.over_srgb(bg, fg, alpha)`, `ui.Color.mix_srgb(a, b, t)`, `c.with_alpha(a)`.
Fields `r, g, b, a: f32` (0..1).

`ui.Font`: `ui.Font.sized(pt, face)`, `ui.Font.aligned(pt, face, .Center)`,
`ui.Font.line_height`, `ui.FACE_REGULAR`, `ui.FACE_MEDIUM`, `ui.FACE_SEMIBOLD`, `ui.FACE_TABULAR_MONO`.
`ui.Insets`: `.all(f32)`, `.xy(x, y)`, `.zero()`, `.unset()`.

`ui.Theme.dark()` / `ui.Theme.light()` fields: `bg`, `surface`, `border`, `subtle`, `text`, `muted`, `accent`.

## 5. `ui.tokens` (canonical colors)

```blood
ui.tokens.Theme.Dark / .Light
ui.tokens.DARK_TONES / DARK_INKS / LIGHT_TONES / LIGHT_INKS
ui.tokens.Tone.Sunken/.Base/.Raised/.Overlay/.Selected
ui.tokens.Ink.Title/.Text/.Quiet/.Faint/.Accent/.Link/.Ok/.Warn/.Danger
ui.tokens.Theme.tone(th, t) -> ToneRow { l, c, h, rgb: u32, c256 }
ui.tokens.Theme.ink(th, i) -> InkRow { ..., rgb: u32, ... }
```
Canonical dark accent: `0xe8605b` (`Ink.Accent`), light accent `0xc52b30`.

## 6. `ui.kit` signatures (argument order varies!)

```blood
ui.kit.button(mut v, key, label, ui.kit.ButtonStyle { kind, size, radius, disabled, fill }, theme, msg)
ui.kit.icon_button(mut v, key, label, symbol, size, kind, theme, msg)
ui.kit.switch(mut v, key, label, checked, msg, theme)          // msg before theme
ui.kit.switch_compact(mut v, key, label, checked, msg, theme)
ui.kit.checkbox(mut v, key, label, checked, msg, theme)
ui.kit.radio_row(mut v, key, label, checked, msg, theme)
ui.kit.segments(mut v, key, labels: [str], choice: u64, width: f32, theme, pick: |u64| -> Msg)
ui.kit.field(mut v, key, label, f: ui.TextField, theme, send: |move ui.FieldChange| -> Msg)
ui.kit.divider_h(mut v, key, theme)
ui.kit.divider_v(mut v, key, theme)
ui.kit.section_heading(mut v, key, title, theme)
ui.kit.card(mut v, key, pad, gap, radius, theme, body)
ui.kit.card_toned(mut v, key, tone: ui.kit.CardTone, theme, body)
ui.kit.card_titled(mut v, key, title, subtitle, tone, theme, body)
ui.kit.ButtonKind.Primary/.Secondary/.Ghost/.Danger
ui.kit.ButtonSize.Sm/.Md/.Lg
ui.kit.CardTone.Default/.Elevated/.Outlined/.Subtle
```
`ui.kit` also has `accordion`, `avatar_*`, `badge`, `dialog`, `drawer`, `feedback`,
`menu`, `popover`, `progress`, `select`, `skeleton`, `slider`, `tabs`, `toast`, `tooltip`,
`rolling_number` — **but their exact argument orders were not fetched**. Prefer composing
primitives directly with `v.style` when you need a custom look, or fetch the upstream file
before calling one of those.

## 7. Commands, animation, events

```blood
fn on(mut s: State, move msg: Msg, move cmds: ui.Cmds<Msg>) -> ui.Cmds<Msg> {
    match msg {
        .Save => cmds.after(std.time.millis(500), .Saved)
        .Close => cmds.quit()
        _ => {}
    }
    move cmds
}
```
`cmds.send(msg)`, `cmds.after(delay, msg)`, `cmds.focus(id)`, `cmds.quit()`, `cmds.fullscreen()`,
`cmds.animate(id, prop, to, token)`, `cmds.push(effect)`.
`ui.KeyIn.Char { ch: 'k' }`, `ui.KeyIn.Escape`, `ui.Mods { cmd: true }` (Ctrl on Win/Linux),
`ui.key("root").child("buttons").child("add")`.

## 8. App entry & headless tests

```blood
pub fn main() -> u8 {
    provide { ui.WindowHost } { ui.run("Red UI Kit", 900.0, 640.0, State {}, draw, on) }
}
```
Headless test pattern (no window needed):
```blood
test "clicking Add counts up" {
    let s = State {}
    let w = ui.Scene.open<Msg>(64, 320.0, 160.0)
    let sh = ui.FakeShell {}
    let _ = w.step_with(s, mut sh, ui.OutlineText {}, draw)
    let add = ui.key("root").child("buttons").child("add")
    w.input_with(mut s, .Activate { id: add }, draw, on)
    assert s.count == 1
}
```

## 9. Hard limits

- A `ui.StyleId` lasts **one frame**. Keep `ui.Style` values across frames, never `StyleId`.
- `v.canvas`: ≤ 256 strokes, ≤ 128 triangles; use `v.tris` for larger meshes.
- `v.on_click` is a no-op on `v.scroll` containers and text-field buttons.
- `v.on_click`, `v.spring_size`, `v.on_input`, `v.on_key`, `v.decorative`, `v.describe` attach to
  the innermost open container before its first child or the most recently closed node.
- `v.col_rev`/`v.row_rev`: change `rev` whenever anything inside changes including messages.
- `v.width()`/`v.height()`/`v.list` force viewport-dependent rebuilds; `v.vp()` does not.
- `v.key` matches modifiers exactly; on Windows/Linux Ctrl maps to `cmd`, Super/Win to `ctrl`.
- Style `overlay: true` defaults `blocks_input: true`. `frost`/`glass` are macOS-only.
- Windows `pkg/ui` is experimental; develop against headless tests + `ui.web` + macOS/Linux CI.
