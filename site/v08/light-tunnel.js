/* Red UI Kit preview: Light tunnel. Same drawing as src/components/light_tunnel.blood. */
(function () {
  'use strict';
  const { line, disc, sin, cos, floor, fract, mix, sat, tint, fade, blend, deep } = window.RED_ART;
  // One filled gate: three round corners and a tight one, bottom left.
  // Built from wide strokes so a nearer gate never slips under a farther one.
  function light_tunnel_gate(c, x, y, hw, hh, turn, ink) {
    let r = hh * 0.62;
    let cs = cos(turn);
    let sn = sin(turn);
    let ax = hw - r;
    let ay = hh - r;
    line(c, x - hw * cs, y - hw * sn, x + hw * cs, y + hw * sn, ay * 2, ink);
    line(c, x + hh * sn, y - hh * cs, x - hh * sn, y + hh * cs, ax * 2, ink);
    let cy = hh - r * 0.55;
    line(c, x - hw * cs - cy * sn, y - hw * sn + cy * cs, x - cy * sn, y + cy * cs, r * 1.1, ink);
    disc(c, x - ax * cs + ay * sn, y - ax * sn - ay * cs, r, ink);
    disc(c, x + ax * cs + ay * sn, y + ax * sn - ay * cs, r, ink);
    disc(c, x + ax * cs - ay * sn, y + ax * sn + ay * cs, r, ink);
  }
  window.RED_ART.add('light_tunnel', {
    args: [{"label": "Speed", "min": 0, "max": 1, "value": 0.6}, {"label": "Glow", "min": 0, "max": 1, "value": 0.8}],
    names: ["a", "b"], period: 5.0,
    field: (p) => blend(p.accent, deep(p), 0.3),
    rate: (a, b) => 0.35 + a * 1.9,
    mx: (t, w, h, a, b) => w * (0.5 + 0.13 * sin(t * 0.5)), my: (t, w, h, a, b) => h * (0.5 + 0.12 * cos(t * 0.7)),
    draw: function (c, o) {
      const { t, w, h, p, b, q, mx, my, hit } = o;
      let base = floor(q);
      let fr = q - base;
      for (let i = 0; i < 9; i++) { const f = i;
        let k = (9 - f + fr) / 9;
        let s = k * k;
        let m = fract((f + base) * 0.25) * 4;
        let ink = tint(m < 0.5, p.accent, tint(m < 1.5, p.spark, tint(m < 2.5, p.on_accent, p.cool)));
        light_tunnel_gate(c, mix(mx, w * 0.5, s), mix(my, h * 0.5, s), 262 * s, 160 * s, (1 - k) * 0.5 * sin(t * 0.4) + 0.12 * sat(1 - hit / 0.9) * k, ink);
      }
      disc(c, mx, my, 3 + 9 * b + 1.5 * sin(t * 5), fade(p.on_accent, 0.5));
      disc(c, mx, my, 2 + 5 * b, p.on_accent);
    },
  });
})();
