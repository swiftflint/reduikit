/* Red UI Kit preview: Prism. Same drawing as src/components/prism.blood. */
(function () {
  'use strict';
  const { tri, quad, sin, cos, mix, smooth, pick, tint, blend, deep } = window.RED_ART;
  window.RED_ART.add('prism', {
    args: [{"label": "Size", "min": 0, "max": 1, "value": 0.8}, {"label": "Light", "min": 0, "max": 1, "value": 0.75}],
    names: ["a", "b"], period: 5.0,
    field: (p) => p.selected,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { t, w, h, p, a, b, mx, hit } = o;
      let kick = smooth(1 - hit / 1.4) * 2.4;
      for (let i = 0; i < 3; i++) { const f = i;
        let s = (0.55 + 0.6 * a) * pick(i === 2, 1, pick(i === 0, 0.6, 0.45));
        let x = w * pick(i === 2, 0.35, pick(i === 0, 0.64, 0.14));
        let y = h * pick(i === 2, 0.74, pick(i === 0, 0.5, 0.52));
        let len = (70 + 190 * b) * s;
        for (let j = 0; j < 3; j++) { const g = j;
          let u0 = -0.14 + g * 0.2 + 0.05 * sin(t * 0.7 + f);
          let ink = tint(j === 0, p.accent, tint(j === 1, p.spark, p.cool));
          quad(c, x - 6 * s, y - (16 - 12 * g) * s, x - 6 * s, y - (4 - 12 * g) * s, x + len, y + len * (u0 + 0.2), x + len, y + len * u0, ink);
        }
      }
      for (let i = 0; i < 3; i++) { const f = i;
        let s = (0.55 + 0.6 * a) * pick(i === 2, 1, pick(i === 0, 0.6, 0.45));
        let x = w * pick(i === 2, 0.35, pick(i === 0, 0.64, 0.14));
        let y = h * pick(i === 2, 0.74, pick(i === 0, 0.5, 0.52)) - 4 * s * (1 + sin(t * 1.4 + f));
        let tall = 104 * s;
        let r = 50 * s;
        let ink = tint(i === 2, p.accent, tint(i === 0, p.spark, p.cool));
        let turn = t * 0.5 + f * 1.3 + (mx - w * 0.5) * 0.006 + kick;
        for (let j = 0; j < 3; j++) { const g = j;
          let a0 = turn + g * 2.0943951;
          let a1 = a0 + 2.0943951;
          if (sin(a0 + 1.0471976) > 0) {
            let lit = 0.5 + 0.5 * cos(a0 + 1.0471976 - 2.4);
            let face = blend(tint(i === 0, blend(ink, p.accent, 0.5), blend(ink, deep(p), 0.42)), blend(ink, p.on_accent, 0.08), lit);
            let xa = x + cos(a0) * r;
            let ya = y + sin(a0) * r * 0.42;
            let xb = x + cos(a1) * r;
            let yb = y + sin(a1) * r * 0.42;
            quad(c, xa, ya - tall, xb, yb - tall, xb, yb, xa, ya, face);
            quad(c, mix(xa, xb, 0.14), mix(ya, yb, 0.14) - tall, mix(xa, xb, 0.3), mix(ya, yb, 0.3) - tall, mix(xa, xb, 0.3), mix(ya, yb, 0.3), mix(xa, xb, 0.14), mix(ya, yb, 0.14), blend(face, p.on_accent, 0.2));
          }
        }
        tri(c, x + cos(turn) * r, y - tall + sin(turn) * r * 0.42, x + cos(turn + 2.0943951) * r, y - tall + sin(turn + 2.0943951) * r * 0.42, x + cos(turn + 4.1887902) * r, y - tall + sin(turn + 4.1887902) * r * 0.42, blend(ink, p.on_accent, 0.62));
      }
    },
  });
})();
