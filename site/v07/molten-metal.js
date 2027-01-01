/* Red UI Kit: A ladle pouring hot metal into an open mould, with finished bars cooling beside it. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function block(c, x, y, sx, sy, d, top, left, right) {
    quad(c, x - sx, y, x, y + sy, x, y + sy + d, x - sx, y + d, left);
    quad(c, x, y + sy, x + sx, y, x + sx, y + d, x, y + sy + d, right);
    quad(c, x, y - sy, x + sx, y, x, y + sy, x - sx, y, top);
  }
  A.add('molten_metal', {
    w: 440, h: 280, label: "Hot metal pouring into a mould", args: [0.75, 0.5],
    bg: (p) => p.cool,
    controls: [{"label": "Heat", "arg": 0}, {"label": "Flow", "arg": 1}], drag: [1, 0],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [heat, flow] = args;
      let hot = sat(heat);
      let run = sat(flow);
      let x0 = w * 0.5;
      let y0 = h * 0.63;
      let sx = w * 0.27;
      let sy = h * 0.17;
      let iron = night(p, p.accent, 0.12);
      let melt = blend(p.accent, p.spark, hot);
      let core = blend(p.spark, p.on_accent, hot);
      quad(c, x0 - sx * 1.25, y0 + h * 0.19, x0, y0 + h * 0.19 - sy * 1.2, x0 + sx * 1.25, y0 + h * 0.19, x0, y0 + h * 0.19 + sy * 1.2, blend(p.cool, deep(p), 0.22));
      for (let i = 0; i < 3; i++) {
        let bx = w * 0.14 + i * w * 0.045;
        let by = h * 0.86 - i * h * 0.085;
        let warm = blend(p.accent, p.spark, hot * (0.25 + 0.3 * i));
        block(c, bx, by, w * 0.085, h * 0.052, h * 0.065, warm, blend(warm, deep(p), 0.25), blend(warm, deep(p), 0.5));
      }
      block(c, w * 0.87, h * 0.87, w * 0.085, h * 0.052, h * 0.065, blend(p.accent, p.spark, hot * 0.4), blend(p.accent, deep(p), 0.25), blend(p.accent, deep(p), 0.5));
      block(c, x0, y0, sx, sy, h * 0.17, blend(iron, p.on_accent, 0.2), iron, blend(iron, p.accent, 0.22));
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [heat, flow] = args;
      let hot = sat(heat);
      let run = sat(flow);
      let x0 = w * 0.5;
      let y0 = h * 0.63;
      let sx = w * 0.27;
      let sy = h * 0.17;
      let iron = night(p, p.accent, 0.12);
      let melt = blend(p.accent, p.spark, hot);
      let core = blend(p.spark, p.on_accent, hot);
      let ix = sx * 0.84;
      let iy = sy * 0.84;
      quad(c, x0, y0 - iy, x0 + ix, y0, x0, y0 + iy, x0 - ix, y0, blend(melt, deep(p), 0.35));
      quad(c, x0, y0 - iy + h * 0.025, x0 + ix * 0.94, y0 + h * 0.012, x0, y0 + iy, x0 - ix * 0.94, y0 + h * 0.012, melt);
      for (let i = 0; i < 4; i++) {
        let u = fract(t * (0.25 + run * 0.5) + i / 4.0);
        let k = 0.12 + 0.72 * u;
        let ink = fade(core, (1.0 - u) * 0.95);
        let yy = y0 + h * 0.012;
        line(c, x0 - ix * k, yy, x0, yy - iy * k, 3.5 * (1.0 - u) + 1.0, ink);
        line(c, x0, yy - iy * k, x0 + ix * k, yy, 3.5 * (1.0 - u) + 1.0, ink);
        line(c, x0 + ix * k, yy, x0, yy + iy * k, 3.5 * (1.0 - u) + 1.0, ink);
        line(c, x0, yy + iy * k, x0 - ix * k, yy, 3.5 * (1.0 - u) + 1.0, ink);
      }
      for (let i = 0; i < 9; i++) {
        let a = i * 2.4 + t * 0.2;
        let k = 0.35 + 0.35 * seed(i + 1.0);
        disc(c, x0 + cos(a) * ix * k, y0 + h * 0.012 + sin(a) * iy * k, h * (0.006 + 0.008 * seed(i * 2.0)), blend(melt, p.accent, 0.55));
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [heat, flow] = args;
      let hot = sat(heat);
      let run = sat(flow);
      let x0 = w * 0.5;
      let y0 = h * 0.63;
      let sx = w * 0.27;
      let sy = h * 0.17;
      let iron = night(p, p.accent, 0.12);
      let melt = blend(p.accent, p.spark, hot);
      let core = blend(p.spark, p.on_accent, hot);
      let lx = w * 0.43;
      let ly = h * 0.17;
      let fat = h * (0.018 + 0.05 * run);
      for (let i = 0; i < 12; i++) {
        let u = i / 12.0;
        let z = (i + 1.0) / 12.0;
        let xa = mix(w * 0.473, x0, sqrt(u)) + sin(u * 8.0 - t * 9.0) * h * 0.005;
        let xb = mix(w * 0.473, x0, sqrt(z)) + sin(z * 8.0 - t * 9.0) * h * 0.005;
        let ya = mix(ly - h * 0.01, y0 + h * 0.01, u * u);
        let yb = mix(ly - h * 0.01, y0 + h * 0.01, z * z);
        rod(c, xa, ya, xb, yb, fat * (1.35 - z * 0.45), melt);
      }
      for (let i = 0; i < 12; i++) {
        let u = i / 12.0;
        let z = (i + 1.0) / 12.0;
        let ya = mix(ly - h * 0.01, y0 + h * 0.01, u * u);
        let yb = mix(ly - h * 0.01, y0 + h * 0.01, z * z);
        rod(c, mix(w * 0.471, x0, sqrt(u)), ya, mix(w * 0.471, x0, sqrt(z)), yb, fat * 0.42, core);
      }
      rod(c, lx - h * 0.13, ly - h * 0.02, w * -0.04, h * 0.03, h * 0.028, blend(iron, p.cool, 0.3));
      arc(c, lx, ly - h * 0.035, h * 0.07, 0.15, 3.05, h * 0.14, iron);
      rod(c, lx - h * 0.135, ly - h * 0.04, lx + h * 0.15, ly - h * 0.025, h * 0.03, blend(iron, p.on_accent, 0.22));
      rod(c, lx - h * 0.095, ly - h * 0.041, lx + h * 0.11, ly - h * 0.029, h * 0.016, core);
      for (let i = 0; i < 16; i++) {
        let u = fract(t * (0.7 + 0.5 * seed(i)) + seed(i * 3.0));
        let v = (seed(i * 5.0) - 0.5) * 2.0;
        let y = y0 - h * (0.55 * u - 0.62 * u * u) * (0.5 + 0.9 * seed(i * 7.0));
        disc(c, x0 + v * w * 0.17 * u, y, h * 0.011 * (1.0 - u) * (0.4 + run), blend(core, p.accent, u));
      }
    } }
    ]
  });
  A.demo('molten_metal');
})();
