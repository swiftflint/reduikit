# shade (experimental)

Nothing on the site uses this yet, and it may still change.

Write a pixel shader as a Blood function. `blood check` checks it, `blood test` can run it, and `shade_cli` turns it into
GLSL ES 3.00 for WebGL2 and WGSL for WebGPU.

```blood
pub struct GlowUniforms { view: math.Vec4, accent: math.Vec4 }

pub fn glow_pixel(g: GlowUniforms, at: math.Vec2) -> math.Vec4 {
    let p = at.sub(shade.vec2(0.5, 0.5))
    let light = 1.0 - shade.smoothstep(0.0, 0.5, p.length())
    g.accent.truncate().scale(light).extend(1.0)
}
```

Save it as `shade/scenes/src/glow_pixels.blood`, then:

```sh
blood run shade_cli.main -- shade/src/noise.blood shade/scenes/src          # writes shade/scenes/src/glow_shader.blood
blood run shade_cli.main -- --check shade/src/noise.blood shade/scenes/src  # fails when a shader is out of date
```

The file it writes has `GLOW_GLSL`, `GLOW_WGSL` and `GlowUniforms.words()`, which puts the uniforms in the order the shader
reads them.

`shade/scenes` has Blood Glass, a glass button full of blood that drips, made this way.

## What it reads

- **Entry:** a function called `<scene>_pixel` that takes a struct of uniforms, the place on the canvas (0..1, y up) and up to
  four `shade.Picture`, and returns a colour. Uniforms are `math.Vec4` or lists of them.
- **Types:** `f32 i32 u32 u64 bool`, `math.Vec2 math.Vec3 math.Vec4`, and plain structs of these.
- **Statements:** `let`, assignment, `if`, `for i in a..b`, `while`, `break`, `continue`, `return`. `if` can give a value.
- **Calls:** your own functions, and the ones listed in [`src/rules.blood`](src/rules.blood). Noise is in
  [`src/noise.blood`](src/noise.blood), which is itself Blood that gets translated.

Anything else is refused with its file, line and the reason. Vectors use methods (`a.add(b).scale(2.0)`), because Blood has no
operators for them.

## Where the two sides differ

- `shade.fwidth` is always 0 on the processor, which sees one pixel at a time.
- `shade.sample` reads the full-size picture on the processor and ignores the level.
- Blood stops the program when a whole number overflows or a list is read past its end. A graphics card does neither.
- `u64` has 32 bits on the graphics card. Use it to count and to pick from a list.
- `sin`, `pow` and the like may differ in the last digits from one graphics card to the next.
