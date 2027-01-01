/* Red UI Kit preview: Light pillar. Same drawing as src/components/light_pillar.blood, with a smoother WebGL2 version on top. */
(function () {
  'use strict';
  const { line, disc, sin, cos, mag, sat, smooth, tint, fade, blend } = window.RED_ART;
  window.RED_ART.add('light_pillar', {
    args: [{"label": "Width", "min": 0, "max": 1, "value": 0.5}, {"label": "Glow", "min": 0, "max": 1, "value": 0.7}],
    names: ["a", "b"], period: 5.0,
    field: (p) => p.selected,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { t, w, h, p, a, b, mx, hit } = o;
      for (let i = 0; i < 3; i++) { const f = i;
        line(c, w * 0.5, 0, w * 0.5, h, (70 + 130 * a) * (2 - f * 0.55), fade(p.spark, 0.3 * b));
      }
      line(c, w * 0.5 - 130, h - 12, w * 0.5 + 130, h - 12, 24, blend(p.spark, p.accent, 0.3));
      disc(c, w * 0.5 - 130, h - 12, 12, blend(p.spark, p.accent, 0.3));
      disc(c, w * 0.5 + 130, h - 12, 12, blend(p.spark, p.accent, 0.3));
      for (let i = 0; i < 9; i++) { const f = i;
        let y = h - 32 - f * 20.5;
        let lift = sat(1 - mag(f - hit * 7) / 1.8);
        let half = (26 + 72 * a) * (0.64 + 0.36 * sin(t * 1.5 - f * 0.75)) + 34 * smooth(lift);
        let x = w * 0.5 + (mx - w * 0.5) * 0.03 * f;
        let ink = tint(i % 3 === 0, p.accent, tint(i % 3 === 1, p.cool, p.on_accent));
        line(c, x - half, y, x + half, y, 19, ink);
        disc(c, x - half, y, 9.5, ink);
        disc(c, x + half, y, 9.5, ink);
      }
    },
    glsl: `vec3 art(vec2 p) {
  float x = abs(p.x - 210.0), wide = 52.0 + 96.0 * uA;
  vec3 c = mix(uPale, uSpark, uB * (0.95 * exp(-x * x / (wide * wide)) + 0.12));
  float fl = length(vec2(max(x - 130.0, 0.0), p.y - 208.0)) - 12.0;
  c = mix(c, mix(uSpark, uAccent, 0.3), aa(fl));
  c = mix(c, uSpark, 0.6 * uB * aa(fl) * exp(-x / 60.0));
  for (int i = 0; i < 9; i++) {
    float f = float(i), y = 188.0 - f * 20.5;
    float lift = smooth1(1.0 - abs(f - uHit * 7.0) / 1.8);
    float hw = (26.0 + 72.0 * uA) * (0.64 + 0.36 * sin(uT * 1.5 - f * 0.75)) + 34.0 * lift;
    vec2 o = vec2(p.x - 210.0 - (uM.x - 210.0) * 0.03 * f, p.y - y);
    float dx = max(abs(o.x) - hw, 0.0), d = length(vec2(dx, o.y)) - 9.5;
    vec3 ink = i % 3 == 0 ? uAccent : i % 3 == 1 ? uCool : uOn;
    c = mix(c, ink, 0.45 * uB * exp(-max(d, 0.0) / 9.0));
    vec3 lit = mix(ink, mix(ink, uDeep, 0.3), smoothstep(1.0, 9.5, o.y) * 0.7);
    lit = mix(lit, uOn, 0.6 * smoothstep(2.4, 0.8, abs(o.y + 4.4)) * smoothstep(hw + 3.0, hw - 6.0, abs(o.x)));
    lit = mix(lit, uSpark, (i % 3 == 2 ? 0.6 : 0.15) * uB * exp(-o.x * o.x / 420.0));
    c = mix(c, lit, aa(d));
  }
  return c;
}`
  });
})();
