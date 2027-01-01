/* Red UI Kit preview: Grid scan. Same drawing as src/components/grid_scan.blood. */
(function () {
  'use strict';
  const { line, disc, cos, sqrt, mag, sat, smooth, most, pick, tint, fade, blend, deep } = window.RED_ART;
  window.RED_ART.add('grid_scan', {
    args: [{"label": "Beam width", "min": 0, "max": 1, "value": 0.7}, {"label": "Start", "min": 0, "max": 1, "value": 0.5}],
    names: ["a", "b"], period: 5.0,
    field: (p) => p.accent,
    mx: (t, w, h, a, b) => w * (0.5 - 0.48 * cos(t * 0.8 + b * 6.2831853)), my: (t, w, h, a, b) => h * 0.5,
    draw: function (c, o) {
      const { w, h, p, a, mx, my, hit } = o;
      let reach = 50 + 170 * a;
      for (let j = 0; j < 9; j++) { const g = j;
        for (let i = 0; i < 18; i++) { const f = i;
          let x = 15 + f * 22.94;
          let y = 14 + g * 24;
          let dx = x - w * 0.5;
          let dy = y - h * 0.62;
          let inside = dx * dx + dy * dy < 3200 || (dy < -28 && dy > -112 && mag(dx) < (dy + 112) * 0.58);
          let d0 = sqrt((x - mx) * (x - mx) + (y - my) * (y - my));
          let ring = sat(1 - mag(d0 - hit * 260) / 40) * sat(1.6 - hit);
          let k = most(smooth(1 - mag(x - mx) / reach), ring);
          let s = pick(inside, 7 + 14 * k, 4 + 9 * k);
          let ink = tint(inside, blend(blend(p.accent, p.on_accent, 0.3), p.spark, k * 1.5), blend(blend(p.accent, deep(p), 0.35), p.on_accent, k * 0.5));
          line(c, x - s * 0.5, y, x + s * 0.5, y, s, ink);
        }
      }
      line(c, mx, 0, mx, h, 16, fade(p.cool, 0.35));
      line(c, mx, 0, mx, h, 4, p.cool);
      disc(c, mx, h - 9, 9, p.cool);
    },
  });
})();
