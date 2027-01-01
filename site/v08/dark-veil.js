/* Red UI Kit preview: Dark veil. Same drawing as src/components/dark_veil.blood, with a smoother WebGL2 version on top. */
(function () {
  'use strict';
  const { disc, quad, sin, mix, smooth, pick, fade, blend, deep } = window.RED_ART;
  window.RED_ART.add('dark_veil', {
    args: [{"label": "Sway", "min": 0, "max": 1, "value": 0.7}, {"label": "Speed", "min": 0, "max": 1, "value": 0.5}],
    names: ["a", "b"], period: 5.0,
    field: (p) => p.cool,
    rate: (a, b) => 0.3 + b * 1.3,
    mx: (t, w, h, a, b) => w * (0.5 + 0.1 * sin(t * 0.45)), my: (t, w, h, a, b) => h * 0.46,
    draw: function (c, o) {
      const { w, h, p, a, q, mx, hit } = o;
      {
        disc(c, w * 0.5, h * 0.52, 74, blend(p.cool, p.on_accent, 0.4));
        disc(c, w * 0.5, h * 0.52, 56, p.spark);
        disc(c, w * 0.5 - 14, h * 0.52 - 16, 15, blend(p.spark, p.on_accent, 0.4));
      }
      {
        for (let i = 0; i < 3; i++) { const f = i;
          let open = (34 - f * 2) * (1 + 0.12 * sin(q + f)) + f * 26 + 30 * smooth(1 - hit / 1.6);
          let hem = h * (0.88 + 0.07 * f);
          for (let j = 0; j < 14; j++) { const g = j;
            let right = g > 6.5;
            let m = pick(right, g - 7, g);
            let side = pick(right, 1, -1);
            let edge = pick(right, w - mx, mx) + 24;
            let u0 = m / 7;
            let u1 = (m + 1) / 7;
            let sway = (4 + 16 * a) * sin(q * 1.1 + f * 1.3 + 2.2);
            let t0 = mix(open * 0.42, edge, u0);
            let t1 = mix(open * 0.42, edge, u1);
            let b0 = mix(open * 1.5 + sway, edge, u0);
            let b1 = mix(open * 1.5 + sway, edge, u1);
            let tone = pick(j % 2 === 0, 0, 0.3) + 0.12 * f;
            quad(c, mx + side * t0, 0, mx + side * t1, 0, mx + side * b1, hem + 7 * sin(u1 * 21), mx + side * b0, hem + 7 * sin(u0 * 21), fade(blend(p.accent, deep(p), tone), 0.72));
          }
        }
      }
    },
    glsl: `vec3 art(vec2 p) {
  float m = distance(p, vec2(210.0, 114.4));
  vec3 c = mix(uCool, uOn, 0.45 * exp(-max(m - 56.0, 0.0) / 34.0));
  c = mix(c, uSpark, aa(m - 56.0));
  c = mix(c, mix(uSpark, uOn, 0.4), aa(distance(p, vec2(196.0, 98.0)) - 15.0));
  for (int i = 0; i < 3; i++) {
    float f = float(i), y = p.y / 220.0, side = p.x < uM.x ? -1.0 : 1.0, s = abs(p.x - uM.x);
    float open = (34.0 - f * 2.0) * (1.0 + 0.12 * sin(uQ + f)) + f * 26.0 + 30.0 * smooth1(1.0 - uHit / 1.6);
    float edge = (side > 0.0 ? 420.0 - uM.x : uM.x) + 24.0;
    float sway = (4.0 + 16.0 * uA) * sin(uQ * 1.1 + f * 1.3 + y * 2.2);
    float gap = mix(open * 0.42, open * 1.5 + sway, y * y);
    float u = (s - gap) / max(edge - gap, 1.0);
    float bend = u * 7.0 + 0.22 * uA * sin(y * 5.0 + uQ * 1.3 + u * 6.0) + f * 0.35;
    float pleat = 0.5 + 0.5 * sin(bend * 6.2831853);
    float hem = 220.0 * (0.88 + 0.07 * f) + 5.0 * sin(bend * 6.2831853 - 0.9);
    float trim = clamp(smoothstep(7.0, 5.0, hem - p.y) + smoothstep(5.0, 3.5, s - gap), 0.0, 1.0);
    vec3 cloth = mix(mix(uAccent, uOn, 0.1 * pow(pleat, 6.0)), mix(uAccent, uDeep, 0.55), smoothstep(0.75, 0.0, pleat) * 0.8 + 0.1 * f);
    cloth = mix(cloth, uSpark, 0.5 * trim * step(1.5, f));
    c = mix(c, cloth, aa(gap - s) * aa(p.y - hem) * mix(0.6 + 0.3 * (1.0 - pleat), 0.97, trim));
  }
  return c;
}`
  });
})();
