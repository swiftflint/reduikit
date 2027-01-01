/* Red UI Kit preview: Ghost fibers. Same drawing as src/components/ghost_fibers.blood. */
(function () {
  'use strict';
  const { line, disc, sin, cos, sqrt, mix, sat, least, most, pick, tint, blend, deep } = window.RED_ART;
  window.RED_ART.add('ghost_fibers', {
    args: [{"label": "Threads", "int": true, "min": 2, "max": 10, "value": 10}, {"label": "Depth", "min": 0, "max": 1, "value": 0.7}],
    names: ["n", "b"], period: 5.0,
    field: (p) => p.cool,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { t, w, h, p, b, n, nf, mx, my, hit } = o;
      for (let i = 0; i < 3; i++) { const f = i;
        let s = mix(1.05, 0.78 + 0.2 * f, b);
        let x = w * (0.5 + 0.33 * pick(i === 1, -1, pick(i === 2, 1, 0))) + 12 * sin(t * 0.5 + f * 2.1);
        let y = h * (0.37 + 0.035 * f) + 7 * sin(t * 1.1 + f * 1.7);
        let r = 54 * s;
        let ink = tint(i === 0, p.on_accent, tint(i === 1, p.accent, p.spark));
        let flare = sat(1 - hit / 1.2);
        let gap = r * 2.1 / nf;
        for (let j = 0; j < n; j++) { const g = j;
          let u = ((g + 0.5) / nf) * 2 - 1;
          let top = y - r * sqrt(1 - u * u) * 0.95;
          let end = y + r * (1.2 + 0.2 * sin(u * 8 + t * 1.8 + f));
          let x0 = x + u * r;
          let x1 = x0 + 3 * sin(t * 1.7 + u * 1.4 + f) + u * flare * 7;
          let x2 = x0 + 13 * sin(t * 1.7 + u * 1.4 + f - 0.7) + u * flare * 30;
          let m = mix(top, end, 0.55);
          disc(c, x0, top, gap * 0.43, ink);
          line(c, x0, top, x1, m, gap * 0.86, ink);
          disc(c, x1, m, gap * 0.43, ink);
          line(c, x1, m, x2, end, gap * 0.86, ink);
          disc(c, x2, end, gap * 0.43, ink);
        }
        let ex = most(-7, least(7, (mx - x) * 0.05)) * s;
        let ey = most(-6, least(6, (my - y) * 0.06)) * s;
        disc(c, x - r * 0.3 + ex, y - r * 0.18 + ey, r * 0.15, blend(p.accent, deep(p), 0.8));
        disc(c, x + r * 0.3 + ex, y - r * 0.18 + ey, r * 0.15, blend(p.accent, deep(p), 0.8));
      }
    },
  });
})();
