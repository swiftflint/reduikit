/* Red UI Kit: A tilted radar dish where every find pops up as a pin when the beam goes by. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  A.add('radar', {
    w: 360, h: 280, label: "A radar dish with pins for each contact", args: [0.8, 7],
    bg: (p) => p.cool,
    controls: [{"label": "Speed", "arg": 0, "max": 2}, {"label": "Contacts", "arg": 1, "max": 12, "step": 1}], snap: [0, 1],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [sweep_speed, contacts] = args;
      let rate = reach(sweep_speed, 0.0, 4.0);
      let n = whole(contacts, 0, 12);
      let x0 = w * 0.5;
      let y0 = h * 0.58;
      let rx = w * 0.42;
      let ry = h * 0.30;
      let beam = fract(t * rate / 4.2) * TAU;
      for (let i = 0; i < 24; i++) {
        let a = i * TAU / 24.0;
        let b = (i + 1.0) * TAU / 24.0;
        tri(c, x0, y0 + h * 0.13, x0 + cos(a) * rx * 0.72, y0 + h * 0.13 + sin(a) * ry * 0.72, x0 + cos(b) * rx * 0.72, y0 + h * 0.13 + sin(b) * ry * 0.72, blend(p.cool, deep(p), 0.25));
      }
      for (let i = 0; i < 12; i++) {
        let a = i * TAU / 24.0;
        let b = (i + 1.0) * TAU / 24.0;
        quad(c, x0 + cos(a) * rx, y0 + sin(a) * ry, x0 + cos(b) * rx, y0 + sin(b) * ry, x0 + cos(b) * rx * 0.94, y0 + sin(b) * ry + h * 0.075, x0 + cos(a) * rx * 0.94, y0 + sin(a) * ry + h * 0.075, blend(p.accent, deep(p), 0.5));
      }
    } },
    { n: 2, draw(c, t, w, h, p, args, q) {
      const [sweep_speed, contacts] = args;
      let rate = reach(sweep_speed, 0.0, 4.0);
      let n = whole(contacts, 0, 12);
      let x0 = w * 0.5;
      let y0 = h * 0.58;
      let rx = w * 0.42;
      let ry = h * 0.30;
      let beam = fract(t * rate / 4.2) * TAU;
      for (let j = 0; j < 2; j++) {
        let k = 1.0 - (q * 2.0 + j) * 0.25;
        let ink = tint((q * 2.0 + j) % 2.0 == 0.0, p.accent, blend(p.accent, p.on_accent, 0.16));
        for (let i = 0; i < 32; i++) {
          let a = i * TAU / 32.0;
          let b = (i + 1.0) * TAU / 32.0;
          tri(c, x0, y0, x0 + cos(a) * rx * k, y0 + sin(a) * ry * k, x0 + cos(b) * rx * k, y0 + sin(b) * ry * k, ink);
        }
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [sweep_speed, contacts] = args;
      let rate = reach(sweep_speed, 0.0, 4.0);
      let n = whole(contacts, 0, 12);
      let x0 = w * 0.5;
      let y0 = h * 0.58;
      let rx = w * 0.42;
      let ry = h * 0.30;
      let beam = fract(t * rate / 4.2) * TAU;
      for (let i = 0; i < 20; i++) {
        let a = beam - i * 0.075;
        let b = a - 0.079;
        tri(c, x0, y0, x0 + cos(a) * rx, y0 + sin(a) * ry, x0 + cos(b) * rx, y0 + sin(b) * ry, fade(p.spark, 0.92 * (1.0 - i / 20.0)));
      }
      rod(c, x0, y0, x0 + cos(beam) * rx * 0.985, y0 + sin(beam) * ry * 0.985, 4.0, p.on_accent);
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [sweep_speed, contacts] = args;
      let rate = reach(sweep_speed, 0.0, 4.0);
      let n = whole(contacts, 0, 12);
      let x0 = w * 0.5;
      let y0 = h * 0.58;
      let rx = w * 0.42;
      let ry = h * 0.30;
      let beam = fract(t * rate / 4.2) * TAU;
      disc(c, x0, y0, h * 0.022, p.on_accent);
      for (let i = 0; i < n; i++) {
        let a = seed(i + 2.0) * TAU + t * (seed(i * 3.0) - 0.5) * 0.06;
        let r = 0.22 + 0.68 * seed(i * 2.0 + 7.0);
        let x = x0 + cos(a) * rx * r;
        let y = y0 + sin(a) * ry * r;
        let age = fract((beam - a) / TAU + 2.0) * 4.2;
        let up = smooth(age * 2.6) * (1.0 - smooth((age - 2.6) / 1.5));
        let pop = up * (1.0 + 0.35 * sin(smooth(age * 1.5) * 9.4) * (1.0 - smooth(age * 1.5)));
        let ink = tint(i % 3.0 == 0.0, p.spark, p.on_accent);
        for (let j = 0; j < 12; j++) {
          let ua = j * TAU / 12.0;
          let ub = ua + 0.5235988;
          let g = h * 0.02 + age * h * 0.06;
          if (age < 1.4) { line(c, x + cos(ua) * g, y + sin(ua) * g * 0.7, x + cos(ub) * g, y + sin(ub) * g * 0.7, 2.5, fade(p.on_accent, 1.0 - age / 1.4)) }
        }
        disc(c, x, y, h * 0.011, ink);
        rod(c, x, y, x, y - h * 0.13 * pop, 2.5, ink);
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [sweep_speed, contacts] = args;
      let rate = reach(sweep_speed, 0.0, 4.0);
      let n = whole(contacts, 0, 12);
      let x0 = w * 0.5;
      let y0 = h * 0.58;
      let rx = w * 0.42;
      let ry = h * 0.30;
      let beam = fract(t * rate / 4.2) * TAU;
      for (let i = 0; i < n; i++) {
        let a = seed(i + 2.0) * TAU + t * (seed(i * 3.0) - 0.5) * 0.06;
        let r = 0.22 + 0.68 * seed(i * 2.0 + 7.0);
        let age = fract((beam - a) / TAU + 2.0) * 4.2;
        let up = smooth(age * 2.6) * (1.0 - smooth((age - 2.6) / 1.5));
        let pop = up * (1.0 + 0.35 * sin(smooth(age * 1.5) * 9.4) * (1.0 - smooth(age * 1.5)));
        if (pop > 0.05) { drop(c, x0 + cos(a) * rx * r, y0 + sin(a) * ry * r - h * 0.13 * pop, h * 0.034 * pop, tint(i % 3.0 == 0.0, p.spark, p.on_accent)) }
      }
    } }
    ]
  });
  A.demo('radar');
})();
