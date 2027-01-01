/* Red UI Kit preview: Plasma wave. Same drawing as src/components/plasma_wave.blood. */
(function () {
  'use strict';
  const { rnd, arc, disc, quad, sin, cos, sqrt, fract, mag, smooth, pick, tint, blend, deep } = window.RED_ART;
  window.RED_ART.add('plasma_wave', {
    args: [{"label": "Flow", "min": 0, "max": 1, "value": 0.6}, {"label": "Wave", "min": 0, "max": 1, "value": 0.7}],
    names: ["a", "b"], period: 2.4,
    field: (p) => p.selected,
    rate: (a, b) => 0.03 + a * 0.14,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { t, w, h, p, b, q, mx, my, hit } = o;
      for (let j = 0; j < 2; j++) { const g = j;
        for (let i = 0; i < 30; i++) { const f = i;
          let x0 = f * 14;
          let x1 = x0 + 14;
          let y0 = h * 0.5 + (10 + 40 * b) * sin(x0 * 0.0155 - t * 0.5);
          let y1 = h * 0.5 + (10 + 40 * b) * sin(x1 * 0.0155 - t * 0.5);
          let r0 = 50 + 13 * smooth(1 - mag(x0 - hit * 260) / 80) - g * 9;
          let r1 = 50 + 13 * smooth(1 - mag(x1 - hit * 260) / 80) - g * 9;
          quad(c, x0, y0 - r0, x1, y1 - r1, x1, y1 + r1, x0, y0 + r0, tint(j === 0, blend(p.accent, p.on_accent, 0.35), p.spark));
        }
      }
      for (let i = 0; i < 26; i++) { const f = i;
        let x = fract(f * 0.3819 + q * (0.96 + 0.08 * rnd(f * 3.3))) * (w + 60) - 30;
        let y = h * 0.5 + (10 + 40 * b) * sin(x * 0.0155 - t * 0.5) + (fract(f * 0.7549 + 0.3) - 0.5) * 56 + 3 * sin(t * 2 + f * 2);
        let near = smooth(1 - sqrt((x - mx) * (x - mx) + (y - my) * (y - my)) / 52);
        let yy = y + near * pick(y > my, 15, -15);
        if (i % 9 === 4) {
          disc(c, x, yy, 14, p.on_accent);
          disc(c, x - 2, yy + 1, 7, p.cool);
        } else {
          let r = 9.5 + 3.5 * rnd(f * 6.1);
          disc(c, x, yy, r, p.accent);
          disc(c, x, yy, r * 0.5, blend(p.accent, deep(p), 0.4));
          arc(c, x, yy, r * 0.76, 3.5 + sin(t + f), 4.9 + sin(t + f), 1.8, blend(p.accent, p.on_accent, 0.55));
        }
      }
    },
  });
})();
