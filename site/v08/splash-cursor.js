/* Red UI Kit preview: Splash cursor. Same drawing as src/components/splash_cursor.blood. */
(function () {
  'use strict';
  const { TAU, rnd, disc, tri, sin, cos, floor, fract, mix, sat, smooth, tint, blend } = window.RED_ART;
  // One splat. `k` runs from 0 when it lands to 1 when it has dried away.
  function splash_cursor_splat(c, x, y, r, k, seed, swirl, ink, glint) {
    let pop = smooth(k * 5) * (1 + 0.16 * sin(sat(k * 3) * 9) * (1 - sat(k * 3)));
    let gone = 1 - smooth((k - 0.7) / 0.3);
    let size = r * pop * gone;
    if (size > 0.4) {
      disc(c, x, y, size, ink);
      for (let i = 0; i < 9; i++) { const f = i;
        let a0 = seed + f * TAU / 9 + 0.3 * sin(seed * 5 + f * 3);
        let long = size * (1.3 + 0.75 * rnd(seed * 3 + f * 7.1));
        let a1 = a0 + swirl * 0.5;
        let ex = x + cos(a1) * long;
        let ey = y + sin(a1) * long;
        let tip = size * (0.1 + 0.12 * rnd(seed + f * 2.7));
        tri(c, x + cos(a0 - 0.34) * size * 0.9, y + sin(a0 - 0.34) * size * 0.9, x + cos(a0 + 0.34) * size * 0.9, y + sin(a0 + 0.34) * size * 0.9, ex, ey, ink);
        disc(c, mix(x, ex, 0.97), mix(y, ey, 0.97), tip, ink);
        let fly = r * (1.5 + 1.5 * rnd(seed + f * 4.9)) * smooth(k * 3.2);
        let a2 = a0 + 0.3 + swirl * 1.1 * smooth(k * 2);
        disc(c, x + cos(a2) * fly, y + sin(a2) * fly, tip * 0.8, ink);
      }
      disc(c, x - size * 0.34, y - size * 0.38, size * 0.17, blend(ink, glint, 0.75));
    }
  }
  window.RED_ART.add('splash_cursor', {
    args: [{"label": "Swirl", "min": 0, "max": 1, "value": 0.8}, {"label": "Size", "min": 0, "max": 1, "value": 0.5}],
    names: ["a", "b"], period: 5.0,
    field: (p) => p.spark,
    mx: (t, w, h, a, b) => w * 0.5, my: (t, w, h, a, b) => h * 0.46,
    draw: function (c, o) {
      const { t, w, h, p, a, b } = o;
      for (let i = 0; i < 4; i++) { const f = i;
        let beat = t * 0.3 + f * 0.25;
        let seed = floor(beat) * 1.7 + f * 2.3;
        let x = w * (0.16 + 0.68 * rnd(seed * 3.3 + 1));
        let y = h * (0.24 + 0.52 * rnd(seed * 5.9 + 2));
        splash_cursor_splat(c, x, y, 15 + 25 * b, fract(beat), seed, a, tint(i % 3 === 0, p.accent, tint(i % 3 === 1, p.on_accent, p.cool)), p.on_accent);
      }
      for (let i = 0; i < 14; i++) { const f = i;
        let z = t - f * 0.07;
        disc(c, w * (0.5 + 0.28 * sin(z * 0.9)), h * (0.48 + 0.26 * cos(z * 1.3)), (4 + 8 * b) * (1 - f / 14), p.accent);
      }
    },
    // Without a pointer this draws the same loop as the Blood component. Once the pointer
    // arrives, splats follow it instead.
    move: function (s, x, y) {
      const l = s.last || (s.last = { x: x, y: y }), d = Math.hypot(x - l.x, y - l.y);
      (s.trail || (s.trail = [])).push({ x: x, y: y, at: s.t });
      if (s.trail.length > 40) s.trail.shift();
      if (d > 70) { s.last = { x: x, y: y }; this.land(s, x, y, 0.45); }
    },
    land: function (s, x, y, size) {
      const l = s.splats || (s.splats = []); s.count = (s.count || 0) + 1;
      l.push({ x: x, y: y, at: s.t, size: size, no: s.count }); if (l.length > 24) l.shift();
    },
    click: function (s, x, y) { this.land(s, x, y, 1.35); },
    live: function (c, s) {
      if (!s.splats && !s.trail) return false;
      const p = s.p, inks = [p.accent, p.on_accent, p.cool];
      s.splats = (s.splats || []).filter((e) => s.t - e.at < 3.2); s.trail = (s.trail || []).filter((e) => s.t - e.at < 0.8);
      if (!s.splats.length && !s.trail.length) { s.splats = s.trail = s.last = null; return false; }
      s.splats.forEach((e) => splash_cursor_splat(c, e.x, e.y, (15 + 25 * s.b) * e.size, (s.t - e.at) / 3.2, e.no * 1.7, s.a, inks[e.no % 3], p.on_accent));
      s.trail.forEach((e) => disc(c, e.x, e.y, (4 + 8 * s.b) * (1 - (s.t - e.at) / 0.8), p.accent));
      return true;
    },
  });
})();
