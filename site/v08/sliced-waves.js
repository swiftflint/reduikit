/* Red UI Kit preview: Sliced waves. Same drawing as src/components/sliced_waves.blood. */
(function () {
  'use strict';
  const { line, disc, sin, cos, mag, sat, smooth, pick, tint, blend, deep } = window.RED_ART;
  window.RED_ART.add('sliced_waves', {
    args: [{"label": "Strips", "int": true, "min": 4, "max": 20, "value": 14}, {"label": "Wave", "min": 0, "max": 1, "value": 0.65}],
    names: ["n", "b"], period: 5.0,
    field: (p) => p.on_accent,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { t, w, h, p, b, n, nf, mx, my, hit } = o;
      let s = h / nf;
      for (let i = 0; i < n; i++) { const f = i;
        let y = (f + 0.5) * s;
        let v = y / h;
        let pull = smooth(1 - mag(y - my) / 60) * (mx - w * 0.5) * 0.35;
        let jolt = 46 * sat(1 - hit / 1.5) * sin(hit * 11 - f * 0.9);
        let flip = i % 2 === 0;
        let amp = b * 92;
        let xa = w * 0.74 + amp * sin(v * 5.4 + t * 0.9) + pull + jolt;
        let xb = w * 0.5 + amp * sin(v * 5.4 + t * 0.9 + 0.5) + pull + jolt;
        let xc = w * 0.26 + amp * sin(v * 5.4 + t * 0.9 + 1) + pull + jolt;
        let dy = pick(flip, 0, 30);
        let red = tint(flip, p.accent, blend(p.accent, deep(p), 0.14));
        line(c, 0, y, w, y, s + 0.6, tint(flip, p.cool, blend(p.cool, p.on_accent, 0.25)));
        line(c, -60, y, xa - dy, y, s + 0.3, p.on_accent);
        disc(c, xa - dy, y, s * 0.5, p.on_accent);
        line(c, -60, y, xb + dy * 0.7, y, s + 0.3, p.spark);
        disc(c, xb + dy * 0.7, y, s * 0.5, p.spark);
        line(c, -60, y, xc - dy, y, s + 0.3, red);
        disc(c, xc - dy, y, s * 0.5, red);
      }
    },
  });
})();
