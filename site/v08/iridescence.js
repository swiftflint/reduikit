/* Red UI Kit preview: Iridescence. Same drawing as src/components/iridescence.blood, with a smoother WebGL2 version on top. */
(function () {
  'use strict';
  const { disc, sin, cos, sqrt, fract, mag, sat, smooth, pick, blend } = window.RED_ART;
  window.RED_ART.add('iridescence', {
    args: [{"label": "Colour shift", "min": 0, "max": 1, "value": 0.5}, {"label": "Speed", "min": 0, "max": 1, "value": 0.6}],
    names: ["a", "b"], period: 5.0,
    field: (p) => p.accent,
    rate: (a, b) => 0.3 + b * 1.5,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { p, a, q, mx, my, hit } = o;
      for (let i = 0; i < 10; i++) { const f = i;
        let y = (9 - f) * 24 - 6;
        for (let j = 0; j < 11; j++) { const g = j;
          let x = (g + pick(i % 2 === 0, 0.5, 0)) * 41;
          let dd = sqrt((x - mx) * (x - mx) + (y - my) * (y - my));
          let ring = sat(1 - mag(dd - hit * 190) / 46) * 0.3;
          let u = x * 0.0012 + y * 0.0016 + (0.1 + 0.42 * a) * (0.5 + 0.5 * sin(q + x * 0.017 - y * 0.011)) + 0.25 * smooth(1 - dd / 110) + ring;
          let u0 = fract(u);
          let u1 = fract(u + 0.13);
          disc(c, x, y, 27, blend(blend(blend(blend(p.accent, p.spark, u0 * 4), p.on_accent, u0 * 4 - 1), p.cool, u0 * 4 - 2), p.accent, u0 * 4 - 3));
          disc(c, x, y - 5, 18, blend(blend(blend(blend(p.accent, p.spark, u1 * 4), p.on_accent, u1 * 4 - 1), p.cool, u1 * 4 - 2), p.accent, u1 * 4 - 3));
        }
      }
    },
    glsl: `vec3 film(float u) {
  u = fract(u) * 4.0;
  return u < 1.0 ? mix(uAccent, uSpark, u) : u < 2.0 ? mix(uSpark, uOn, u - 1.0) : u < 3.0 ? mix(uOn, uCool, u - 2.0) : mix(uCool, uAccent, u - 3.0);
}
vec3 art(vec2 p) {
  vec3 c = uAccent;
  float r0 = floor((p.y + 6.0 - 27.0) / 24.0), above = 99.0, done = 0.0;
  for (int k = 0; k < 4; k++) {
    float row = r0 + float(k), y = row * 24.0 - 6.0, odd = mod(row, 2.0) * 0.5;
    float x = (floor(p.x / 41.0 - odd + 0.5) + odd) * 41.0;
    vec2 o = p - vec2(x, y);
    float d = length(o) - 27.0, hit = aa(d) * (1.0 - done);
    if (hit > 0.0) {
      float dd = distance(vec2(x, y), uM), ring = clamp(1.0 - abs(dd - uHit * 190.0) / 46.0, 0.0, 1.0) * 0.3;
      float u = x * 0.0012 + y * 0.0016 + (0.1 + 0.42 * uA) * (0.5 + 0.5 * sin(uQ + x * 0.017 - y * 0.011)) + 0.25 * smooth1(1.0 - dd / 110.0) + ring;
      float rr = length(o + vec2(0.0, 9.0)) / 36.0;
      vec3 k3 = film(u + 0.2 - rr * 0.26);
      k3 = mix(k3, uOn, 0.55 * smoothstep(0.1, 0.0, abs(rr - 0.82)) * smoothstep(-4.0, 20.0, -o.x - o.y * 0.3));
      k3 *= mix(0.74, 1.0, smoothstep(0.0, 9.0, above)) * mix(1.0, 0.86, smoothstep(-3.0, 0.0, d));
      c = mix(c, k3, hit);
      done += hit;
    }
    above = min(above, d);
  }
  return c;
}`
  });
})();
