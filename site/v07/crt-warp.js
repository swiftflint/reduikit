/* Red UI Kit: A little television whose curved tube bulges outwards, showing colour bars and a bouncing drop. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function bend(a, b, bulge) {
    return a * (1.0 + bulge * 0.19 * (1.0 - b * b));
  }
  function bar(i, p) {
    if (i == 0.0) { return p.on_accent }
    if (i == 1.0) { return p.spark }
    if (i == 2.0) { return p.cool }
    if (i == 3.0) { return blend(p.cool, p.spark, 0.5) }
    if (i == 4.0) { return blend(p.accent, p.on_accent, 0.45) }
    if (i == 5.0) { return p.accent }
    return night(p, p.accent, 0.35);
  }
  A.add('crt_warp', {
    w: 440, h: 280, label: "A small television showing colour bars", args: [0.4, 0.7],
    bg: (p) => p.spark,
    controls: [{"label": "Curve", "arg": 0}, {"label": "Scanlines", "arg": 1}], drag: [0, 1],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [curvature, scanlines] = args;
      let bulge = sat(curvature);
      let scan = sat(scanlines);
      let x0 = w * 0.44;
      let y0 = h * 0.53;
      let sx = w * 0.235;
      let sy = h * 0.275;
      let shell = p.accent;
      let cx = w * 0.5;
      slab(c, 0.0, h * 0.86, w, h * 0.14, blend(p.spark, p.accent, 0.22));
      rod(c, cx - w * 0.17, h * 0.86, cx - w * 0.2, h * 0.935, h * 0.035, night(p, shell, 0.3));
      rod(c, cx + w * 0.17, h * 0.86, cx + w * 0.2, h * 0.935, h * 0.035, night(p, shell, 0.3));
      rod(c, cx - w * 0.02, h * 0.16, cx - w * 0.13, h * 0.035, h * 0.014, night(p, shell, 0.3));
      rod(c, cx + w * 0.02, h * 0.16, cx + w * 0.1, h * 0.055, h * 0.014, night(p, shell, 0.3));
      disc(c, cx - w * 0.13, h * 0.035, h * 0.02, p.on_accent);
      disc(c, cx + w * 0.1, h * 0.055, h * 0.02, p.on_accent);
      slab(c, w * 0.13, h * 0.24, w * 0.74, h * 0.56, shell);
      slab(c, w * 0.18, h * 0.155, w * 0.64, h * 0.73, shell);
      disc(c, w * 0.18, h * 0.235, h * 0.08, shell);
      disc(c, w * 0.82, h * 0.235, h * 0.08, shell);
      disc(c, w * 0.82, h * 0.805, h * 0.08, shell);
      rod(c, w * 0.14, h * 0.875, w * 0.3, h * 0.875, h * 0.02, shell);
      slab(c, w * 0.13, h * 0.78, w * 0.06, h * 0.1, shell);
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [curvature, scanlines] = args;
      let bulge = sat(curvature);
      let scan = sat(scanlines);
      let x0 = w * 0.44;
      let y0 = h * 0.53;
      let sx = w * 0.235;
      let sy = h * 0.275;
      let shell = p.accent;
      for (let i = 0; i < 12; i++) {
        let ua = (i / 6.0 - 1.0) * 1.09;
        let ub = ((i + 1.0) / 6.0 - 1.0) * 1.09;
        let va = 1.1 * (1.0 + bulge * 0.19 * (1.0 - ua * ua / 1.19));
        let vb = 1.1 * (1.0 + bulge * 0.19 * (1.0 - ub * ub / 1.19));
        quad(c, x0 + ua * sx, y0 - va * sy, x0 + ub * sx, y0 - vb * sy, x0 + ub * sx, y0 + vb * sy, x0 + ua * sx, y0 + va * sy, night(p, shell, 0.25));
        let wa = ua / 1.09 * 1.1;
        let wb = ub / 1.09 * 1.1;
        quad(c, x0 - 1.09 * (1.0 + bulge * 0.19 * (1.0 - wa * wa / 1.21)) * sx, y0 + wa * sy, x0 + 1.09 * (1.0 + bulge * 0.19 * (1.0 - wa * wa / 1.21)) * sx, y0 + wa * sy, x0 + 1.09 * (1.0 + bulge * 0.19 * (1.0 - wb * wb / 1.21)) * sx, y0 + wb * sy, x0 - 1.09 * (1.0 + bulge * 0.19 * (1.0 - wb * wb / 1.21)) * sx, y0 + wb * sy, night(p, shell, 0.25));
      }
      disc(c, w * 0.79, h * 0.3, h * 0.058, night(p, shell, 0.3));
      disc(c, w * 0.79, h * 0.47, h * 0.058, night(p, shell, 0.3));
      rod(c, w * 0.79, h * 0.3, w * 0.79 + cos(scan * 4.0 - 3.6) * h * 0.04, h * 0.3 + sin(scan * 4.0 - 3.6) * h * 0.04, h * 0.014, p.spark);
      rod(c, w * 0.79, h * 0.47, w * 0.79 + cos(bulge * 4.0 - 3.6) * h * 0.04, h * 0.47 + sin(bulge * 4.0 - 3.6) * h * 0.04, h * 0.014, p.spark);
      for (let i = 0; i < 5; i++) {
        rod(c, w * 0.765, h * (0.61 + i * 0.045), w * 0.815, h * (0.61 + i * 0.045), h * 0.014, night(p, shell, 0.45));
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [curvature, scanlines] = args;
      let bulge = sat(curvature);
      let scan = sat(scanlines);
      let x0 = w * 0.44;
      let y0 = h * 0.53;
      let sx = w * 0.235;
      let sy = h * 0.275;
      let shell = p.accent;
      let roll = fract(t * 0.22);
      for (let j = 0; j < 9; j++) {
        let va = j / 9.0 * 2.0 - 1.0;
        let vb = (j + 1.0) / 9.0 * 2.0 - 1.0;
        let low = j > 6.0;
        let tear = smooth(1.0 - mag(j / 9.0 - roll) * 7.0) * 0.07;
        for (let i = 0; i < 7; i++) {
          let ua = least(i / 7.0 * 2.0 - 1.0 + tear * (1.0 - mag(i / 3.5 - 1.0)), 1.0);
          let ub = least((i + 1.0) / 7.0 * 2.0 - 1.0 + tear * (1.0 - mag((i + 1.0) / 3.5 - 1.0)), 1.0);
          let ink = tint(low, bar((6.0 - i + floor(t * 1.2)) % 7.0, p), bar(i, p));
          quad(c, x0 + bend(ua, va, bulge) * sx, y0 + bend(va, ua, bulge) * sy, x0 + bend(ub, va, bulge) * sx, y0 + bend(va, ub, bulge) * sy, x0 + bend(ub, vb, bulge) * sx, y0 + bend(vb, ub, bulge) * sy, x0 + bend(ua, vb, bulge) * sx, y0 + bend(vb, ua, bulge) * sy, ink);
        }
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [curvature, scanlines] = args;
      let bulge = sat(curvature);
      let scan = sat(scanlines);
      let x0 = w * 0.44;
      let y0 = h * 0.53;
      let sx = w * 0.235;
      let sy = h * 0.275;
      let shell = p.accent;
      let u = mag(fract(t * 0.13) * 2.0 - 1.0) * 1.4 - 0.7;
      let hop = mag(sin(t * 2.3));
      let v = 0.55 - hop * 0.75;
      drop(c, x0 + bend(u, v, bulge) * sx, y0 + bend(v, u, bulge) * sy, h * 0.055, night(p, p.accent, 0.1));
      disc(c, x0 + bend(u, v, bulge) * sx - h * 0.018, y0 + bend(v, u, bulge) * sy - h * 0.008, h * 0.012, p.on_accent);
      for (let j = 0; j < 26; j++) {
        let v1 = (j + 0.5) / 26.0 * 2.0 - 1.0;
        for (let i = 0; i < 6; i++) {
          let ua = i / 6.0 * 2.0 - 1.0;
          let ub = (i + 1.0) / 6.0 * 2.0 - 1.0;
          line(c, x0 + bend(ua, v1, bulge) * sx, y0 + bend(v1, ua, bulge) * sy, x0 + bend(ub, v1, bulge) * sx, y0 + bend(v1, ub, bulge) * sy, h * 0.0085, fade(night(p, p.accent, 0.1), scan * 0.42));
        }
      }
      curve(c, x0 - sx * 0.86, y0 - sy * 0.3, x0 - sx * 0.9, y0 - sy * 0.86, x0 - sx * 0.42, y0 - sy * 0.9, h * 0.022, fade(p.on_accent, 0.75));
    } }
    ]
  });
  A.demo('crt_warp');
})();
