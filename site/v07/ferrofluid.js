/* Red UI Kit: A ball of magnetic fluid that bristles towards a circling magnet. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function near(a, b) {
    let k = 0.5 + 0.5 * cos(a - b);
    return k * k * k;
  }
  A.add('ferrofluid', {
    w: 440, h: 280, label: "Magnetic fluid reaching for a magnet", args: [0.8, 18],
    bg: (p) => p.spark,
    controls: [{"label": "Pull", "arg": 0}, {"label": "Spikes", "arg": 1, "min": 6, "max": 32, "step": 1}], drag: [null, 0],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [intensity, spikes] = args;
      let pull = sat(intensity);
      let n = whole(spikes, 6, 32);
      let x0 = w * 0.5;
      let y0 = h * 0.52;
      let r = h * 0.2;
      let ma = t * 0.55;
      let mx = x0 + cos(ma) * w * 0.38;
      let my = y0 + sin(ma) * h * 0.34;
      let dir = atan(my - y0, mx - x0);
      let ink = night(p, p.accent, 0.14);
      oval(c, x0, h * 0.91, r * 1.5, h * 0.035, blend(p.spark, deep(p), 0.22));
      for (let i = 0; i < n; i++) {
        let a = i * TAU / n;
        let k = near(a, dir);
        let hum = 0.85 + 0.15 * sin(t * 3.0 + i * 2.4);
        let len = r * (0.14 + pull * (0.28 + 1.05 * k) * hum);
        let half = 2.9 / n;
        let bend = sin(dir - a) * 0.22 * pull;
        let tx = x0 + cos(a + bend) * (r + len);
        let ty = y0 + sin(a + bend) * (r + len);
        tri(c, x0 + cos(a - half) * r * 0.96, y0 + sin(a - half) * r * 0.96, tx, ty, x0 + cos(a) * r * 0.9, y0 + sin(a) * r * 0.9, blend(ink, p.accent, 0.22 + 0.5 * k));
        tri(c, x0 + cos(a) * r * 0.9, y0 + sin(a) * r * 0.9, tx, ty, x0 + cos(a + half) * r * 0.96, y0 + sin(a + half) * r * 0.96, ink);
      }
      disc(c, x0, y0, r, ink);
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [intensity, spikes] = args;
      let pull = sat(intensity);
      let n = whole(spikes, 6, 32);
      let x0 = w * 0.5;
      let y0 = h * 0.52;
      let r = h * 0.2;
      let ma = t * 0.55;
      let mx = x0 + cos(ma) * w * 0.38;
      let my = y0 + sin(ma) * h * 0.34;
      let dir = atan(my - y0, mx - x0);
      let ink = night(p, p.accent, 0.14);
      for (let i = 0; i < n; i++) {
        let a = (i + 0.5) * TAU / n;
        let k = near(a, dir);
        let rr = r * 0.56;
        let len = r * (0.1 + pull * (0.12 + 0.55 * k));
        let half = 2.5 / n;
        let tx = x0 + cos(a) * (rr + len) + cos(dir) * r * 0.12 * pull;
        let ty = y0 + sin(a) * (rr + len) + sin(dir) * r * 0.12 * pull;
        tri(c, x0 + cos(a - half) * rr, y0 + sin(a - half) * rr, tx, ty, x0 + cos(a) * rr * 0.8, y0 + sin(a) * rr * 0.8, blend(ink, p.accent, 0.5 + 0.5 * k));
        tri(c, x0 + cos(a) * rr * 0.8, y0 + sin(a) * rr * 0.8, tx, ty, x0 + cos(a + half) * rr, y0 + sin(a + half) * rr, blend(ink, p.accent, 0.1));
      }
      disc(c, x0, y0, r * 0.5, blend(ink, p.accent, 0.3));
      disc(c, x0 - r * 0.16, y0 - r * 0.18, r * 0.17, fade(p.on_accent, 0.9));
      disc(c, x0 + r * 0.12, y0 - r * 0.28, r * 0.06, fade(p.on_accent, 0.9));
      for (let i = 0; i < 7; i++) {
        let u = fract(t * 0.5 + i / 7.0);
        let sway = sin(t * 1.3 + i * 2.1) * h * 0.03;
        let reach = r * 1.9 * pull;
        disc(c, mix(x0 + cos(dir) * reach, mx, u) - sin(dir) * sway, mix(y0 + sin(dir) * reach, my, u) + cos(dir) * sway, (1.0 - u) * h * 0.014 * pull + 0.1, ink);
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [intensity, spikes] = args;
      let pull = sat(intensity);
      let n = whole(spikes, 6, 32);
      let x0 = w * 0.5;
      let y0 = h * 0.52;
      let r = h * 0.2;
      let ma = t * 0.55;
      let mx = x0 + cos(ma) * w * 0.38;
      let my = y0 + sin(ma) * h * 0.34;
      let dir = atan(my - y0, mx - x0);
      let ink = night(p, p.accent, 0.14);
      let s = h * 0.075;
      let cx = mx + cos(dir) * s * 0.9;
      let cy = my + sin(dir) * s * 0.9;
      arc(c, cx, cy, s, dir - 1.5707963, dir + 1.5707963, s * 0.72, p.accent);
      for (let i = 0; i < 2; i++) {
        let side = i * 2.0 - 1.0;
        let bx = cx - sin(dir) * s * side;
        let by = cy + cos(dir) * s * side;
        line(c, bx + cos(dir) * 0.5, by + sin(dir) * 0.5, bx - cos(dir) * s * 0.55, by - sin(dir) * s * 0.55, s * 0.72, p.accent);
        line(c, bx - cos(dir) * s * 0.5, by - sin(dir) * s * 0.5, bx - cos(dir) * s * 1.15, by - sin(dir) * s * 1.15, s * 0.72, p.on_accent);
      }
    } }
    ]
  });
  A.demo('ferrofluid');
})();
