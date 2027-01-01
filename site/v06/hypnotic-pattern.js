/* Red UI Kit: Six moving patterns that pull the eye in. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function hue(k, p) {
    let m = k % 4.0;
    if (m == 0.0) { return p.accent }
    if (m == 1.0) { return p.on_accent }
    if (m == 2.0) { return p.spark }
    return p.cool;
  }
  function swell(a, b, t) {
    return a * (1.0 + 0.42 * (0.6 + 0.4 * sin(t * 0.8)) * (1.0 - a * a * 0.8) * (1.0 - b * b * 0.8));
  }
  A.add('hypnotic_pattern', {
    w: 360, h: 300, label: "A moving pattern", args: [0, 6],
    bg: (p) => p.accent,
    controls: [{"label": "Pattern", "arg": 0, "options": ["Drops", "Rings", "Spiral", "Checks", "Waves", "Rays"]}, {"label": "Density", "arg": 1, "min": 1, "max": 12, "step": 1}], snap: [0, 1],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [style, tiles] = args;
      let s = wrap(style, 6);
      let n = whole(tiles, 1, 12);
      let x0 = w * 0.5;
      let y0 = h * 0.5;
      let far = h * 0.86;
      if (s == 0.0) {
        let m = 6.0 + n;
        let run = t * 0.55;
        for (let i = 0; i < m; i++) {
          let k = (m - i - 1.0 + fract(run)) / m;
          let r = far * 1.25 * k * k + 1.0;
          let id = i + floor(run) + 400.0;
          for (let j = 0; j < 13; j++) {
            let u = j / 13.0;
            disc(c, x0, y0 + h * 0.09 - u * r * 1.9, r * sqrt(1.0 - u) * (1.0 - u * 0.2), hue(id, p));
          }
        }
      }
      if (s == 1.0) {
        let m = 8.0 + n * 2.0;
        for (let i = 0; i < m; i++) {
          let k = 1.0 - i / m;
          let a = t * 0.9 + k * 3.4;
          disc(c, x0 + cos(a) * far * 0.2 * (1.0 - k), y0 + sin(a) * far * 0.2 * (1.0 - k), far * 0.98 * k, hue(i + 1.0, p));
        }
      }
      if (s == 4.0) {
        let m = 5.0 + n;
        for (let j = 0; j < m; j++) {
          let y = h * (j + 0.5) / m;
          for (let i = 0; i < 15; i++) {
            let xa = w * i / 15.0;
            let xb = w * (i + 1.0) / 15.0;
            let fat = h / m * (0.52 + 0.36 * sin(i * 0.55 + j * 0.8 - t * 1.8));
            let ya = y + sin(i * 0.62 + t * 1.3 + j * 0.35) * h * 0.045;
            let yb = y + sin((i + 1.0) * 0.62 + t * 1.3 + j * 0.35) * h * 0.045;
            rod(c, xa, ya, xb, yb, fat, hue(j % 3.0 + 1.0, p));
          }
        }
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [style, tiles] = args;
      let s = wrap(style, 6);
      let n = whole(tiles, 1, 12);
      let x0 = w * 0.5;
      let y0 = h * 0.5;
      let far = h * 0.86;
      if (s == 2.0) {
        for (let a = 0; a < 4; a++) {
          for (let j = 0; j < 15; j++) {
            let u = j / 15.0;
            let z = (j + 1.0) / 15.0;
            let turn = 0.5 + n * 0.3;
            let ta = a * 1.5707963 + u * turn * 3.0 - t * 0.8;
            let tb = a * 1.5707963 + z * turn * 3.0 - t * 0.8;
            let ra = far * u * 1.1;
            let rb = far * z * 1.1;
            quad(c, x0 + cos(ta) * ra, y0 + sin(ta) * ra, x0 + cos(tb) * rb, y0 + sin(tb) * rb, x0 + cos(tb + 0.8) * rb, y0 + sin(tb + 0.8) * rb, x0 + cos(ta + 0.8) * ra, y0 + sin(ta + 0.8) * ra, hue(a % 3.0 + 1.0, p));
          }
        }
      }
      if (s == 3.0) {
        for (let j = 0; j < 9; j++) {
          for (let i = 0; i < 7; i++) {
            let kx = 1.5 - n * 0.06;
            let drift = fract(t * 0.16) * 2.0;
            let ua = ((i * 2.0 + j % 2.0 - 1.0 + drift) / 11.0 * 2.0 - 1.0) * kx;
            let ub = ua + 2.0 / 11.0 * kx;
            let va = (j / 9.0 * 2.0 - 1.0) * 1.02;
            let vb = ((j + 1.0) / 9.0 * 2.0 - 1.0) * 1.02;
            quad(c, x0 + swell(ua, va, t) * w * 0.5, y0 + swell(va, ua, t) * h * 0.5, x0 + swell(ub, va, t) * w * 0.5, y0 + swell(va, ub, t) * h * 0.5, x0 + swell(ub, vb, t) * w * 0.5, y0 + swell(vb, ub, t) * h * 0.5, x0 + swell(ua, vb, t) * w * 0.5, y0 + swell(vb, ua, t) * h * 0.5, hue(j % 3.0 + 1.0, p));
          }
        }
      }
      if (s == 5.0) {
        let m = 4.0 + floor(n * 0.9);
        for (let i = 0; i < m; i++) {
          for (let j = 0; j < 4; j++) {
            let u = j / 4.0;
            let z = (j + 1.0) / 4.0;
            let bend = 0.55 * sin(t * 0.7);
            let a = i * TAU / m + t * 0.25;
            let wide = TAU / m * 0.5;
            quad(c, x0 + cos(a + u * bend * 2.0) * far * u * 1.1, y0 + sin(a + u * bend * 2.0) * far * u * 1.1, x0 + cos(a + z * bend * 2.0) * far * z * 1.1, y0 + sin(a + z * bend * 2.0) * far * z * 1.1, x0 + cos(a + wide + z * bend * 2.0) * far * z * 1.1, y0 + sin(a + wide + z * bend * 2.0) * far * z * 1.1, x0 + cos(a + wide + u * bend * 2.0) * far * u * 1.1, y0 + sin(a + wide + u * bend * 2.0) * far * u * 1.1, hue(i % 3.0 + 1.0, p));
          }
        }
        disc(c, x0, y0, far * 0.13, p.accent);
        disc(c, x0, y0, far * 0.07, p.on_accent);
      }
    } }
    ]
  });
  A.demo('hypnotic_pattern');
})();
