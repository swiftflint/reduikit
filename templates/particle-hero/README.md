# Particle Hero — Red UI Kit template

A complete hero screen built on `reduikit.components.particle_scene`: one particle flock
morphs through five forms — **glyph (Ø)**, **cube**, **sphere**, **heart-tree** and
**torus** — while the statement swaps per station.

## What's inside

| File | Purpose |
|---|---|
| `main.blood` | Hero state, 60 fps tick loop, station controls, `ui.run` entry |
| `package.blood` | Package manifest depending on `ui`, `ui.tokens`, `motion` and the Red UI Kit package via a relative path |

## Run it

From the Red UI Kit repository root:

```sh
blood pkg fetch
blood run reduikit.template.particle_hero.main
```

Or run the workspace check that compiles this template alongside the library:

```sh
blood check
```

## Use it in your own project

1. Install the component and its shared particle helpers:

   ```sh
   python registry/add.py --registry . --out src particle_scene
   ```

   This copies `src/components/particle_scene.blood` plus `tokens.blood`, `theme.blood`,
   `motion.blood` and `particles.blood`.

2. Copy this folder into your project and point the `reduikit` path dependency in
   `package.blood` at the folder that contains `tokens.blood` / `theme.blood` / `motion.blood`.

3. Swap the palette pack in `draw` (`reduikit.palette(ui.tokens.Theme.Dark, .Safelight)`)
   and edit the `statement()` strings to match your product.

## Controls

- **Shape buttons** jump to a station and fire a burst pulse.
- **Pulse** scatters the flock; particles spring back into the active form.
- **Auto** cycles stations every ~4.5 s (135 ticks at 33 ms); **Pause** freezes the tick.

The five individual shapes are also available as standalone components:
`particle_glyph`, `particle_cube`, `particle_sphere`, `particle_heart`, `particle_torus`.
