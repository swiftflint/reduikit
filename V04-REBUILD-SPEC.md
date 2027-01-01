# Red UI Kit v0.4 faithful rebuild spec

Goal: the previous v0.4 components were approximated from names and looked wrong. Rebuild every assigned
component faithfully from the REAL reference sources in `reduikit/.refs/` and the specs below — visuals,
proportions, layout structure, hover/pointer interactions, and motion.

Deliverables per assigned component:
1. A faithful interactive web demo in your group's `reduikit/site/v04/demos-{x}.js` + `demos-{x}.css`.
2. A faithful native Blood implementation in `reduikit/src/components/<name>.blood` preserving the EXACT exported signature.

## Web module contract (already wired in `site/app.js` and `site/index.html`)

`app.js` calls `window.V04_DEMOS[slug].html()` for preview markup, and calls `mount(d, out)` on render/theme refresh.
- `d` is the root element your `html()` returned; give it `id="d"` and `class="stage-inner rv-..."`.
- `out(msg)` updates the status bar (`[data-out]` inside `d`); include `<div class="rv-out mono" data-out>...</div>` in your markup to show live readouts/hints.
- `mount(d, out)` MUST return a cleanup function that cancels all `setInterval`, `cancelAnimationFrame`, and removes window/document event listeners. Also clean up listeners on elements you created if needed (removing root `d` from DOM removes its descendants' listeners, window/document ones must be removed explicitly).
- `html()` and `mount()` must be idempotent-safe: `mount` can run twice on the same `d` (theme pack switch). Never duplicate canvases or leave orphaned intervals.
- Scope ALL CSS selectors to your `rv-` prefixed classes (e.g. `.rv-comet`, `.rv-comet-glare`) so old `styles.css` rules cannot match. Never use unprefixed class names like `cometc`, `bbeam`, `cal`, `mcard`, `backlight`, `cmenu`, `dragcard`, `tiltc`, `ascii`, `dither`, `pfield`, `gfcards`, `cside`, `wgrid`, `fstack`, `f4`, `thov`, `cflip`, `term`, `diff`, `estate`.
- Use Red UI Kit CSS variables for theme adaptability: `var(--bg)`, `var(--sunken)`, `var(--surface)`, `var(--raised)`, `var(--border)`, `var(--subtle)`, `var(--text)`, `var(--muted)`, `var(--faint)`, `var(--accent)`, `var(--accent-soft)`, `var(--ok)`, `var(--warn)`, `var(--danger)`, `var(--link)`, `var(--mono)`. Check `site/styles.css` `:root` for exact names before using one you are unsure of. When a reference has an iconic specific color (e.g. CometCard rainbow text gradient, ContainerTextFlip `#374151→#1f2937` pill gradient, folder manila amber), use it — fidelity to the reference look comes first, while surrounding chrome uses Red UI Kit tokens.
- Stage default has `padding: 46px 28px`, `min-height: 270px`, `.stage-inner { width:100%; max-width:680px }`. For wide/edge-to-edge demos you can add `rv-bleed` on root and include `.preview-stage:has(.rv-bleed) { padding: 22px; }` in your CSS, and override `max-width` via your `rv-` class (`.stage-inner.rv-wide { max-width: 740px }`).
- Self-contained artwork: do NOT hotlink external images that may 403 or break. Render rich procedural SVG or `<canvas>` artwork (landscapes, gradients, 3D prisms, photos-like scenes) inline so demos look gorgeous offline. For polaroids/cards, high-quality multi-stop SVG gradients with mountains/sky/sun/grain silhouettes look like real photos and never break.
- Do not run a persistent HTTP server. Verify JS syntax with `node --check <file>`.

## Blood rules (verified v0.0.23 — read `API-CONTRACT.md` too)

- No semicolons. One statement per line. `//` comments only. `let` bindings CAN be reassigned (`let i: u64 = 0` then `i += 1`); never write `let mut`.
- Closures for containers: `v.col("key", ui.Box { ... }) { mut v => ... }`.
- `ui.StyleId` is frame-scoped: create styles inside draw each frame via `v.style(ui.Style { ... })`, never store them globally.
- `ui.Style` verified fields: `bg`, `hover_bg`, `pressed_bg`, `color`, `hover_color`, `border`, `border_w`, `radius`, `corners` (`.Capsule`/`.Squircle`/`.Rounded`/`.Sharp`), `pad: ui.Insets.all(f32)` / `.xy(x,y)` / `.zero()`, `font: ui.Font.sized(pt, ui.FACE_SEMIBOLD)`, `opacity`, `scale`, `anchor_x`, `anchor_y`, `animate: true`, `fade_enter: true`, `blocks_input: false`, `clip_children: true`, `shadow_blur`, `shadow_dy`, `shadow_alpha`. NO CSS3D rotate, NO offset_x — position overlay layers inside `v.stack` using `v.spacer("k", .Fixed { pt: x }, .Fixed { pt: y })` or rows/cols with spacers.
- `ui.Box` fields: `w`, `h` (`.Fill`, `.Hug`, `.Fixed { pt: f32 }`), `gap`, `align`, `justify`, `pad`, `min_w`, `min_h`, `max_w`, `max_h`, `style`.
- `v.stack(key, box)` overlays children (later children draw on top). Put `v.decorative()` as first child inside overlay containers used only for visuals. Use `blocks_input: false` on decorative overlay styles so they do not block clicks on content below.
- Clicks with callbacks: `v.button_box("k${i}", label_str, width, height, style_id, pick(i))` where `pick(i)` returns `Msg` (`i: u64`). Or wrap container then `v.on_click(pick(i))`. For `move msg` values (like `empty_state` action), use `v.button_box(..., move action)`.
- String interpolation works: `"day${day}"`. Indexing arrays `arr[i]` requires `i` within bounds — always guard against `arr.len()` with `.len()`.
- Math: `std.f32.sin(x)` and `std.f32.cos(x)` exist (`std.f32.TAU`, `std.f32.PI`). `std.f32.clamp(x, lo, hi)` requires literal/static or proven `lo <= hi` (`std.f32.clamp` has `requires lo <= hi` — safest is `std.num.clamp<f32>(x, lo, hi)` or if-else). Always guard NaN/Inf with `std.f32.is_finite(x)`.
- Never trap on extreme test inputs: `""` empty strings/arrays, `std.u64.MAX`, `-9999.0`, `u64::MAX.to_f32()`. Clamp floats via `if !std.f32.is_finite(x) { ... } else { std.num.clamp<f32>(x, -150.0, 150.0) }`. For `u64` modulo, never divide by `0u64` — guard `n == 0u64` first. For UTF-8 string slicing, use `is_char_boundary` + `floor_char_boundary` pattern from `text_hover_effect` or avoid byte slicing.
- Palette fields: `p.bg, p.sunken, p.surface, p.raised, p.overlay, p.selected, p.border, p.subtle, p.text, p.muted, p.faint, p.accent, p.accent_soft, p.link, p.ok, p.warn, p.danger, p.border_w` (`ui.Color`). Color helpers: `c.with_alpha(a)`, `ui.Color.mix_srgb(a, b, t)`, `ui.Color.over_srgb(bg, fg, t)`, `ui.Color.from_rgb(0xe8605bu32, 1.0)`.
- Do NOT change `registry/`, `CONTRACT-V04.md`, `v04_tests.blood`, or files owned by other groups.

---

## Group A — Aceternity (owner A)

### 1. `tilt_card` — Aceternity 3D Card Effect
Real source: `reduikit/.refs/3d-card.tsx` (read it!). Signature:
`pub fn tilt_card<Msg>(mut v: ui.View<Msg>, key: str, title: str, subtitle: str, tilt: u64, p: reduikit.Palette, body: |mut ui.View<Msg>| -> ())`

Real behavior & look:
- Outer container `perspective: 1000px`, mousemove on container computes `rx = (clientY - top - h/2)/25`, `ry = (clientX - left - w/2)/25`, applies `transform: rotateY(${ry}deg) rotateX(${rx}deg)` with `transform-style: preserve-3d`, `transition: transform 200ms linear` (smooth linear tracking; on mouseleave resets to `rotateY(0) rotateX(0)`).
- CardBody: roughly square-ish card (`w-80`/`w-88` × `h-[22rem]` in preview), `rounded-2xl p-6`, dark rich surface (`linear-gradient(160deg, #1a1c22, #101114)` with subtle border `rgba(255,255,255,0.1)` and inner shadow), `preserve-3d` so children lift in Z.
- Exact demo content + Z-lift:
  - `CardItem translateZ="50"`: bold title `"Make things float in air"` (use passed title only in Blood; web uses exact demo text `Make things float in air` with subtitle `Hover over this card to unleash the power of CSS perspective` — 13px muted `max-width: 26ch`).
  - `CardItem translateZ="80"`: hero visual block (~`w-full h-44` rounded-xl) with rich procedural SVG artwork (crimson/violet mountain or nebula render — detailed, glowing, crisp) and deep shadow `0 20px 40px rgba(0,0,0,.45)` on hover. It visually floats above the card!
  - Bottom row (`display:flex; justify-content:space-between; margin-top:auto`): `CardItem translateZ="30"` button `"Try now →"` (dark/white pill: in dark mode `bg-white text-black`, or crisp dark pill with light border) and `CardItem translateZ="30"` button `"Sign up"` (`bg-transparent border border-white/25 text-white`). Clicking buttons updates `out(...)` and `e.stopPropagation()`.
- On mouseenter add `is-entered` class on card; `.is-entered .z50 { transform: translateZ(50px) }` etc. On leave all `.z*` return to `translateZ(0)` smoothly (`transition: transform .25s ease`). Subtle dynamic sheen following pointer.

### 2. `ascii_art` — Aceternity ASCII Art
Real source: `reduikit/.refs/ascii-art.tsx` (read first 180 lines). Signature:
`pub fn ascii_art<Msg>(mut v: ui.View<Msg>, key: str, rows: [str], tick: u64, p: reduikit.Palette)`

Real behavior: converts an image into ASCII via pixel luminance → charset `" .,:;i1tfLCG08@"` (index 0 = darkest/space or inverted per background — pick mapping so bright areas get dense chars `@#0G` on dark background so a bright subject glows as dense glyphs on dark!). Props in reference: `resolution` (~80), `charset` presets (`standard`, `blocks: " ░▒▓█"`, `binary: " 01"`, `dots: " ·•●"`), `colored` boolean, `animated`, `animationStyle: "fade" | "typewriter" | "matrix"`.
- Web: draw 2–3 high-contrast artworks onto an offscreen `<canvas>` (e.g. a dramatic crimson-lit astronaut/helmet or glowing orb with horizon mountains + moon — strong chiaroscuro with bright subject on dark sky so luminance maps into a clear recognizable picture!). Sample ~76 columns, compute rows with char aspect correction (~0.48 factor for monospace line-height 0.62 / char width 0.6 — tune so the subject looks properly proportioned, not squashed). Render `<pre>` with `font-family: var(--mono)`, `font-size: 9px`, `line-height: 8.5px`, `letter-spacing: 0`, `margin: 0` inside a sleek dark terminal/frame card (`border`, `radius: 12px`, subtle scanline/header `"ascii-art · resolution 76"`).
- Controls row (small pill buttons): charset select (`Standard`, `Blocks`, `Binary`, `Dots`), animation replay (`Fade`, `Typewriter`, `Matrix`), and `Colored` toggle (each character colored by sampled RGB vs monochrome crimson-tinted `#f2d7d5`/`var(--text)`). `matrix` animation briefly shows katakana scramble characters before locking into the target luminance char over ~1.2s; `typewriter` reveals in sweep order; `fade` fades rows/cells in staggered. Clean up all timers/RAF.

### 3. `cards_block` — Aceternity Cards blocks
References (page descriptions verified): **Content Card** and **Background Overlay Card** (`h-96` aspect cards).
- Content Card: full-bleed scenic background (procedural SVG mountain/aurora photo-style scene filling card), `display:flex; flex-direction:column; justify-content:space-between; height: 300px; border-radius: 16px; overflow: hidden; box-shadow: 0 12px 30px rgba(0,0,0,.3)`; top row: circular avatar (`34px` circle with initials or gradient portrait art, `border: 2px solid rgba(255,255,255,.7)`) + stacked author name (13px semibold white) + read time (`4 min read`, 11px `rgba(255,255,255,.75)`). Bottom: bold white title (`18px`) + 2-line description (`13px`, `rgba(255,255,255,.85)`). On hover: inner bg scales to `1.06` over 500ms and dark overlay deepens to `rgba(0,0,0,0.6)` over 500ms (exact reference behavior).
- Background Overlay Card: static scenic background that on hover swaps/transitions to a lively animated scene (animated flowing gradient ribbons / drifting particles canvas inside card) + `rgba(0,0,0,0.5)` overlay fading in at 500ms; text aligned to bottom (`z-index` above overlay). Badge/tag top-left optional.
- Show these 2 rich cards side-by-side in a responsive grid (`grid-template-columns: repeat(auto-fit, minmax(240px,1fr))`, gap 18px) inside a ~660px wide wrapper with small mono labels above each (`Content Card`, `Background Overlay`). Click cards for `out(...)` feedback.

### 4. `text_hover_effect` — Aceternity TextHoverEffect
Real source: `reduikit/.refs/text-hover-effect.tsx` — copy its exact SVG technique!
- Render an inline `<svg viewBox="0 0 340 120" width="100%" class="rv-svg">` with `<defs>`:
  - `<linearGradient id="..." x1="0%" y1="0%" x2="100%" y2="0%">` stops `#eab308` (0%), `#ef4444` (25%), `#3b82f6` (50%), `#06b6d4` (75%), `#8b5cf6` (100%).
  - `<radialGradient id="...mask" gradientUnits="userSpaceOnUse" r="70" cx="170" cy="60">` `<stop offset="0%" stop-color="white"/><stop offset="100%" stop-color="black"/>` (in `userSpaceOnUse` coordinates use pixel radius ~70 in viewBox units, not %, so it's a tight spotlight!). `<mask id="..." maskUnits="userSpaceOnUse" x="0" y="0" width="340" height="120"><rect ... fill="url(#...mask)"/></mask>` or use `mask` with `rect` 100%x100%.
  - 3 `<text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" style="font: 700 76px Helvetica, Arial, sans-serif; fill: transparent">` layers with `BLOOD` (fits well at 76px in 340 width — verify width ~210px, fits):
    1. Faint base stroke `stroke="var(--border)" stroke-width="0.8"` opacity ~0.5.
    2. Draw-in stroke `stroke="var(--text)" stroke-width="0.8" stroke-dasharray="1000" stroke-dashoffset="1000"` animating `stroke-dashoffset` from 1000 → 0 over 3s ease-out on mount (CSS keyframes).
    3. Rainbow gradient stroke `stroke="url(#grad)" stroke-width="1.1" mask="url(#mask)"` — glowing gradient letters revealed in a circle following cursor.
  - Also add an `automatic` sweep when not hovered (slow Lissajous motion of `cx, cy` via RAF) so the rainbow reveal is immediately visible, and switch to cursor position on `mousemove` (update `cx`/`cy` in SVG viewBox coordinates accounting for `preserveAspectRatio` scaling!). Pause auto-sweep cleanly on hover. Add a subtle toggle `Auto` / `Hover` if helpful.

### 5. `comet_card` — Aceternity CometCard (NOT streaks!)
Real source: `reduikit/.refs/comet-card.tsx` — exact behavior is spring 3D tilt + translate + glare, zero comet lines.
- `rotateDepth = 17.5`, `translateDepth = 20`.
- Track pointer normalized `x = (clientX-left)/w - 0.5`, `y = (clientY-top)/h - 0.5` (`[-0.5,0.5]`).
- Apply via spring-physics RAF loop (implement real spring integrator with `stiffness ~ 180, damping ~ 22` on normalized x & y):
  - `rotateX = y * 35` (i.e. `-17.5` at -0.5 to `17.5` at 0.5)
  - `rotateY = -x * 35`
  - `translateX = x * 40`, `translateY = -y * 40` (match source signs: translateX `[-20,20]` from x, translateY `[20,-20]` from y)
  - `scale: 1.05` on hover, `1` on leave (spring back to 0 on leave).
- Deep layered shadow: `0 60px 90px -20px rgba(0,0,0,0.55), 0 22px 46px rgba(0,0,0,0.35)` plus subtle accent edge.
- Glare overlay `<div class="rv-comet-glare">` with `background: radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,.85) 0%, rgba(255,255,255,.35) 22%, transparent 65%)`, `mix-blend-mode: overlay`, `opacity: 0` default → `0.7` on hover, `gx/gy` mapped 0..100% from pointer.
- Card visual: polished `rounded-2xl` poster/product card (`width: 300px; height: 360px`) — rich inner artwork (metallic/nebula product render or stylized shoe/watch/orb art via layered SVG/CSS gradients + specular rings) + top small mono tag `ACETERNITY` + bottom title `Comet Card` + `17.5° spring rotation · radial glare`. Stage `perspective: 1200px`.

### 6. `container_text_flip` — Aceternity ContainerTextFlip
Real source: `reduikit/.refs/container-text-flip.tsx`.
- Sentence: `Make interfaces feel` + inline pill cycling words `["better", "modern", "beautiful", "awesome"]` every 2600–3000ms (use 2700ms).
- Pill style exact from source:
  - `position: relative; display: inline-block; border-radius: 10px; padding: 8px 15px 12px; text-align: center; font-weight: 700; font-size: clamp(30px, 5vw, 52px); line-height: 1.05; color: #fff;`
  - Background `linear-gradient(to bottom, #374151, #1f2937)`; shadows `inset 0 -1px #10171e, inset 0 0 0 1px rgba(56,189,248,0.14), 0 4px 8px rgba(0,0,0,0.32)` (or light subtle blood accent hairline `rgba(232,96,91,0.22)`).
  - Sentence text around it large bold (`font-size: clamp(26px, 4.4vw, 46px); font-weight: 700; letter-spacing: -0.03em`).
- Width animation: measure target word width using a hidden absolutely-positioned sizer span (`+30px` padding), then set pill `style.width = measured + 'px'` with `transition: width 350ms cubic-bezier(.22,1,.36,1)`. Wrap letters of current word in `<span>` each with CSS animation `opacity 0, filter blur(10px)` → `opacity 1, filter blur(0)` over `0.7s ease-in-out` with `animation-delay: ${i * 0.02}s` (exact stagger). Also replay when clicking the pill. Clean up interval on unmount.

### 7. `draggable_card` — Aceternity DraggableCard (Polaroid collection)
Real source: `reduikit/.refs/draggable-card.tsx` + demo names (`Iceland`, `Japan`, `Norway`, `New Zealand`, `Switzerland`, tagline `If its your first day at Fight Club, you have to fight.`).
- Stage: generous bordered arena (`height: 430px; width: 100%; position: relative; overflow: hidden; perspective: 3000px; border-radius: 16px; background: var(--sunken)`) with faint dot grid + small top-left tagline `"If its your first day at Fight Club, you have to fight."` (12px muted mono) and top-right `Reset` button.
- 4–5 Polaroid cards (`width: 168px`, `background: #f4f4f5` — classic light polaroid frame like real photography — or dark `neutral-900` variant mix; light polaroid paper with dark caption text looks super authentic and contrasts beautifully on dark arena! Use `bg: #f4f4f5; color: #18181b; padding: 10px 10px 14px; border-radius: 8px; box-shadow: 0 20px 40px rgba(0,0,0,.45)`). Photo area (`height: 165px; border-radius: 3px; overflow: hidden`) with distinct procedural SVG landscape per location (Iceland glacier lagoon blue/teal + icebergs; Japan Mt Fuji crimson sun + cherry blossom silhouette; Norway fjord aurora green; Switzerland alpine peaks snow; New Zealand lake/hills). Caption centered below in bold hand-drawn-ish/geometric font (`14px` bold, e.g. `Georgia` italic or `font-weight:700`).
- Initial positions scattered & rotated (`rotateZ(-11deg)`, `rotateZ(8deg)`, `rotateZ(-4deg)`, `rotateZ(13deg)`, `rotateZ(-6deg)`), z-index stacked.
- Real physics per source:
  - On pointermove over a card (not dragging): `dx = clientX - centerX`, `dy = clientY - centerY` → target `rotateX = -dy/300*25`, `rotateY = dx/300*25`, lerped in RAF spring (`stiffness 100, damping 20` approximation via lerp `0.12` is fine, or real spring), plus `whileHover` scale 1.04 and white glare overlay opacity `abs(dx)/300*0.22`.
  - Pointer down: capture pointer, track position + velocity (exponential moving average of `dx/dt`), bring card to front (`zCounter++`), `cursor: grabbing`.
  - Pointer move while dragging: move card freely (`tx, ty` offsets), plus tilt proportional to velocity (`rotateY = clamp(vx*0.4, -25, 25)`, `rotateX = clamp(-vy*0.4, -25, 25)`).
  - Pointer up: fling inertia! Target position advances by `velocity * 180ms` and settles with spring oscillation (`stiffness ~ 50, damping ~ 10` real spring integration in RAF until at rest) AND bounces off arena bounds (clamp `tx, ty` to keep card mostly inside arena, reversing velocity on boundary hit — "jumps on bounds"). When all cards settle, idle RAF can sleep.
  - Clean up window listeners + cancelAnimationFrame on unmount.

### 8. `footer_four_grids` — Aceternity Simple Footer With Four Grids
Verified layout: subtle top border; main row has logo + tagline on left, and FOUR link columns on right (`Pages`, `Socials`, `Legal`, `Account`); horizontal grid divider line separating main area from bottom copyright bar.
- Main row: left brand block (~32% width): brand logo mark (crimson/accent geometric rounded square or Red UI Kit glyph SVG) + wordmark `Red UI Kit` (`font-weight: 600`, 15px) and tagline `"Precision native interfaces for the Blood language. Crafted with ownership and zero GC."` (`13px`, `var(--muted)`, max-width `26ch`, line-height 1.5).
- Right 4 columns (`display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 28px; flex: 1`):
  - `Pages`: Products, Studio, Clients, Pricing
  - `Socials`: Facebook, Instagram, Twitter, LinkedIn
  - `Legal`: Privacy, Terms, Cookies
  - `Account`: Sign Up, Login
  Each group has small semibold heading (`12px` uppercase/semibold `var(--text)`) and vertical list of `13px` `var(--muted)` links with `transition: color .15s` and hover color `var(--text)` + tiny translateX(2px).
- Bottom bar: `border-top: 1px solid var(--border)`, `padding-top: 20px`, flex justify-between: left `"© 2026 Red UI Kit Labs. All rights reserved."` (`12px`, `var(--faint)`), right small status pill with green dot `"All systems operational"` + GitHub/X tiny text links.
- Clicking any footer link prevents navigation and calls `out("footer: <label>")`.
