/* Red UI Kit: A wall of tumbling blocks that flips between three bright foils as light passes over. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function foil(k, p) {
    let f = fract(k) * 4.0;
    if (f < 1.0) { return blend(p.accent, p.spark, smooth(f * 1.6 - 0.3)) }
    if (f < 2.0) { return blend(p.spark, p.cool, smooth(f * 1.6 - 1.9)) }
    if (f < 3.0) { return blend(p.cool, blend(p.cool, p.on_accent, 0.62), smooth(f * 1.6 - 3.5)) }
    return blend(blend(p.cool, p.on_accent, 0.62), p.accent, smooth(f * 1.6 - 5.1));
  }
  A.add('holo_mosaic', {
    w: 440, h: 280, label: "A wall of blocks changing colour like foil", args: [14, 0.8],
    bg: (p) => p.accent,
    controls: [{"label": "Density", "arg": 0, "min": 2, "max": 24, "step": 1}, {"label": "Shimmer", "arg": 1}], drag: [null, 1], snap: [0],
    layers: [
    { n: 5, draw(c, t, w, h, p, args, q) {
      const [tiles, shimmer] = args;
      let cols = 4.0 + floor((whole(tiles, 2, 24) - 2.0) / 22.0 * 5.0);
      let gleam = sat(shimmer);
      let half = w / cols * 0.5;
      let side = half * 1.1547;
      for (let i = 0; i < 21; i++) {
        let at = q * 21.0 + i;
        let row = floor(at / (cols + 1.0));
        let col = at % (cols + 1.0);
        let x = (col * 2.0 + row % 2.0) * half;
        let y = row * side * 1.5 + side * 0.1;
        if (y < h + side) {
          let u = x / w;
          let v = y / h;
          let wave = sin(u * 4.0 + v * 3.0 - t * 0.9);
          let hue = foil(u * 0.45 + v * 0.35 + floor(wave * 1.5 + 1.5) * 0.25 * gleam + t * 0.03, p);
          let flash = smooth(1.0 - mag(fract(t * 0.16) * 2.6 - 0.5 - u * 0.8 - v * 0.5) * 3.6) * gleam;
          quad(c, x, y - side, x + half, y - side * 0.5, x, y, x - half, y - side * 0.5, blend(hue, p.on_accent, 0.16 + 0.8 * flash));
          quad(c, x - half, y - side * 0.5, x, y, x, y + side, x - half, y + side * 0.5, blend(hue, p.on_accent, 0.35 * flash));
          quad(c, x, y, x + half, y - side * 0.5, x + half, y + side * 0.5, x, y + side, blend(hue, deep(p), 0.32 - 0.2 * flash));
        }
      }
    } }
    ]
  });
  A.demo('holo_mosaic');
})();
