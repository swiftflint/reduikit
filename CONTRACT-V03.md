# Red UI Kit v0.3 — signature animated components contract

All new files declare `namespace reduikit.components`, take `p: reduikit.Palette`, and use only verified
v0.0.23 API (`API-CONTRACT.md` plus the string API below). Every component must pass `blood check`.

## Exact signatures

```blood
pub fn liquid_button<Msg>(mut v: ui.View<Msg>, key: str, label: str, phase: u64, pressed: bool, p: reduikit.Palette, move msg: Msg)
pub fn ascii_glitch_ripple<Msg>(mut v: ui.View<Msg>, key: str, text: str, tick: u64, active: bool, p: reduikit.Palette)
pub fn highlight_grid<Msg>(mut v: ui.View<Msg>, key: str, labels: [str], active: u64, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn animated_beam<Msg>(mut v: ui.View<Msg>, key: str, from: str, to: str, phase: f32, p: reduikit.Palette)
pub fn typing_animation<Msg>(mut v: ui.View<Msg>, key: str, text: str, chars: u64, p: reduikit.Palette)
pub fn animated_list<Msg>(mut v: ui.View<Msg>, key: str, items: [str], reveal: u64, p: reduikit.Palette)
pub fn sparkles_text<Msg>(mut v: ui.View<Msg>, key: str, text: str, tick: u64, p: reduikit.Palette)
pub fn slide_to_confirm<Msg>(mut v: ui.View<Msg>, key: str, label: str, progress: f32, p: reduikit.Palette, move confirm: Msg)
pub fn bento_grid<Msg>(mut v: ui.View<Msg>, key: str, titles: [str], subtitles: [str], accented: [bool], p: reduikit.Palette, pick: |u64| -> Msg)
pub fn hover_reveal_list<Msg>(mut v: ui.View<Msg>, key: str, items: [str], active: u64, p: reduikit.Palette, pick: |u64| -> Msg)
pub fn toast_stack<Msg>(mut v: ui.View<Msg>, key: str, titles: [str], p: reduikit.Palette)
pub fn pulse_rings<Msg>(mut v: ui.View<Msg>, key: str, tick: u64, p: reduikit.Palette)
```

## Attribution & motion intent (12 new → 46 total)

| Component | Origin | Signature motion |
|---|---|---|
| `liquid_button` | Vengeance UI — Liquid Button | Organic ink-blob layers shifting with `phase`, scale recoil when `pressed` |
| `ascii_glitch_ripple` | Vengeance UI — ASCII Glitch Ripple | Character scramble wave across `text` driven by `tick` when `active` |
| `highlight_grid` | Vengeance UI — Highlight Grid | Color plate glides behind the `active` cell via `v.stack` + `v.spacer` |
| `animated_beam` | Magic UI — Animated Beam | Traveling crimson light dot between `from` and `to` driven by `phase` 0..1 |
| `typing_animation` | Magic UI — Typing Animation | Prefix of `text` of length `chars` + blinking accent caret |
| `animated_list` | Magic UI — Animated List | `reveal` items stagger in with `fade_enter: true` and crimson index dots |
| `sparkles_text` | Magic UI — Sparkles Text | `text` + 3 orbiting accent sparkle rects whose offsets derive from `tick` |
| `slide_to_confirm` | Kokonut UI / iOS | Knob translated by `progress` via `v.spacer`, crimson fill, `confirm` message |
| `bento_grid` | Aceternity UI — Bento Grid | 2-column staggered cells; `accented[i]` gets spotlight wash + accent border |
| `hover_reveal_list` | ObsidianUI — Hover Image | Row list + elevated preview panel with `fade_enter: true` for `active` |
| `toast_stack` | Sonner / shadcn/ui | Up to 3 layered cards with depth scale, opacity falloff, crimson tone dot |
| `pulse_rings` | Magic UI — Ripple / Aceternity | Concentric accent rings expanding by `tick % 3` via `scale` + `opacity` |

## Verified Blood string API (from official `skills/blood/SKILL.md`)

```
.len()->u64 .byte(u64)->u8 .is_empty()->bool .starts_with(str)->bool .ends_with(str)->bool .contains(str)->bool
.find(str)/.find_from(str,u64)->u64 fails { NotFound } mut .push(str)
.trim()->str .split(str)->Vec<str> .lines()->Vec<str> .replace(str,str)->str
s[a..b]->view str (traps on UTF-8 boundary)
.chars()->std.text.Chars (for c:u32) .is_char_boundary(u64)->bool .floor_char_boundary(u64)->u64
std.text.join(Vec<str>,str)->str  std.text.push_u64(mut s:str,u64)
```

Use `.floor_char_boundary(n)` before slicing to avoid UTF-8 traps. Avoid inventing `.slice()` on str.

## Guardrails

- Clamp `phase`, `progress`, `chars`, `reveal`, and all array indices; guard empty arrays.
- `v.on_click`, `v.spring_size`, `v.decorative`, `v.describe` attach to the innermost open container
  before its first child or the most recently closed node.
- `ui.StyleId` is frame-scoped; never cache across frames. Never invent `ui.Style` / `ui.Color` symbols.
- Use `v.stack` + `v.spacer` + `v.button_box` idioms from `src/components/tabs.blood`.
