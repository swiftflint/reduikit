/* Red UI Kit preview: Acid squares. Same drawing as src/components/acid_squares.blood. */
(function () {
  'use strict';
  const { line, sin, cos, sqrt, fract, mag, sat, smooth, tint } = window.RED_ART;
  window.RED_ART.add('acid_squares', {
    args: [{"label": "Columns", "int": true, "min": 3, "max": 10, "value": 8}, {"label": "Twist", "min": 0, "max": 1, "value": 0.7}],
    names: ["n", "b"], period: 5.0,
    field: (p) => p.spark,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { t, w, h, p, b, n, nf, mx, my, hit } = o;
      let s = w / nf;
      for (let j = 0; j < 8; j++) { const g = j;
        for (let i = 0; i < n; i++) { const f = i;
          let x = (f + 0.5) * s;
          let y = (g + 0.5) * s;
          if (y - s * 0.5 < h) {
            let m = fract((f + g * 2) * 0.25) * 4;
            let i0 = tint(m < 0.5, p.accent, tint(m < 1.5, p.spark, tint(m < 2.5, p.cool, p.on_accent)));
            let i1 = tint(m < 0.5, p.spark, tint(m < 1.5, p.on_accent, tint(m < 2.5, p.accent, p.cool)));
            let i2 = tint(m < 0.5, p.on_accent, tint(m < 1.5, p.accent, tint(m < 2.5, p.spark, p.accent)));
            let dd = sqrt((x - mx) * (x - mx) + (y - my) * (y - my));
            let kick = sat(1 - mag(dd - hit * 240) / 70);
            let near = smooth(1 - dd / 110);
            let turn = b * 1.5707963 * smooth(0.5 + 0.8 * sin(t * 1.1 - (f + g) * 0.55)) + kick * 1.5707963;
            let big = s * (0.34 + 0.05 * near);
            let small = s * (0.15 + 0.07 * near);
            line(c, x - s * 0.5 - 0.3, y, x + s * 0.5 + 0.3, y, s + 0.6, i0);
            line(c, x - cos(turn) * big, y - sin(turn) * big, x + cos(turn) * big, y + sin(turn) * big, big * 2, i1);
            line(c, x - cos(turn * 2) * small, y + sin(turn * 2) * small, x + cos(turn * 2) * small, y - sin(turn * 2) * small, small * 2, i2);
          }
        }
      }
    },
  });
})();
