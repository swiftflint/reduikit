/* Red UI Kit preview: Prismatic burst. Same drawing as src/components/prismatic_burst.blood. */
(function () {
  'use strict';
  const { disc, tri, sin, cos, sqrt, fract, mag, sat, smooth, most, tint } = window.RED_ART;
  window.RED_ART.add('prismatic_burst', {
    args: [{"label": "Petals", "int": true, "min": 4, "max": 24, "value": 12}, {"label": "Reach", "min": 0, "max": 1, "value": 0.8}],
    names: ["n", "b"], period: 5.0,
    field: (p) => p.cool,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { t, h, p, b, n, nf, mx, my, hit } = o;
      let x0 = 8;
      let y0 = h - 6;
      let step = 1.72 / nf;
      let wide = sin(step * 0.5) / cos(step * 0.5) * 0.86;
      let ml = most(sqrt((mx - x0) * (mx - x0) + (my - y0) * (my - y0)), 1);
      for (let j = 0; j < 3; j++) { const g = j;
        for (let i = 0; i < n; i++) { const f = i;
          let a1 = 0.08 - (f + 0.5) * step;
          let dx = cos(a1);
          let dy = sin(a1);
          let near = smooth((dx * (mx - x0) + dy * (my - y0)) / ml * 8 - 7);
          let wave = sat(1 - mag(hit * 2.2 - g * 0.5 - 0.6)) * 50;
          let len = ((150 + 165 * b) * (1 + 0.16 * sin(t * 1.3 + f * 2.4) + 0.24 * near) + wave) * (1 - 0.3 * g);
          let half = len * wide;
          let c3 = fract((f + g) * 0.3333334) * 3;
          let ink = tint(c3 < 0.5 || c3 > 2.9, p.accent, tint(c3 < 1.5, p.spark, p.on_accent));
          let ex = x0 + dx * len;
          let ey = y0 + dy * len;
          tri(c, x0, y0, ex - dy * half, ey + dx * half, ex + dy * half, ey - dx * half, ink);
          disc(c, ex, ey, half, ink);
        }
      }
      disc(c, x0, y0, 50 + 3 * sin(t * 2), p.accent);
      disc(c, x0, y0, 31, p.spark);
    },
  });
})();
