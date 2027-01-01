/* Red UI Kit: A paper-cut island in stacked layers, with a flag on the summit and a boat going round. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function coast(a, k, t) {
    let wide = 1.0 - k * 0.86;
    return wide * (1.0 + 0.16 * sin(a * 2.0 + k * 2.6) + 0.10 * sin(a * 3.0 - k * 3.4 + 1.0) + 0.05 * sin(a * 5.0 + k * 5.0 + t * 0.15));
  }
  function land(k, p) {
    if (k < 0.34) { return blend(blend(p.spark, p.on_accent, 0.55), p.spark, k * 2.9) }
    if (k < 0.9) { return blend(p.spark, p.accent, (k - 0.34) * 2.2) }
    return p.on_accent;
  }
  A.add('topography', {
    w: 440, h: 280, label: "A layered island with a flag on top", args: [0.7, 8],
    bg: (p) => p.cool,
    controls: [{"label": "Height", "arg": 0}, {"label": "Layers", "arg": 1, "min": 2, "max": 14, "step": 1}], drag: [null, 0], snap: [1],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [elevation, levels] = args;
      let n = whole(levels, 2, 14);
      let up = h * (0.06 + 0.44 * sat(elevation));
      let d = up / n;
      let x0 = w * 0.5;
      let y0 = h * 0.67;
      for (let j = 0; j < 3; j++) {
        let u = fract(t * 0.16 + j / 3.0);
        for (let i = 0; i < 32; i++) {
          let a = i * TAU / 32.0;
          let b = (i + 1.0) * TAU / 32.0;
          let k = 1.03 + u * 0.24;
          line(c, x0 + cos(a) * coast(a, 0.0, t) * k * w * 0.32, y0 + sin(a) * coast(a, 0.0, t) * k * h * 0.25, x0 + cos(b) * coast(b, 0.0, t) * k * w * 0.32, y0 + sin(b) * coast(b, 0.0, t) * k * h * 0.25, 3.0, fade(p.on_accent, 0.75 * (1.0 - u) * smooth(u * 5.0)));
        }
      }
    } },
    { n: 5, draw(c, t, w, h, p, args, q) {
      const [elevation, levels] = args;
      let n = whole(levels, 2, 14);
      let up = h * (0.06 + 0.44 * sat(elevation));
      let d = up / n;
      let x0 = w * 0.5;
      let y0 = h * 0.67;
      for (let j = 0; j < 3; j++) {
        let l = q * 3.0 + j;
        if (l < n) {
          let k = l / most(n - 1.0, 1.0);
          let y = y0 - l * d;
          let top = land(k, p);
          let side = blend(top, deep(p), 0.32);
          for (let i = 0; i < 20; i++) {
            let a = i * TAU / 20.0;
            let b = (i + 1.0) * TAU / 20.0;
            let xa = x0 + cos(a) * coast(a, k, t) * w * 0.32;
            let ya = y + sin(a) * coast(a, k, t) * h * 0.25;
            let xb = x0 + cos(b) * coast(b, k, t) * w * 0.32;
            let yb = y + sin(b) * coast(b, k, t) * h * 0.25;
            if (i < 10.0) { quad(c, xa, ya - 0.5, xb, yb - 0.5, xb, yb + d, xa, ya + d, side) }
            tri(c, x0, y, xa, ya, xb, yb, top);
          }
        }
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [elevation, levels] = args;
      let n = whole(levels, 2, 14);
      let up = h * (0.06 + 0.44 * sat(elevation));
      let d = up / n;
      let x0 = w * 0.5;
      let y0 = h * 0.67;
      let y = y0 - (n - 1.0) * d;
      rod(c, x0, y, x0, y - h * 0.15, 3.0, deep(p));
      let flap = sin(t * 4.0) * h * 0.012;
      quad(c, x0 + 1.0, y - h * 0.15, x0 + w * 0.07, y - h * 0.135 + flap, x0 + w * 0.07, y - h * 0.075 + flap, x0 + 1.0, y - h * 0.09, tint(n > 5.0, p.accent, p.cool));
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [elevation, levels] = args;
      let n = whole(levels, 2, 14);
      let up = h * (0.06 + 0.44 * sat(elevation));
      let d = up / n;
      let x0 = w * 0.5;
      let y0 = h * 0.67;
      let a = t * 0.22 + 0.9;
      let back = smooth(0.5 - sin(a) * 3.0);
      let x = x0 + cos(a) * w * 0.43;
      let y = y0 + sin(a) * h * 0.25 + h * 0.03 + sin(t * 2.4) * 1.2;
      let s = h * (0.055 - 0.012 * back);
      quad(c, x - s, y, x + s, y, x + s * 0.62, y + s * 0.5, x - s * 0.62, y + s * 0.5, p.accent);
      tri(c, x - s * 0.1, y - s * 0.15, x - s * 0.1, y - s * 1.7, x - s * 0.9, y - s * 0.15, p.on_accent);
      tri(c, x + s * 0.06, y - s * 0.15, x + s * 0.06, y - s * 1.4, x + s * 0.7, y - s * 0.15, p.spark);
    } }
    ]
  });
  A.demo('topography');
})();
