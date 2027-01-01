/* Red UI Kit: A paint whirlpool that carries the four card suits round its eye. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  A.add('balatro', {
    w: 440, h: 280, label: "Card suits circling in swirled paint", args: [0.6, 4],
    bg: (p) => p.accent,
    controls: [{"label": "Twist", "arg": 0}, {"label": "Blockiness", "arg": 1, "min": 0.25, "max": 12, "step": 0.05}], drag: [0, 1],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [swirl, pixel_size] = args;
      let twist = 0.6 + sat(swirl) * 4.6;
      let rough = sat((pixel_size - 0.25) / 11.75);
      let block = rough * rough;
      let x0 = w * 0.5;
      let y0 = h * 0.5;
      for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 10; j++) {
          let ra = 0.03 + j * 0.073;
          let rb = ra + 0.073;
          let mid = (ra + rb) * 0.5;
          let qa = mix(ra, mid, block);
          let qb = mix(rb, mid, block);
          let base = i * TAU / 6.0 + t * 0.28;
          let aa = base - twist * sqrt(qa) * 1.5;
          let ab = base - twist * sqrt(qb) * 1.5;
          let wa = 0.30 + 0.16 * sin(qa * 9.0 - t * 0.9 + i);
          let wb = 0.30 + 0.16 * sin(qb * 9.0 - t * 0.9 + i);
          let hue = tint(i % 3.0 == 0.0, p.spark, tint(i % 3.0 == 1.0, p.cool, blend(p.accent, deep(p), 0.5)));
          quad(c, x0 + cos(aa - wa) * ra * w, y0 + sin(aa - wa) * ra * w * 0.8, x0 + cos(ab - wb) * rb * w, y0 + sin(ab - wb) * rb * w * 0.8, x0 + cos(ab + wb) * rb * w, y0 + sin(ab + wb) * rb * w * 0.8, x0 + cos(aa + wa) * ra * w, y0 + sin(aa + wa) * ra * w * 0.8, hue);
        }
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [swirl, pixel_size] = args;
      let twist = 0.6 + sat(swirl) * 4.6;
      let rough = sat((pixel_size - 0.25) / 11.75);
      let block = rough * rough;
      let x0 = w * 0.5;
      let y0 = h * 0.5;
      for (let i = 0; i < 16; i++) {
        let u = fract(i / 16.0 + t * 0.035);
        let r = (1.0 - u) * 0.48 + 0.14;
        let a = i * 2.399963 + t * 0.28 - twist * sqrt(r) * 1.5;
        let x = x0 + cos(a) * r * w;
        let y = y0 + sin(a) * r * w * 0.8;
        let s = h * (0.022 + 0.05 * r) * smooth(u * 8.0) * smooth((1.0 - u) * 7.0);
        let ink = tint(i % 2.0 == 0.0, p.on_accent, deep(p));
        let kind = i % 4.0;
        if (kind == 0.0) { drop(c, x, y + s * 0.3, s * 0.85, ink) }
        if (kind == 1.0) { quad(c, x, y - s * 1.5, x + s * 1.05, y, x, y + s * 1.5, x - s * 1.05, y, ink) }
        if (kind == 2.0) {
          disc(c, x, y - s * 0.65, s * 0.62, ink);
          disc(c, x - s * 0.66, y + s * 0.3, s * 0.62, ink);
          disc(c, x + s * 0.66, y + s * 0.3, s * 0.62, ink);
          tri(c, x, y - s * 0.3, x + s * 0.5, y + s * 1.45, x - s * 0.5, y + s * 1.45, ink);
        }
        if (kind == 3.0) {
          disc(c, x - s * 0.55, y - s * 0.35, s * 0.66, ink);
          disc(c, x + s * 0.55, y - s * 0.35, s * 0.66, ink);
          tri(c, x - s * 1.12, y - s * 0.02, x + s * 1.12, y - s * 0.02, x, y + s * 1.35, ink);
        }
      }
      disc(c, x0, y0, h * 0.085, p.on_accent);
      disc(c, x0, y0, h * (0.045 + 0.008 * sin(t * 2.0)), p.accent);
    } }
    ]
  });
  A.demo('balatro');
})();
