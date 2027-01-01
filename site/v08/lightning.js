/* Red UI Kit preview: Lightning. Same drawing as src/components/lightning.blood. */
(function () {
  'use strict';
  const { TAU, rnd, arc, disc, tri, quad, drop, sin, cos, floor, fract, mix, smooth, pick, tint, fade, blend, deep } = window.RED_ART;
  window.RED_ART.add('lightning', {
    args: [{"label": "Power", "min": 0, "max": 1, "value": 0.85}, {"label": "Bolts", "int": true, "min": 1, "max": 4, "value": 4}],
    names: ["a", "n"], period: 3.0,
    field: (p) => p.accent,
    mx: (t, w, h, a, b) => w * (0.5 + 0.34 * sin(floor(t / 3) * 2.3)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { t, w, h, p, a, n, mx, hit } = o;
      {
        let low = h - 20;
        quad(c, 0, low, w, low, w, h, 0, h, blend(p.accent, deep(p), 0.45));
        for (let i = 0; i < 12; i++) { const f = i;
          let u = fract(t * (0.5 + 0.2 * rnd(f * 5.1)) + rnd(f * 2.3));
          drop(c, w * (0.05 + 0.9 * rnd(f * 7.7)) - u * 16, mix(50, low - 2, u), 2.6 + 1.6 * rnd(f * 3.1), p.cool);
        }
      }
      {
        let low = h - 20;
        for (let i = 0; i < n; i++) { const f = i;
          let beat = t * 0.5 + f * 0.37;
          let u = pick(i === 0, hit * 0.6, fract(beat));
          let seed = pick(i === 0, floor(t * 0.5 - hit * 0.5 + 0.5), floor(beat)) * 3.1 + f * 11;
          let fat = (5 + 9 * a) * smooth(u * 22) * (1 - smooth((u - 0.34) / 0.36)) * pick(i === 0, 1.25, 0.8);
          if (fat > 0.3) {
            let xa = w * (0.5 + 0.2 * (rnd(seed) * 2 - 1));
            let xb = pick(i === 0, mx, w * (0.1 + 0.8 * rnd(seed + 2)));
            let px = xa;
            let py = low * 0.3;
            for (let j = 0; j < 5; j++) { const g = j;
              let k = (g + 1) / 5;
              let nx = mix(xa, xb, k) + pick(j === 4, 0, pick(j % 2 === 0, -1, 1) * (16 + 16 * rnd(seed + g * 4)));
              let ny = mix(low * 0.3, low, k);
              let w0 = fat * (1.15 - 0.19 * g);
              let w1 = fat * (0.96 - 0.19 * g);
              quad(c, px - w0, py, px + w0, py, nx + w1, ny, nx - w1, ny, p.spark);
              quad(c, px - w0 * 0.4, py, px + w0 * 0.1, py, nx + w1 * 0.1, ny, nx - w1 * 0.4, ny, blend(p.spark, p.on_accent, 0.8));
              if (j === 2) {
                tri(c, nx - w1, ny - 4, nx + w1, ny - 4, nx + pick(i % 2 === 0, 46, -46), ny + 34, p.spark);
              }
              px = nx;
              py = ny;
            }
            arc(c, xb, low, 8 + 46 * u, 3.1415927, TAU, 4 * (1 - u), fade(p.on_accent, 1 - u));
            disc(c, xb, low, fat * 0.9, p.on_accent);
          }
        }
        for (let j = 0; j < 2; j++) { const g = j;
          for (let i = 0; i < 8; i++) { const f = i;
            let x = w * (0.17 + 0.094 * f) + 3 * sin(t * 0.7 + f);
            let r = 25 + 15 * rnd(f * 4.3) + 1.5 * sin(t * 1.2 + f * 2);
            disc(c, x, 38 + 7 * sin(f * 2.2) - g * 9, r, tint(j === 0, blend(p.cool, p.on_accent, 0.35), p.on_accent));
          }
        }
      }
    },
  });
})();
