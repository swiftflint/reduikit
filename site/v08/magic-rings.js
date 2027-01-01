/* Red UI Kit preview: Magic rings. Same drawing as src/components/magic_rings.blood. */
(function () {
  'use strict';
  const { TAU, line, arc, disc, sin, cos, sqrt, mag, smooth, least, most, tint, blend, atan } = window.RED_ART;
  window.RED_ART.add('magic_rings', {
    args: [{"label": "Rings", "int": true, "min": 2, "max": 8, "value": 6}, {"label": "Bounce", "min": 0, "max": 1, "value": 0.6}],
    names: ["n", "b"], period: 5.0,
    field: (p) => p.spark,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { t, w, h, p, b, n, nf, mx, my, hit } = o;
      let r = most(26, least(62, 300 / (nf + 1.4)));
      let span = least(r * 1.34, (w - r * 2 - 20) / most(nf - 1, 1));
      let hop = smooth(1 - hit / 1.4);
      for (let j = 0; j < 2; j++) { const g = j;
        for (let i = 0; i < n; i++) { const f = i;
          let x = w * 0.5 + (f - (nf - 1) * 0.5) * span;
          let y = h * 0.5 + (6 + 20 * b) * sin(t * 1.5 - f * 0.9) - hop * 34 * mag(sin(hit * 5 - f * 0.6)) + smooth(1 - mag(x - mx) / 80) * (my - h * 0.5) * 0.3;
          let xn = x + span;
          let yn = h * 0.5 + (6 + 20 * b) * sin(t * 1.5 - f * 0.9 - 0.9) - hop * 34 * mag(sin(hit * 5 - f * 0.6 - 0.6)) + smooth(1 - mag(xn - mx) / 80) * (my - h * 0.5) * 0.3;
          let ink = tint(i % 3 === 0, p.accent, tint(i % 3 === 1, p.on_accent, p.cool));
          let fat = r * 0.24;
          if (j === 0) {
            arc(c, x, y, r, 0, TAU, fat, ink);
            arc(c, x, y, r + fat * 0.16, 3.7, 4.6, fat * 0.22, blend(ink, p.on_accent, 0.6));
          }
          if (j === 1 && f + 1.5 < nf) {
            let dx = xn - x;
            let dy = yn - y;
            let half = least(sqrt(dx * dx + dy * dy) / (2 * r), 0.98);
            let a0 = atan(dy, dx) - atan(sqrt(1 - half * half), half);
            arc(c, x, y, r, a0 - 0.34, a0 + 0.34, fat, ink);
            let sx = x + cos(a0) * r;
            let sy = y + sin(a0) * r;
            let z = 13 * smooth(sin(t * 2.2 - f * 1.3) * 1.6 - 0.5);
            if (z > 0.5) {
              line(c, sx - z, sy, sx + z, sy, z * 0.24, p.on_accent);
              line(c, sx, sy - z, sx, sy + z, z * 0.24, p.on_accent);
              disc(c, sx, sy, z * 0.34, p.on_accent);
            }
          }
        }
      }
    },
  });
})();
