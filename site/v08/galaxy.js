/* Red UI Kit preview: Galaxy. Same drawing as src/components/galaxy.blood. */
(function () {
  'use strict';
  const { rnd, line, disc, sin, cos, sqrt, sat, pick, tint, fade, blend } = window.RED_ART;
  window.RED_ART.add('galaxy', {
    args: [{"label": "Stars", "min": 0, "max": 1, "value": 0.7}, {"label": "Warp", "min": 0, "max": 1, "value": 0.4}],
    names: ["a", "b"], period: 5.0,
    field: (p) => p.accent,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { t, w, h, p, a, b, my, hit } = o;
      let x0 = w * 0.6;
      let y0 = h * 0.52;
      let squash = 0.42 + 0.22 * sat(my / h);
      let push = b * 0.5 + 0.9 * sat(1 - hit / 1.1);
      let count = 34 + a * 74;
      disc(c, w * 0.14, h * 0.3, 34, p.cool);
      disc(c, w * 0.14 + 11, h * 0.3 - 9, 9, blend(p.cool, p.on_accent, 0.45));
      for (let j = 0; j < 2; j++) { const g = j;
        if (j === 1) {
          disc(c, x0, y0, 31, p.spark);
          disc(c, x0 - 8, y0 - 9, 10, blend(p.spark, p.on_accent, 0.6));
        }
        for (let i = 0; i < 108; i++) { const f = i;
          let k = sqrt((f + 3) / count);
          let r = k * 215;
          let a1 = pick(i % 3 === 0, 0, pick(i % 3 === 1, 2.0943951, 4.1887902)) + k * 4.2 + sin(f * 2.4) * 0.13 / (k + 0.3) - t * 0.42;
          let a2 = a1 - push * 0.34 * k;
          let z = sin(a1);
          if (f < count && r > 42 && (z > 0) === (j === 1)) {
            let px = cos(a1) * r;
            let py = z * r * squash;
            let qx = cos(a2) * r;
            let qy = sin(a2) * r * squash;
            let s = (3 + 2.5 * k + 3 * rnd(f * 9.1)) * (0.8 + 0.35 * z);
            let ink = tint(i % 7 === 0, p.cool, tint(i % 3 === 0, p.spark, p.on_accent));
            line(c, x0 + px * 0.94 + py * 0.34, y0 + py * 0.94 - px * 0.34, x0 + qx * 0.94 + qy * 0.34, y0 + qy * 0.94 - qx * 0.34, s * 0.9, fade(ink, 0.55));
            disc(c, x0 + px * 0.94 + py * 0.34, y0 + py * 0.94 - px * 0.34, s, ink);
          }
        }
      }
    },
  });
})();
