/* Red UI Kit: A pool of liquid chrome that keeps changing shape, drawn as bold bands of reflection. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function rim(a, k, t, wob) {
    let shape = 1.0 + wob * (0.17 * sin(a * 3.0 + t * 0.9 + k * 0.55) + 0.10 * sin(a * 5.0 - t * 1.25 + k * 1.1) + 0.13 * sin(a * 2.0 + t * 0.5));
    return shape * (1.0 - k * 0.118);
  }
  function tone(k, p, ground) {
    if (k == 0.0) { return ground }
    if (k == 1.0) { return p.on_accent }
    if (k == 2.0) { return blend(p.cool, p.on_accent, 0.45) }
    if (k == 3.0) { return blend(ground, p.cool, 0.35) }
    if (k == 4.0) { return ground }
    if (k == 5.0) { return blend(p.cool, p.on_accent, 0.2) }
    if (k == 6.0) { return p.on_accent }
    return blend(p.spark, p.on_accent, 0.5);
  }
  A.add('liquid_chrome', {
    w: 440, h: 280, label: "A pool of liquid chrome", args: [0.5, 0.6],
    bg: (p) => p.accent,
    controls: [{"label": "Speed", "arg": 0, "max": 2}, {"label": "Wobble", "arg": 1}], drag: [1, 0],
    layers: [
    { n: 2, draw(c, t, w, h, p, args, q) {
      const [speed, amplitude] = args;
      let wob = 0.25 + sat(amplitude) * 0.95;
      let x0 = w * 0.5;
      let y0 = h * 0.5;
      let ground = night(p, p.cool, 0.16);
      let rate = reach(speed, 0.0, 4.0);
      let s = t * (0.25 + rate);
      for (let j = 0; j < 4; j++) {
        let k = q * 4.0 + j;
        let ox = x0 + sin(s * 0.6 + k * 0.4) * k * h * 0.008;
        let oy = y0 - k * h * 0.012;
        for (let i = 0; i < 32; i++) {
          let a = i * TAU / 32.0;
          let b = (i + 1.0) * TAU / 32.0;
          let ra = rim(a, k, s, wob);
          let rb = rim(b, k, s, wob);
          tri(c, ox, oy, ox + cos(a) * ra * w * 0.30, oy + sin(a) * ra * h * 0.36, ox + cos(b) * rb * w * 0.30, oy + sin(b) * rb * h * 0.36, tone(k, p, ground));
        }
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [speed, amplitude] = args;
      let wob = 0.25 + sat(amplitude) * 0.95;
      let x0 = w * 0.5;
      let y0 = h * 0.5;
      let ground = night(p, p.cool, 0.16);
      let rate = reach(speed, 0.0, 4.0);
      let s = t * (0.25 + rate);
      for (let i = 0; i < 6; i++) {
        let a = i * 2.2 + s * 0.35;
        let u = 0.5 + 0.5 * sin(s * 0.7 + i * 1.9);
        let r = h * (0.028 + 0.045 * seed(i + 4.0));
        let x = x0 + cos(a) * w * (0.38 + 0.05 * u);
        let y = y0 + sin(a) * h * (0.36 + 0.06 * u);
        disc(c, x, y, r, ground);
        disc(c, x, y - r * 0.05, r * 0.86, p.on_accent);
        disc(c, x, y + r * 0.05, r * 0.7, blend(p.cool, p.on_accent, 0.35));
        disc(c, x, y + r * 0.16, r * 0.5, ground);
        disc(c, x - r * 0.3, y - r * 0.38, r * 0.17, p.on_accent);
      }
      for (let i = 0; i < 3; i++) {
        let a = 3.7 + i * 0.16 + 0.06 * sin(s + i);
        rod(c, x0 + cos(a) * w * 0.235, y0 + sin(a) * h * 0.285, x0 + cos(a + 0.07) * w * 0.235, y0 + sin(a + 0.07) * h * 0.285, h * 0.02, p.on_accent);
      }
    } }
    ]
  });
  A.demo('liquid_chrome');
})();
