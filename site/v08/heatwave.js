/* Red UI Kit preview: Heatwave. Same drawing as src/components/heatwave.blood, with a smoother WebGL2 version on top. */
(function () {
  'use strict';
  const { line, quad, sin, sqrt, mix, smooth, blend, deep } = window.RED_ART;
  window.RED_ART.add('heatwave', {
    args: [{"label": "Heat", "min": 0, "max": 1, "value": 0.5}, {"label": "Bands", "int": true, "min": 4, "max": 10, "value": 7}],
    names: ["a", "n"], period: 5.0,
    field: (p) => p.spark,
    mx: (t, w, h, a, b) => w * (0.5 + 0.28 * sin(t * 0.6)), my: (t, w, h, a, b) => h * 0.46,
    draw: function (c, o) {
      const { t, w, h, p, a, n, nf, mx, hit } = o;
      {
        let x0 = w * 0.5 + (mx - w * 0.5) * 0.3;
        let y0 = h * 0.52;
        let surge = 1 + 2.4 * smooth(1 - hit / 1.6);
        for (let i = 0; i < n; i++) { const f = i;
          let r = mix(190, 52, f / (nf - 1)) + 2.5 * sin(t * 1.6 - f * 0.8);
          let ink = blend(blend(p.spark, p.on_accent, 0.35 * (1 - f / (nf - 1))), p.accent, f * f / ((nf - 1) * (nf - 1)));
          for (let j = 0; j < 20; j++) { const g = j;
            let y = (g + 0.5) * 10;
            let half = sqrt(r * r - (y - y0) * (y - y0));
            if (half > 1) {
              let off = a * surge * (1.5 + 11 * y / h) * sin(y * 0.085 - t * 2.6);
              line(c, x0 - half + off, y, x0 + half + off, y, 10.3, ink);
            }
          }
        }
      }
      {
        for (let j = 0; j < 2; j++) { const g = j;
          for (let i = 0; i < 14; i++) { const f = i;
            let xa = f * 30;
            let xb = xa + 30;
            let ya = h * (0.79 + 0.1 * g) + 12 * sin(xa * 0.0165 + 1 + g * 2.4);
            let yb = h * (0.79 + 0.1 * g) + 12 * sin(xb * 0.0165 + 1 + g * 2.4);
            quad(c, xa, ya, xb, yb, xb, h, xa, h, blend(p.accent, deep(p), 0.35 + 0.35 * g));
          }
        }
      }
    },
    glsl: `float dune(float x, float g) { return 220.0 * (0.79 + 0.1 * g) + 12.0 * sin(x * 0.0165 + 1.0 + g * 2.4); }
vec3 art(vec2 p) {
  float surge = 1.0 + 2.4 * smooth1(1.0 - uHit / 1.6);
  vec2 s = vec2(210.0 + (uM.x - 210.0) * 0.3, 114.4), o = p;
  float lens = smooth1(1.0 - distance(p, uM) / 80.0);
  o.x -= uA * surge * (1.5 + 11.0 * p.y / 220.0) * (sin(p.y * 0.085 - uT * 2.6) + 0.18 * sin(p.y * 0.19 - uT * 4.1));
  o.y += uA * (0.8 + 7.0 * lens) * sin(p.x * 0.05 + p.y * 0.04 - uT * 2.0);
  float d = distance(o, s), n = uB - 1.0;
  vec3 c = uSpark;
  for (int i = 0; i < 10; i++) {
    float f = float(i);
    if (f > n + 0.5) break;
    float r = mix(190.0, 52.0, f / n) + 2.5 * sin(uT * 1.6 - f * 0.8);
    vec3 ink = mix(mix(uSpark, uOn, 0.35 * (1.0 - f / n)), uAccent, f * f / (n * n));
    c = mix(c, mix(ink, uAccent, 0.16 * smoothstep(r - 16.0, r, d)), aa(d - r));
  }
  for (int i = 0; i < 2; i++) {
    float g = float(i), down = p.y - dune(p.x, g);
    vec3 ink = mix(uAccent, uDeep, 0.35 + 0.35 * g);
    c = mix(c, mix(ink, uAccent, 0.5 * exp(-max(down, 0.0) / 9.0)), aa(-down));
  }
  return c;
}`
  });
})();
