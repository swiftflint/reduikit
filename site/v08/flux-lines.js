/* Red UI Kit preview: Flux lines. Same drawing as src/components/flux_lines.blood. */
(function () {
  'use strict';
  const { line, disc, sin, cos, sqrt, floor, mag, sat, least, tint, blend } = window.RED_ART;
  window.RED_ART.add('flux_lines', {
    args: [{"label": "Curl", "min": 0, "max": 1, "value": 0.6}, {"label": "Rows", "int": true, "min": 4, "max": 16, "value": 12}],
    names: ["a", "n"], period: 5.0,
    field: (p) => p.selected,
    mx: (t, w, h, a, b) => w * (0.5 + 0.24 * cos(t * 0.5)), my: (t, w, h, a, b) => h * (0.5 + 0.22 * sin(t * 0.5)),
    draw: function (c, o) {
      const { t, w, h, p, a, nf, mx, my, hit } = o;
      let rows = floor(nf * 0.5) + 3;
      let bx = w - mx + 16 * sin(t * 0.7);
      let by = h - my;
      let gy = h / rows;
      for (let j = 0; j < 11; j++) { const g = j;
        for (let i = 0; i < 18; i++) { const f = i;
          if (g < rows) {
            let x = (f + 0.5) * w / 18;
            let y = (g + 0.5) * gy;
            let ax = x - mx;
            let ay = y - my;
            let cx = x - bx;
            let cy = y - by;
            let da = sqrt(ax * ax + ay * ay) + 4;
            let db = sqrt(cx * cx + cy * cy) + 4;
            let ex = ax / (da * da * da) - cx / (db * db * db);
            let ey = ay / (da * da * da) - cy / (db * db * db);
            let el = sqrt(ex * ex + ey * ey) + 0.0000001;
            let pull = sat(34 / least(da, db));
            let turn = a * 1.3 * (1 - pull) * sin(t * 0.9 - least(da, db) * 0.03) + 3 * sat(1 - mag(da - hit * 240) / 40);
            let ux = (ex * cos(turn) - ey * sin(turn)) / el;
            let uy = (ex * sin(turn) + ey * cos(turn)) / el;
            let len = 5 + 6.5 * pull;
            let share = da / (da + db);
            let ink = tint(share < 0.5, blend(p.accent, p.spark, share * 2), blend(p.on_accent, p.cool, share * 2.4 - 1.2));
            line(c, x - ux * len, y - uy * len, x + ux * len, y + uy * len, 2.6 + 4 * pull, ink);
          }
        }
      }
      disc(c, mx, my, 25, p.accent);
      disc(c, mx - 7, my - 8, 6, blend(p.accent, p.on_accent, 0.75));
      disc(c, bx, by, 25, p.cool);
      disc(c, bx - 7, by - 8, 6, blend(p.cool, p.on_accent, 0.75));
    },
  });
})();
