# Red UI Kit v0.5 — Particle World suite + Particle Hero template

Native translation of the five-form particle scene: one particle flock morphs through **glyph (Ø)**,
**cube**, **sphere**, **heart-tree** and **torus** targets, with spring-to-target physics, curl flow,
pointer scatter, heartbeat pulses, drifting embers and orbit rings. All code follows the active
`reduikit.Palette` — accent drives the flock, a violet companion and lavender highlight keep the
luminous particle family readable on every pack.

## Files

| File | Role |
|---|---|
| `src/particles.blood` | Shared helpers: `ParticlePalette`, `palette(p)`, deterministic samplers `sample_shape/sample_glyph/sample_cube/sample_sphere/sample_heart/sample_torus`, canvas painters `paint_backdrop`, `paint_glow`, `paint_orbits`, `paint_particles`, `paint_embers`, `paint_pulse`, plus `c01`, `shape_index`, `shape_label`, `tick_time` |
| `src/components/particle_scene.blood` | Full scene component (two canvas layers, 128 particles total) |
| `src/components/particle_glyph.blood` | Ø ring + slash flock |
| `src/components/particle_cube.blood` | Rounded cube flock (six faces) |
| `src/components/particle_sphere.blood` | Fibonacci-lattice orb flock |
| `src/components/particle_heart.blood` | Heart-tree flock (canopy + trunk + branches) |
| `src/components/particle_torus.blood` | Tilted torus ring flock |
| `src/components/v05_tests.blood` | 3 headless render/clamp tests |
| `templates/particle-hero/` | Complete hero template app (`main.blood`, `package.blood`, `README.md`) |

`registry/add.py` copies `src/particles.blood` alongside `tokens.blood`, `theme.blood` and `motion.blood`.

## Exact signatures (6 new → 77 total with concurrent editor components)

```blood
pub fn particle_scene<Msg>(mut v: ui.View<Msg>, key: str, shape: u64, phase: f32, tick: u64, burst: f32, p: reduikit.Palette)
pub fn particle_glyph<Msg>(mut v: ui.View<Msg>, key: str, tick: u64, burst: f32, p: reduikit.Palette)
pub fn particle_cube<Msg>(mut v: ui.View<Msg>, key: str, tick: u64, burst: f32, p: reduikit.Palette)
pub fn particle_sphere<Msg>(mut v: ui.View<Msg>, key: str, tick: u64, burst: f32, p: reduikit.Palette)
pub fn particle_heart<Msg>(mut v: ui.View<Msg>, key: str, tick: u64, burst: f32, p: reduikit.Palette)
pub fn particle_torus<Msg>(mut v: ui.View<Msg>, key: str, tick: u64, burst: f32, p: reduikit.Palette)
```

### Parameters

| Parameter | Type | Meaning |
|---|---|---|
| `shape` | `u64` | Active form for `particle_scene`: `0` glyph, `1` cube, `2` sphere, `3` heart, `4` torus (`% 5`, clamped) |
| `phase` | `f32` | Journey progress `0..1` (clamped, non-finite → 0) driving the phase progress ring |
| `tick` | `u64` | Frame counter at 60 ticks per second (`tick % 36000` → seconds); drives spin, sway, jitter, embers |
| `burst` | `f32` | Energy pulse `0..1` (clamped) — expands the flock, brightens particles, adds pulse rings |
| `p` | `reduikit.Palette` | Active palette; `reduikit.particles.palette(p)` derives the particle colour family |

## Native translation notes

- Shapes are sampled deterministically in unit space and normalized to max radius `0.66`:
  glyph ring band (`0.50 ± 0.11`) + 68° slash; cube faces at `s = 0.62` with 22% rounding toward a sphere;
  Fibonacci sphere `r = 0.63`; heart-tree parametric curve (`16 sin³t / 17`, `13 cos t − 5 cos 2t − 2 cos 3t − cos 4t`)
  on 16% trunk/branches; torus `R = 0.9`, `r = 0.3`, scaled `0.55`.
- `paint_particles` rotates around Y (shape-specific spin/sway), tilts X (torus `0.58`, cube `0.34`),
  perspective-projects (`1 / (1 + z * 0.26)`), depth-tints and draws one tiny triangle per particle.
  `from..to` splits the flock across canvases to stay inside the `128`-triangle `v.canvas` budget:
  solo shapes use 12 glow + 104 particles + 8 embers = 124 triangles; `particle_scene` uses two
  canvases (backdrop 10 + glow 12 + 64 particles = 86; near 64 particles + 14 embers = 78).
- `paint_pulse` draws two burst rings while `burst > 0.02` and a `c.ring` phase arc at `radius * 1.62`.

## Template — Particle Hero

`templates/particle-hero/main.blood` (`namespace reduikit.template.particle_hero`, entry `reduikit.template.particle_hero.main`):

- `State { shape, phase, tick, burst, auto, paused }`, `Msg { Tick, Pick(u64), Pulse, ToggleAuto, TogglePause, Next, Prev }`.
- `on` advances `tick` / `phase`, decays `burst` by `0.045` per tick, auto-advances `shape` every `135` ticks,
  and reschedules `cmds.after(std.time.millis(33), .Tick)`.
- `draw` renders the `particle_scene` plus a per-station statement, shape buttons, prev/next, Pulse, Auto and Pause.
- Live web preview: `site/#/templates` (`site/v05/particles.js` + `demos-particles.js` implement the full
  five-shape flock in canvas 2D: spring-to-target, curl flow, pointer fluid impulse + scatter meter,
  heartbeat with ember bursts, glow accumulation, orbit rings, pointer parallax).
