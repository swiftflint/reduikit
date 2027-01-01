/* Red UI Kit preview: Liquid ether. Same drawing as src/components/liquid_ether.blood, with a smoother WebGL2 version on top. */
(function () {
  'use strict';
  const { line, disc, quad, sin, cos, sat, pick, tint, blend } = window.RED_ART;
  window.RED_ART.add('liquid_ether', {
    args: [{"label": "Force", "min": 0, "max": 1, "value": 0.7}, {"label": "Thickness", "min": 0, "max": 1, "value": 0.5}],
    names: ["a", "b"], period: 5.0,
    field: (p) => p.cool,
    rate: (a, b) => 0.35 + a * 0.5,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { w, h, p, a, b, q, mx, my, hit } = o;
      for (let j = 0; j < 2; j++) { const g = j;
        let side = pick(j === 0, 1, -1);
        let wall = pick(j === 0, 0, w);
        for (let i = 0; i < 14; i++) { const f = i;
          let y0 = f * h / 14;
          let y1 = (f + 1) * h / 14;
          let e0 = 70 + a * 26 * sin(y0 * 0.021 + q + g * 2) + 9 * sin(y0 * 0.05 - q * 1.6);
          let e1 = 70 + a * 26 * sin(y1 * 0.021 + q + g * 2) + 9 * sin(y1 * 0.05 - q * 1.6);
          quad(c, wall, y0, wall + side * e0, y0, wall + side * e1, y1, wall, y1, tint(j === 0, p.accent, p.spark));
        }
      }
      for (let j = 0; j < 2; j++) { const g = j;
        let side = pick(j === 1, 1, -1);
        let wall = pick(j === 1, 0, w);
        let ink = tint(j === 1, p.accent, p.spark);
        let k = 1 - g;
        for (let i = 0; i < 3; i++) { const f = i;
          let r = 25 - 4 * f;
          let y = h * (0.2 + 0.3 * f) + 14 * sin(q * 0.9 + f * 2 + k);
          let e = 70 + a * 26 * sin(y * 0.021 + q + k * 2) + 9 * sin(y * 0.05 - q * 1.6);
          let far = 66 + (0.5 - 0.5 * cos(q * 0.75 + f * 2.1 + k * 1.4)) * (80 + 130 * a);
          let neck = sat(1 - (far - r - e) / (34 + 60 * b));
          if (far > e && neck > 0.05) {
            line(c, wall + side * (e - 12), y, wall + side * far, y, r * 1.9 * neck, ink);
          }
          disc(c, wall + side * far, y, r, ink);
          disc(c, wall + side * far - r * 0.32, y - r * 0.36, r * 0.2, blend(ink, p.on_accent, 0.7));
        }
      }
      disc(c, mx, my, 19 + 9 * sat(1 - hit / 0.8), p.accent);
      disc(c, mx - 6, my - 7, 4, blend(p.accent, p.on_accent, 0.7));
    },
    glsl: `float ball(float d, vec2 p, vec2 c, float r) { return smin(d, length(p - c) - r, 14.0 + 34.0 * uB); }
float mass(vec2 p, float g) {
  float s = g < 0.5 ? p.x : 420.0 - p.x;
  float d = (s - 70.0 - uA * 26.0 * sin(p.y * 0.021 + uQ + g * 2.0) - 9.0 * sin(p.y * 0.05 - uQ * 1.6)) * 0.86;
  for (int i = 0; i < 3; i++) {
    float f = float(i), far = 66.0 + (0.5 - 0.5 * cos(uQ * 0.75 + f * 2.1 + g * 1.4)) * (80.0 + 130.0 * uA);
    d = ball(d, vec2(s, p.y), vec2(far, 220.0 * (0.2 + 0.3 * f) + 14.0 * sin(uQ * 0.9 + f * 2.0 + g)), 25.0 - 4.0 * f);
  }
  return g < 0.5 ? ball(d, p, uM, 19.0 + 9.0 * clamp(1.0 - uHit / 0.8, 0.0, 1.0)) : d;
}
vec3 gloss(vec3 c, vec3 ink, vec2 p, float g) {
  float d = mass(p, g);
  c = mix(c, mix(uCool, uDeep, 0.3), 0.55 * smoothstep(9.0, -4.0, mass(p - vec2(3.0, 7.0), g)));
  if (d > 1.5) return c;
  vec2 n = vec2(mass(p + vec2(1.0, 0.0), g) - d, mass(p + vec2(0.0, 1.0), g) - d);
  float rim = smoothstep(-17.0, 0.0, d);
  vec3 k = mix(ink, mix(ink, uDeep, 0.35), rim * smoothstep(0.0, 1.0, n.y));
  k = mix(k, uOn, 0.3 * rim * smoothstep(0.1, 1.0, -n.y));
  float hl = smoothstep(3.0, 0.5, abs(d + 7.5)) * smoothstep(0.62, 0.95, dot(normalize(n + 1e-4), normalize(vec2(-0.6, -0.8))));
  return mix(c, mix(k, uOn, hl * 0.9), aa(d));
}
vec3 art(vec2 p) {
  vec3 c = mix(uCool, uOn, 0.16 * smoothstep(150.0, 0.0, abs(p.x - 210.0)));
  c = gloss(c, uSpark, p, 1.0);
  return gloss(c, uAccent, p, 0.0);
}`
  });
})();
