/* Red UI Kit preview: Pixel blast. Same drawing as src/components/pixel_blast.blood. */
(function () {
  'use strict';
  const { rnd, line, sin, cos, sqrt, fract, mag, smooth, pick, tint, blend, deep } = window.RED_ART;
  window.RED_ART.add('pixel_blast', {
    args: [{"label": "Pixel size", "min": 0, "max": 1, "value": 0.5}, {"label": "Dust", "min": 0, "max": 1, "value": 0.7}],
    names: ["a", "b"], period: 5.0,
    field: (p) => p.cool,
    mx: (t, w, h, a, b) => w * 0.5, my: (t, w, h, a, b) => h * 1.4,
    draw: function (c, o) {
      const { t, w, h, p, a, b, mx, my, hit } = o;
      let s = 10 + 9 * a;
      let big = h * 0.264;
      let y0 = h * 0.64;
      let out = smooth(hit / 0.4) * (1 - smooth((hit - 1.1) / 1.3));
      for (let i = 0; i < 40; i++) { const f = i;
        if (f < 6 + 34 * b) {
          let x = w * rnd(f * 3.9) + 10 * sin(t * 0.6 + f);
          let y = h * fract(rnd(f * 6.3) - t * (0.02 + 0.03 * rnd(f * 2.1)));
          let z = s * (0.25 + 0.4 * rnd(f * 8.3)) * (1 + out * 0.5);
          line(c, x - z * 0.5, y, x + z * 0.5, y, z, tint(i % 4 === 0, p.spark, blend(p.cool, p.on_accent, 0.6)));
        }
      }
      for (let j = 0; j < 18; j++) { const g = j;
        for (let i = 0; i < 13; i++) { const f = i;
          let dx = (f - 6) * s;
          let dy = (g - 11) * s;
          let round = dx * dx + dy * dy < big * big;
          let tip = dy < big * -0.5 && dy > big * -2 && mag(dx) < (dy + big * 2) * 0.58;
          if (round || tip) {
            let e = rnd(f * 5.7 + g * 13.1);
            let ox = w * 0.5 + dx - mx;
            let oy = y0 + dy - my;
            let near = smooth(1 - sqrt(ox * ox + oy * oy) / 44) * (1 - out);
            let x = w * 0.5 + dx + (dx * 2.1 + (e - 0.5) * 120) * out;
            let y = y0 + dy + ((dy + 20) * 1.1 + (rnd(e * 31) - 0.5) * 90) * out + 1.6 * sin(t * 2 + f * 0.6);
            let z = s * (1.02 - 0.45 * out * e - 0.35 * near);
            let turn = out * (e - 0.5) * 6;
            let edge = dx * 0.9 + dy;
            let shine = edge < big * -0.5 && edge > big * -0.95 && dy > big * -0.6;
            let low = dx * 0.6 + dy > big * 0.62;
            let ink = tint(shine, blend(p.accent, p.on_accent, 0.85), tint(low, blend(p.accent, deep(p), 0.35), blend(p.accent, p.spark, pick(e > 0.9, 0.5, 0) + near)));
            line(c, x - cos(turn) * z * 0.5, y - sin(turn) * z * 0.5, x + cos(turn) * z * 0.5, y + sin(turn) * z * 0.5, z, ink);
          }
        }
      }
    },
  });
})();
