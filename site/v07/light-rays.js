/* Red UI Kit: Sunlight slanting through five arched windows onto the floor of a red hall. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  A.add('light_rays', {
    w: 440, h: 280, label: "Sunlight through arched windows", args: [0.6, 0.8],
    bg: (p) => p.accent,
    controls: [{"label": "Width", "arg": 0}, {"label": "Brightness", "arg": 1}], drag: [0, 1],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [spread, intensity] = args;
      let wide = sat(spread);
      let sun = sat(intensity);
      let lean = w * (0.10 + 0.10 * sin(t * 0.22));
      let glass = blend(blend(p.accent, deep(p), 0.25), blend(p.spark, p.on_accent, 0.55), sun);
      let half = w * 0.052;
      let fat = half * (1.0 + wide * 1.1);
      slab(c, 0.0, h * 0.68, w, h * 0.32, blend(p.accent, deep(p), 0.38));
      slab(c, 0.0, h * 0.655, w, h * 0.03, blend(p.accent, deep(p), 0.55));
      for (let i = 0; i < 5; i++) {
        let x = w * (0.14 + i * 0.18);
        slab(c, x - half, h * 0.22, half * 2.0, h * 0.24, glass);
        disc(c, x, h * 0.22, half, glass);
        line(c, x, h * 0.13, x, h * 0.46, 2.5, p.accent);
        line(c, x - half, h * 0.24, x + half, h * 0.24, 2.5, p.accent);
        line(c, x - half, h * 0.35, x + half, h * 0.35, 2.5, p.accent);
        rod(c, x - half * 1.25, h * 0.47, x + half * 1.25, h * 0.47, h * 0.02, blend(p.accent, deep(p), 0.3));
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [spread, intensity] = args;
      let wide = sat(spread);
      let sun = sat(intensity);
      let lean = w * (0.10 + 0.10 * sin(t * 0.22));
      let glass = blend(blend(p.accent, deep(p), 0.25), blend(p.spark, p.on_accent, 0.55), sun);
      let half = w * 0.052;
      let fat = half * (1.0 + wide * 1.1);
      for (let i = 0; i < 5; i++) {
        let x = w * (0.14 + i * 0.18);
        let fx = x + lean * 1.1;
        let gold = blend(p.spark, p.on_accent, 0.35);
        quad(c, fx - fat * 0.95, h * 0.79, fx + fat * 0.95, h * 0.79, fx + lean * 0.35 + fat * 1.2, h * 0.94, fx + lean * 0.35 - fat * 1.2, h * 0.94, fade(gold, 0.12 + 0.8 * sun));
        grad(c, x - half, h * 0.2, x + half, h * 0.2, fx + lean * 0.35 + fat * 1.2, h * 0.94, fx + lean * 0.35 - fat * 1.2, h * 0.94, fade(gold, 0.62 * sun), fade(gold, 0.05 * sun));
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [spread, intensity] = args;
      let wide = sat(spread);
      let sun = sat(intensity);
      let lean = w * (0.10 + 0.10 * sin(t * 0.22));
      let glass = blend(blend(p.accent, deep(p), 0.25), blend(p.spark, p.on_accent, 0.55), sun);
      let half = w * 0.052;
      let fat = half * (1.0 + wide * 1.1);
      let px = w * 0.5;
      quad(c, px - w * 0.05, h * 0.74, px + w * 0.05, h * 0.74, px + w * 0.05, h * 0.9, px - w * 0.05, h * 0.9, blend(p.cool, deep(p), 0.1));
      quad(c, px - w * 0.065, h * 0.72, px + w * 0.065, h * 0.72, px + w * 0.065, h * 0.755, px - w * 0.065, h * 0.755, p.cool);
      let lit = 0.5 + 0.5 * cos((lean / w - 0.1) * 22.0);
      drop(c, px, h * 0.655, h * 0.07, blend(blend(p.spark, deep(p), 0.25), p.on_accent, 0.55 * lit * sun));
      disc(c, px - h * 0.022, h * 0.645, h * 0.017, p.on_accent);
      for (let i = 0; i < 44; i++) {
        let u = fract(seed(i) + t * (0.015 + 0.03 * seed(i * 2.0)));
        let k = floor(seed(i * 3.0) * 5.0);
        let x = w * (0.14 + k * 0.18) + lean * 1.4 * u + (seed(i * 5.0) - 0.5) * half * 2.2 + sin(t * 0.9 + i) * 3.0;
        disc(c, x, h * (0.24 + 0.66 * u), 0.9 + seed(i * 7.0) * 1.9, fade(p.on_accent, sun * smooth(u * 5.0) * (1.0 - u) * 1.1));
      }
    } }
    ]
  });
  A.demo('light_rays');
})();
