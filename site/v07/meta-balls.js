/* Red UI Kit: Goo that rises and falls between two pools, stretching into strings before it snaps. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function ball(i, n, t, w, h) {
    let x = w * ((i + 0.5) / n + 0.035 * sin(t * 0.6 + i * 1.7));
    let y = h * (0.5 - 0.47 * cos(t * (0.34 + 0.22 * seed(i + 1.0)) + i * 2.1));
    let r = h * (0.075 + 0.05 * seed(i * 2.0 + 3.0)) * least(1.0, 6.0 / n + 0.15);
    return [x, y, r];
  }
  function string(c, xa, ya, ra, xb, yb, rb, far, ink) {
    let d = sqrt((xb - xa) * (xb - xa) + (yb - ya) * (yb - ya));
    if (d < far) {
      let thin = sat((d - ra * 0.5) / (far - ra * 0.5));
      for (let j = 0; j < 9; j++) {
        let u = (j + 1.0) / 10.0;
        let waist = 1.0 - thin * 4.0 * u * (1.0 - u);
        disc(c, mix(xa, xb, u), mix(ya, yb, u), mix(ra, rb, u) * most(waist, 0.0) * 0.96, ink);
      }
    }
  }
  A.add('meta_balls', {
    w: 440, h: 280, label: "Red goo moving between two pools", args: [6, 0.6],
    bg: (p) => p.spark,
    controls: [{"label": "Blobs", "arg": 0, "min": 2, "max": 8, "step": 1}, {"label": "Stickiness", "arg": 1}], drag: [null, 1], snap: [0],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [count, merge] = args;
      let n = whole(count, 2, 8);
      let sticky = sat(merge);
      for (let i = 0; i < 13; i++) {
        let x = w * (i / 12.0);
        disc(c, x, h * (-0.14 + 0.03 * sin(t * 1.1 + i * 1.1)), h * 0.24, p.accent);
        disc(c, x, h * (1.14 + 0.03 * sin(t * 0.9 + i * 1.6)), h * 0.24, p.accent);
      }
      for (let i = 0; i < n; i++) {
        let [x, y, r] = ball(i, n, t, w, h);
        disc(c, x, y, r, p.accent);
        let far = h * (0.16 + 0.26 * sticky);
        string(c, x, y, r, x, h * 0.02, r * 1.25, far, p.accent);
        string(c, x, y, r, x, h * 0.98, r * 1.25, far, p.accent);
        if (i + 1.0 < n) {
          let [x2, y2, r2] = ball(i + 1.0, n, t, w, h);
          string(c, x, y, r, x2, y2, r2, (r + r2) * (1.1 + 0.9 * sticky), p.accent);
        }
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [count, merge] = args;
      let n = whole(count, 2, 8);
      let sticky = sat(merge);
      for (let i = 0; i < n; i++) {
        let [x, y, r] = ball(i, n, t, w, h);
        arc(c, x, y, r * 0.66, 3.5, 4.6, r * 0.17, fade(p.on_accent, 0.9));
        disc(c, x + r * 0.34, y + r * 0.36, r * 0.13, blend(p.accent, deep(p), 0.35));
      }
      for (let i = 0; i < 9; i++) {
        let u = fract(t * 0.07 * (0.6 + seed(i)) + seed(i * 3.0));
        disc(c, w * seed(i * 5.0 + 1.0), h * (0.85 - 0.7 * u), h * (0.008 + 0.012 * seed(i * 2.0)), fade(p.on_accent, 0.85 * smooth(u * 6.0) * smooth((1.0 - u) * 6.0)));
      }
    } }
    ]
  });
  A.demo('meta_balls');
})();
