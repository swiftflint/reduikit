/* Red UI Kit: A card on a red field with studs round its edge. Bolts jump from stud to stud. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function rim(u, w, h, m, r) {
    let a = w - 2.0 * m - 2.0 * r;
    let b = h - 2.0 * m - 2.0 * r;
    let q = r * 1.5707963;
    let s = fract(u) * (2.0 * a + 2.0 * b + 4.0 * q);
    if (s < a) { return [m + r + s, m] }
    s = s - a;
    if (s < q) { return [w - m - r + sin(s / r) * r, m + r - cos(s / r) * r] }
    s = s - q;
    if (s < b) { return [w - m, m + r + s] }
    s = s - b;
    if (s < q) { return [w - m - r + cos(s / r) * r, h - m - r + sin(s / r) * r] }
    s = s - q;
    if (s < a) { return [w - m - r - s, h - m] }
    s = s - a;
    if (s < q) { return [m + r - sin(s / r) * r, h - m - r + cos(s / r) * r] }
    s = s - q;
    if (s < b) { return [m, h - m - r - s] }
    s = s - b;
    return [m + r - cos(s / r) * r, m + r - sin(s / r) * r];
  }
  function kink(u, k, w, h, m, reach_by) {
    let [x, y] = rim(u, w, h, m, h * 0.09);
    return [x + (seed(k) - 0.5) * reach_by, y + (seed(k + 31.0) - 0.5) * reach_by];
  }
  A.add('electric_border', {
    w: 400, h: 240, label: "A card with lightning round its edge", args: [0.7],
    bg: (p) => p.accent,
    controls: [{"label": "Wildness", "arg": 0, "max": 2}],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [chaos] = args;
      let wild = reach(chaos, 0.0, 2.0);
      let inset = w * 0.055;
      for (let i = 0; i < 64; i++) {
        let [xa, ya] = rim(i / 64.0, w, h, inset, h * 0.09);
        let [xb, yb] = rim((i + 1.0) / 64.0, w, h, inset, h * 0.09);
        rod(c, xa, ya, xb, yb, h * 0.022, blend(p.accent, deep(p), 0.45));
      }
      for (let j = 0; j < 4; j++) {
        let clock = t * (1.1 + seed(j + 1.0) * 0.5) + j * 0.37;
        let beat = floor(clock) % 600.0;
        let age = fract(clock);
        let from = floor(seed(beat * 1.7 + j * 9.0) * 12.0) / 12.0;
        let span = (1.0 + floor(seed(beat * 2.3 + j * 5.0) * 2.0)) / 12.0;
        let live = smooth(age * 14.0) * (1.0 - smooth((age - 0.45) * 3.0));
        let frame = floor(t * 16.0) % 900.0 + j * 40.0;
        let high = h * (0.03 + 0.085 * wild);
        if (live > 0.02) {
          for (let i = 0; i < 12; i++) {
            let ua = i / 12.0;
            let ub = (i + 1.0) / 12.0;
            let [xa, ya] = kink(from + span * ua, frame + i * 3.0, w, h, inset, high * sin(ua * 3.1415927));
            let [xb, yb] = kink(from + span * ub, frame + i * 3.0 + 3.0, w, h, inset, high * sin(ub * 3.1415927));
            rod(c, xa, ya, xb, yb, h * 0.026 * live + 1.0, p.spark);
            rod(c, xa, ya, xb, yb, h * 0.010 * live + 0.5, p.on_accent);
          }
          let [sx, sy] = rim(from + span, w, h, inset, h * 0.09);
          disc(c, sx, sy, h * 0.055 * live, p.spark);
        }
      }
      for (let i = 0; i < 12; i++) {
        let [x, y] = rim(i / 12.0, w, h, inset, h * 0.09);
        disc(c, x, y, h * 0.026, p.on_accent);
        disc(c, x, y, h * 0.011, p.accent);
      }
    } }
    ]
  });
  A.D.electric_border = {
    html: () => A.html('electric_border').replace('<canvas', '<div class="v7-card"><b>Charging point</b><span>Live, keep clear</span></div><canvas'),
    mount(el) { const o = A.run(el.querySelector('canvas'), 'electric_border'); A.bind(el, o); return o.stop; }
  };
})();
