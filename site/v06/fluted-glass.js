/* Red UI Kit: A pane of reeded glass slid across a bright landscape. Every rib bends the view behind it. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function bend(x, left, rib) {
    if (x < left) { return x }
    let local = fract((x - left) / most(rib, 0.5)) - 0.5;
    return x - local * rib * 2.5;
  }
  A.add('fluted_glass', {
    w: 440, h: 270, label: "A landscape seen through ribbed glass", args: [12, 0.62],
    bg: (p) => p.cool,
    controls: [{"label": "Ribs", "arg": 0, "min": 3, "max": 40, "step": 1}, {"label": "Cover", "arg": 1}], snap: [0],
    layers: [
    { n: 3, draw(c, t, w, h, p, args, q) {
      const [ribs, cover] = args;
      let n = whole(ribs, 1, 40);
      let cov = sat(cover);
      let left = w * (1.0 - cov);
      let rib = w * cov / n;
      let m = 56.0;
      let fat = w / (m * 3.0) + 2.4, sun = h * 0.25, dr = h * 0.19, dy = h * (0.57 + 0.03 * sin(t * 1.3));
      /* one layer at a time: a strip must not cover its neighbour's nearer layers */
      for (let layer = 0; layer < 4; layer++) for (let i = 0; i < m; i++) {
        let x = w * (q * m + i + 0.5) / (m * 3.0), u = bend(x, left, rib) / w, sx = (u - 0.68) * w, dx = (u - 0.3 - 0.13 * sin(t * 0.5)) * w;
        if (layer === 0) {
          if (mag(sx) < sun) line(c, x, h * 0.36 - sqrt(sun * sun - sx * sx), x, h * 0.36 + sqrt(sun * sun - sx * sx), fat, p.spark);
        } else if (layer === 1) {
          line(c, x, h * (0.68 + 0.09 * sin(u * 8.0 + 0.8)), x, h, fat, blend(p.accent, p.on_accent, 0.42));
        } else if (layer === 2) {
          if (mag(dx) < dr) { let low = sqrt(dr * dr - dx * dx); line(c, x, dy - pick(mag(dx) < dr * 0.866, most(low, dr * 2.0 - mag(dx) * 1.732), low), x, dy + low, fat, p.accent); }
        } else {
          if (mag(dx + dr * 0.4) < dr * 0.17) line(c, x, dy - dr * 0.34, x, dy - dr * 0.02, fat, p.on_accent);
          line(c, x, h * (0.83 + 0.08 * sin(u * 6.0 + 3.4)), x, h, fat, blend(p.accent, deep(p), 0.3));
        }
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [ribs, cover] = args;
      let n = whole(ribs, 1, 40);
      let cov = sat(cover);
      let left = w * (1.0 - cov);
      let rib = w * cov / n;
      for (let i = 0; i < n; i++) {
        let x = left + i * rib;
        if (cov > 0.01) {
          grad(c, x, 0.0, x, h, x + rib, h, x + rib, 0.0, fade(p.on_accent, 0.42), fade(deep(p), 0.2));
          line(c, x + 1.0, 0.0, x + 1.0, h, 1.5, fade(p.on_accent, 0.75));
        }
      }
      if (cov > 0.01 && cov < 0.99) { rod(c, left, 0.0, left, h, 7.0, p.on_accent) }
    } }
    ]
  });
  A.demo('fluted_glass');
})();
