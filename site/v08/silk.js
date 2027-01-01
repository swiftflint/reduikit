/* Red UI Kit preview: Silk. Same drawing as src/components/silk.blood, with a smoother WebGL2 version on top. */
(function () {
  'use strict';
  const { quad, sin, cos, mag, smooth, most, tint, blend, deep } = window.RED_ART;
  window.RED_ART.add('silk', {
    args: [{"label": "Sheen", "min": 0, "max": 1, "value": 0.8}, {"label": "Speed", "min": 0, "max": 1, "value": 0.5}],
    names: ["a", "b"], period: 5.0,
    field: (p) => p.spark,
    rate: (a, b) => 0.25 + b * 1.1,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * (0.46 + 0.2 * cos(t * 0.8)),
    draw: function (c, o) {
      const { h, p, a, q, mx, my } = o;
      for (let j = 0; j < 2; j++) { const g = j;
        let front = tint(j === 0, p.cool, p.accent);
        let back = tint(j === 0, blend(p.cool, p.on_accent, 0.55), blend(p.accent, p.on_accent, 0.84));
        for (let i = 0; i < 30; i++) { const f = i;
          let x0 = f * 14;
          let x1 = x0 + 14;
          let b0 = smooth(1 - mag(x0 - mx) / 130) * (my - h * 0.5) * 0.5;
          let b1 = smooth(1 - mag(x1 - mx) / 130) * (my - h * 0.5) * 0.5;
          let c0 = h * (0.34 + 0.24 * g) + 30 * sin(x0 * 0.012 + q * 0.8 + g * 2) + b0;
          let c1 = h * (0.34 + 0.24 * g) + 30 * sin(x1 * 0.012 + q * 0.8 + g * 2) + b1;
          let ph = x0 * 0.0125 - q * 0.7 + g * 1.9 + 0.5 * sin(x0 * 0.01 + q * 0.3);
          let ph1 = x1 * 0.0125 - q * 0.7 + g * 1.9 + 0.5 * sin(x1 * 0.01 + q * 0.3);
          let k0 = most(mag(cos(ph)), 0.05) * (40 + 20 * g);
          let k1 = most(mag(cos(ph1)), 0.05) * (40 + 20 * g);
          let shine = smooth(1 - mag(sin(ph + 0.5)) * 1.6) * a;
          let base = tint(cos(ph) > 0, front, back);
          quad(c, x0, c0 - k0, x1, c1 - k1, x1, c1 + k1, x0, c0 + k0, blend(blend(base, blend(front, deep(p), 0.45), 0.7 * mag(sin(ph))), p.on_accent, 0.4 * shine));
        }
      }
    },
    glsl: `vec4 ribbon(vec2 p, float g, vec3 front, vec3 back) {
  float bell = smooth1(1.0 - abs(p.x - uM.x) / 130.0);
  float y = 220.0 * (0.34 + 0.24 * g) + 30.0 * sin(p.x * 0.012 + uQ * 0.8 + g * 2.0) + bell * (uM.y - 110.0) * 0.5;
  y += 7.0 * sin(abs(p.x - uM.x) * 0.11 - uHit * 9.0) * exp(-uHit * 1.6);
  float ph = p.x * 0.0125 - uQ * 0.7 + g * 1.9 + 0.5 * sin(p.x * 0.01 + uQ * 0.3);
  float cs = cos(ph), hw = max(abs(cs), 0.05) * (40.0 + 20.0 * g);
  float v = (p.y - y) / hw, turn = ph + v * 0.75 * sign(cs);
  vec3 dark = mix(front, uDeep, 0.36);
  vec3 c = mix(cs > 0.0 ? front : back, dark, 0.78 * smoothstep(0.35, 1.0, abs(sin(turn))));
  float fold = 0.5 + 0.5 * sin(v * 9.0 + sin(p.x * 0.02 + uQ) * 2.5);
  c = mix(c, dark, 0.16 * fold * fold);
  c = mix(c, uOn, uA * 0.72 * pow(max(0.0, 1.0 - abs(sin(turn + 0.5))), 3.0));
  c *= 0.985 + 0.015 * sin(p.y * 4.0 + p.x);
  c = mix(c, mix(front, uOn, 0.6), 0.6 * smoothstep(1.4, 0.4, abs(hw - abs(p.y - y) - 2.4)));
  return vec4(c, aa(abs(p.y - y) - hw));
}
vec3 art(vec2 p) {
  vec3 c = mix(uSpark, uOn, 0.2 * smoothstep(220.0, 0.0, p.y));
  for (int i = 0; i < 2; i++) {
    float g = float(i);
    vec3 front = i == 0 ? uCool : uAccent, back = i == 0 ? mix(uCool, uOn, 0.55) : mix(uAccent, uOn, 0.84);
    float sh = ribbon(p - vec2(4.0, 13.0), g, front, back).a;
    c = mix(c, mix(c, uDeep, 0.3), sh * 0.55);
    vec4 k = ribbon(p, g, front, back);
    c = mix(c, k.rgb, k.a);
  }
  return c;
}`
  });
})();
