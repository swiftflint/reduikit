/* Red UI Kit: Northern lights hung as folded curtains over a small house by a lake. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function hem(k, u, t, amp) {
    return 0.50 + k * 0.07 + amp * 0.13 * sin(u * 5.0 + t * 0.55 + k * 1.9) + amp * 0.04 * sin(u * 13.0 - t * 0.8);
  }
  function fold(k, u, t) {
    return u * 1.16 - 0.08 + 0.05 * sin(u * 15.0 + t * 0.5 + k * 2.2);
  }
  A.add('aurora', {
    w: 440, h: 280, label: "Northern lights over a lake", args: [0.7, 0.5],
    bg: (p) => night(p, p.accent, 0.42),
    controls: [{"label": "Sway", "arg": 0}, {"label": "Height", "arg": 1}], drag: [1, 0],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [amplitude, blending] = args;
      let amp = sat(amplitude);
      let soft = sat(blending);
      for (let i = 0; i < 34; i++) {
        let u = seed(i + 3.0);
        disc(c, u * w, seed(i * 1.7 + 9.0) * h * 0.6, 0.7 + seed(i * 2.3) * 1.3, fade(p.on_accent, 0.35 + 0.5 * seed(i * 3.1) * (0.6 + 0.4 * sin(t * 1.6 + i))));
      }
    } },
    { n: 3, draw(c, t, w, h, p, args, k) {
      const [amplitude, blending] = args;
      let amp = sat(amplitude);
      let soft = sat(blending);
      for (let i = 0; i < 40; i++) {
        let u = i / 40.0;
        let z = (i + 1.0) / 40.0;
        let ya = hem(k, u, t, amp);
        let yb = hem(k, z, t, amp);
        let la = (0.20 + 0.30 * soft) * (0.72 + 0.28 * sin(u * 17.0 - t * 1.1 + k));
        let lb = (0.20 + 0.30 * soft) * (0.72 + 0.28 * sin(z * 17.0 - t * 1.1 + k));
        let turn = 0.5 + 0.5 * cos(u * 15.0 + t * 0.5 + k * 2.2);
        let hue = tint(k == 0.0, blend(p.cool, p.on_accent, turn * 0.3), tint(k == 1.0, blend(p.spark, p.on_accent, turn * 0.3), blend(p.accent, p.spark, turn * 0.6)));
        grad(c, fold(k, u, t) * w, ya * h, fold(k, z, t) * w, yb * h, fold(k, z, t) * w, (yb - lb) * h, fold(k, u, t) * w, (ya - la) * h, fade(hue, 0.55 + 0.4 * turn), fade(hue, 0.0));
        line(c, fold(k, u, t) * w, ya * h, fold(k, z, t) * w, yb * h, 2.2, fade(hue, 0.95));
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [amplitude, blending] = args;
      let amp = sat(amplitude);
      let soft = sat(blending);
      for (let i = 0; i < 22; i++) {
        let u = i / 22.0;
        let z = (i + 1.0) / 22.0;
        let fa = 0.74 - 0.10 * sin(u * 6.3 + 0.5) - 0.03 * sin(u * 17.0);
        let fb = 0.74 - 0.10 * sin(z * 6.3 + 0.5) - 0.03 * sin(z * 17.0);
        quad(c, u * w, fa * h, z * w, fb * h, z * w, h, u * w, h, night(p, p.accent, 0.24));
      }
      slab(c, 0.0, h * 0.85, w, h * 0.15, night(p, p.cool, 0.34));
      quad(c, w * 0.235, h * 0.75, w * 0.325, h * 0.75, w * 0.325, h * 0.86, w * 0.235, h * 0.86, p.accent);
      tri(c, w * 0.215, h * 0.755, w * 0.345, h * 0.755, w * 0.28, h * 0.665, blend(p.accent, deep(p), 0.45));
      slab(c, w * 0.262, h * 0.785, w * 0.036, h * 0.05, p.spark);
      for (let i = 0; i < 5; i++) {
        let x = w * (0.62 + i * 0.075);
        let s = h * (0.07 + 0.03 * seed(i + 2.0));
        tri(c, x - s * 0.42, h * 0.86, x + s * 0.42, h * 0.86, x, h * 0.86 - s * 2.0, night(p, p.cool, 0.16));
      }
      for (let i = 0; i < 20; i++) {
        let u = seed(i * 4.1);
        let y = h * (0.875 + 0.11 * seed(i * 1.3 + 5.0));
        let l = w * (0.02 + 0.05 * seed(i * 2.7)) * (0.7 + 0.3 * sin(t * 1.5 + i * 2.0));
        rod(c, u * w - l, y, u * w + l, y, 2.0, fade(tint(i % 3.0 == 0.0, p.spark, tint(i % 3.0 == 1.0, p.cool, p.accent)), 0.75));
      }
    } }
    ]
  });
  A.demo('aurora');
})();
