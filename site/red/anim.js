/* Red UI Kit: animated previews. Generated from the same drawing code as src/components/<name>.blood. */
(function () {
  'use strict';
  const TAU = 6.2831853, sin = Math.sin, cos = Math.cos, floor = Math.floor;
  const sqrt = (x) => Math.sqrt(Math.max(x, 0)), fract = (x) => x - floor(x), mag = Math.abs, mix = (a, b, t) => a + (b - a) * t;
  const sat = (x) => Math.max(0, Math.min(1, x)), smooth = (x) => { const k = sat(x); return k * k * (3 - 2 * k); }, least = Math.min, most = Math.max;
  const pick = (o, a, b) => o ? a : b, tint = pick, val = (v, i) => sat(v[i] || 0);
  const fade = (c, a) => [c[0], c[1], c[2], sat(a)], blend = (a, b, t) => { t = sat(t); return [0, 1, 2, 3].map((i) => a[i] + (b[i] - a[i]) * t); };
  const deep = (p) => p.bg[0] + p.bg[1] + p.bg[2] < p.text[0] + p.text[1] + p.text[2] ? p.bg : p.text;
  const css = (c) => 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + c[3] + ')';
  function line(c, a, b, x, y, w, k) { c.strokeStyle = css(k); c.lineWidth = w; c.beginPath(); c.moveTo(a, b); c.lineTo(x, y); c.stroke(); }
  function arc(c, x, y, r, a, b, w, k) { c.strokeStyle = css(k); c.lineWidth = w; c.beginPath(); c.arc(x, y, Math.max(r, .1), a, b); c.stroke(); }
  function disc(c, x, y, r, k) { c.fillStyle = css(k); c.beginPath(); c.arc(x, y, Math.max(r, .1), 0, TAU); c.fill(); }
  function poly(c, k, p) { c.fillStyle = c.strokeStyle = css(k); c.lineWidth = k[3] < 1 ? 0.01 : .6; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); c.stroke(); }
  function tri(c, a, b, d, e, f, g, k) { poly(c, k, [a, b, d, e, f, g]); }
  function quad(c, a, b, d, e, f, g, h, i, k) { poly(c, k, [a, b, d, e, f, g, h, i]); }
  function drop(c, x, y, r, k) { c.fillStyle = css(k); c.beginPath(); c.arc(x, y, Math.max(r, .1), -TAU / 12, TAU * 7 / 12); c.lineTo(x, y - r * 2); c.closePath(); c.fill(); }
  function cube(c, x, y, s, yaw, pitch, ink, light, dark) {
    const cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch);
    for (let f = 0; f < 6; f++) {
      const d = f % 2 ? -1 : 1, ax = f >> 1, n = [0, 0, 0]; n[ax] = d; const nz = n[2] * cy - n[0] * sy, depth = nz * cp + n[1] * sp; if (depth <= .001) continue;
      const q = []; for (let i = 0; i < 4; i++) { const a = i === 0 || i === 3 ? -1 : 1, b = i < 2 ? -1 : 1, X = n[0] + (ax ? a : 0), Y = n[1] + (ax ? 0 : a) + (ax === 2 ? b : 0), Z = n[2] + (ax === 2 ? 0 : b), rz = Z * cy - X * sy; q.push(x + (X * cy + Z * sy) * s, y + (Y * cp - rz * sp) * s); }
      const lift = n[1] * cp - nz * sp; poly(c, lift < -.2 ? blend(ink, light, -lift * .32) : blend(ink, dark, (1 - depth) * .6), q);
    }
  }
  const SET = {}; function add(name, w, h, args, draw) { SET[name] = { w, h, args, draw }; }
  const NAMES = ['bg', 'surface', 'raised', 'selected', 'border', 'text', 'muted', 'accent', 'on_accent', 'accent_ink', 'ok', 'spark', 'cool'];
  let pal = null; const live = new Set(); let raf = 0;
  function colors() { const s = getComputedStyle(document.documentElement), o = {}; NAMES.forEach((n) => { const h = s.getPropertyValue('--' + n.replace('_', '-')).trim().replace('#', ''); o[n] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) || 0).concat(1); }); return o; }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function paint(o, now) { const s = o.s, c = o.c; c.setTransform(o.k, 0, 0, o.k, 0, 0); c.clearRect(0, 0, s.w, s.h); s.draw.apply(null, [c, calm ? 1.4 : (now - o.t0) / 1000, s.w, s.h, pal].concat(o.args)); }
  function loop(now) { raf = live.size ? requestAnimationFrame(loop) : 0; live.forEach((o) => { if (o.seen) paint(o, now); }); }
  /* Draw component `name` into canvas `el`. Returns a handle: args, restart(), stop(). */
  function run(el, name) {
    const s = SET[name], k = Math.min(2, window.devicePixelRatio || 1) * 1.25; el.width = s.w * k; el.height = s.h * k; el.style.aspectRatio = s.w + '/' + s.h;
    const o = { s, k, c: el.getContext('2d'), args: s.args.slice(), t0: performance.now(), seen: true }; pal = pal || colors();
    const io = new IntersectionObserver((e) => { o.seen = e[e.length - 1].isIntersecting; }); io.observe(el); paint(o, o.t0);
    if (!calm) { live.add(o); if (!raf) raf = requestAnimationFrame(loop); }
    return { args: o.args, draw: () => paint(o, performance.now()), restart: () => { o.t0 = performance.now(); }, stop: () => { live.delete(o); io.disconnect(); } };
  }
  new MutationObserver(() => { pal = colors(); if (calm) live.forEach((o) => paint(o, 0)); }).observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] });
  add('drop_loader', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      let u = fract(t * 0.7)
      let fall = smooth((u - 0.25) / 0.35)
      let y = mix(h * 0.3, h * 0.74, fall * fall)
      if (u < 0.6) { drop(c, x0, y, w * 0.075 * smooth(u / 0.22), p.accent); }
      for (let i = 0; i < 3; i++) { const f = i;
      let k = sat((u - 0.56 - f * 0.1) / 0.34)
      if (k > 0.0) { arc(c, x0, h * 0.78, w * 0.34 * k, 0.0, TAU, 3.0 * (1.0 - k) + 0.5, fade(p.accent, 1.0 - k)); }
      }
    });
  add('orbit_loader', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 3; i++) { const f = i;
      let b = f * TAU / 3.0 + 0.5
      for (let j = 0; j < 18; j++) { const g = j;
      let a = t * (2.6 + f * 0.3) - g * 0.09 + f * 2.0
      let ex = cos(a) * w * 0.38
      let ey = sin(a) * w * 0.14
      disc(c, x0 + ex * cos(b) - ey * sin(b), y0 + ex * sin(b) + ey * cos(b), w * 0.042 * (1.0 - g / 20.0), fade(tint(i == 1, p.spark, p.accent), 1.0 - g / 18.0))
      }
      }
      disc(c, x0, y0, w * (0.05 + 0.012 * sin(t * 4.0)), p.text)
    });
  add('wave_bars', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 9; i++) { const f = i;
      let k = 0.5 + 0.5 * sin(t * 4.2 - f * 0.62)
      let bh = h * (0.14 + 0.6 * k * k)
      let x = w * (0.1 + 0.1 * f)
      line(c, x, y0 - bh * 0.5, x, y0 + bh * 0.5, w * 0.055, blend(p.accent, p.spark, k * 0.55))
      }
    });
  add('cube_loader', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      let u = t * 0.8
      let n = floor(u)
      let e = smooth(fract(u) * 1.35)
      let hop = sin(e * 3.1415927) * h * 0.1
      line(c, x0 - w * 0.2, h * 0.86, x0 + w * 0.2, h * 0.86, h * 0.035, fade(p.text, 0.16 - hop / h))
      cube(c, x0, y0 - hop, w * 0.19, (n + e) * 1.5707963 + 0.7853982, -0.62, p.accent, p.on_accent, deep(p))
    });
  add('infinity_loader', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 60; i++) { const f = i;
      let a = f * TAU / 60.0
      let b = (f + 1.0) * TAU / 60.0
      line(c, x0 + sin(a) * w * 0.4, y0 + sin(a * 2.0) * h * 0.18, x0 + sin(b) * w * 0.4, y0 + sin(b * 2.0) * h * 0.18, w * 0.05, p.selected)
      }
      for (let i = 0; i < 26; i++) { const f = i;
      let a = t * 2.4 - f * 0.055
      let b = a - 0.06
      line(c, x0 + sin(a) * w * 0.4, y0 + sin(a * 2.0) * h * 0.18, x0 + sin(b) * w * 0.4, y0 + sin(b * 2.0) * h * 0.18, w * 0.05, fade(p.accent, 1.0 - f / 26.0))
      }
      disc(c, x0 + sin(t * 2.4) * w * 0.4, y0 + sin(t * 4.8) * h * 0.18, w * 0.04, p.spark)
    });
  add('hourglass', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      let u = fract(t * 0.25)
      let k = sat(u / 0.82)
      let r = smooth((u - 0.84) / 0.16) * 3.1415927
      let s = w * 0.28
      let q = s * 1.25
      let m = sqrt(1.0 - k)
      let z = sqrt(k)
      let cr = cos(r)
      let sr = sin(r)
      tri(c, x0 - s * m * cr + q * m * sr, y0 - s * m * sr - q * m * cr, x0 + s * m * cr + q * m * sr, y0 + s * m * sr - q * m * cr, x0, y0, p.accent)
      let b = q * (1.0 - z * 0.72)
      let bw = s * (1.0 - z * 0.72)
      if (k > 0.02) { quad(c, x0 - bw * cr - b * sr, y0 - bw * sr + b * cr, x0 + bw * cr - b * sr, y0 + bw * sr + b * cr, x0 + s * cr - q * sr, y0 + s * sr + q * cr, x0 - s * cr - q * sr, y0 - s * sr + q * cr, p.accent); }
      if (u < 0.8) { disc(c, x0, y0 + b * fract(t * 2.0), w * 0.018, p.accent); }
      line(c, x0 - s * cr + q * sr, y0 - s * sr - q * cr, x0 + s * cr + q * sr, y0 + s * sr - q * cr, 5.0, p.text)
      line(c, x0 - s * cr - q * sr, y0 - s * sr + q * cr, x0 + s * cr - q * sr, y0 + s * sr + q * cr, 5.0, p.text)
      line(c, x0 - s * cr + q * sr, y0 - s * sr - q * cr, x0 + s * cr - q * sr, y0 + s * sr + q * cr, 2.0, p.muted)
      line(c, x0 + s * cr + q * sr, y0 + s * sr - q * cr, x0 - s * cr - q * sr, y0 - s * sr + q * cr, 2.0, p.muted)
    });
  add('grid_ripple', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 7; i++) { const f = i;
      for (let j = 0; j < 7; j++) { const g = j;
      let x = f - 3.0
      let y = g - 3.0
      let k = 0.5 + 0.5 * sin(t * 4.0 - sqrt(x * x + y * y) * 1.25)
      let s = w * (0.018 + 0.036 * k)
      line(c, x0 + x * w * 0.125 - s, y0 + y * h * 0.125, x0 + x * w * 0.125 + s, y0 + y * h * 0.125, s * 2.0, blend(p.selected, p.accent, k))
      }
      }
    });
  add('clock_sweep', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 12; i++) { const f = i;
      let a = f * TAU / 12.0
      let k = fract(t * 0.8 - f / 12.0)
      line(c, x0 + cos(a) * w * 0.24, y0 + sin(a) * w * 0.24, x0 + cos(a) * w * (0.4 - 0.06 * k), y0 + sin(a) * w * (0.4 - 0.06 * k), w * 0.045, blend(p.accent, p.selected, k * 1.25))
      }
      let a = t * 0.8 * TAU
      line(c, x0, y0, x0 + cos(a) * w * 0.17, y0 + sin(a) * w * 0.17, w * 0.025, p.text)
      disc(c, x0, y0, w * 0.03, p.text)
    });
  add('drop_chain', 240, 110, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 5; i++) { const f = i;
      let k = smooth(1.0 - mag(fract(t * 0.55) * 7.0 - 1.0 - f))
      drop(c, w * (0.14 + 0.18 * f), y0 - k * h * 0.16, w * (0.042 + 0.02 * k), blend(p.selected, p.accent, 0.25 + k))
      }
    });
  add('wire_globe', 240, 240, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      let r = w * 0.4
      disc(c, x0, y0, r, p.surface)
      for (let i = 0; i < 7; i++) { const f = i;
      let la = (f - 3.0) * 0.42
      for (let j = 0; j < 16; j++) { const g = j;
      let a = g * TAU / 16.0 + t * 0.5
      let b = a + TAU / 16.0
      let k = sin((a + b) * 0.5) * cos(la)
      if (k > 0.0) { line(c, x0 + cos(a) * cos(la) * r, y0 + sin(la) * r, x0 + cos(b) * cos(la) * r, y0 + sin(la) * r, 1.4, fade(p.accent_ink, 0.15 + k * 0.6)); }
      }
      }
      for (let i = 0; i < 10; i++) { const f = i;
      let a = f * TAU / 10.0 + t * 0.5
      if (sin(a) > 0.0) {
      for (let j = 0; j < 8; j++) { const g = j;
      let u = (g - 4.0) * 0.3926991
      let q = u + 0.3926991
      line(c, x0 + cos(a) * cos(u) * r, y0 + sin(u) * r, x0 + cos(a) * cos(q) * r, y0 + sin(q) * r, 1.4, fade(p.accent_ink, 0.15 + sin(a) * 0.5))
      }
      }
      }
      for (let i = 0; i < 9; i++) { const f = i;
      let a = f * 2.4 + t * 0.5
      let la = sin(f * 5.1) * 0.9
      if (sin(a) > 0.1) { disc(c, x0 + cos(a) * cos(la) * r, y0 + sin(la) * r, w * (0.014 + 0.006 * sin(t * 3.0 + f)), tint(i % 3 == 0, p.spark, p.accent)); }
      }
      arc(c, x0, y0, r, 0.0, TAU, 2.0, p.accent)
    });
  add('spin_cube', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 40; i++) { const f = i;
      let a = f * TAU / 40.0
      let b = a + TAU / 40.0
      tri(c, x0, y0, x0 + cos(a) * w * 0.44, y0 + sin(a) * w * 0.44, x0 + cos(b) * w * 0.44, y0 + sin(b) * w * 0.44, p.selected)
      }
      cube(c, x0, y0, w * 0.18, t * 0.9, -0.5 + 0.18 * sin(t * 0.7), p.accent, p.on_accent, deep(p))
    });
  add('cube_stack', 240, 240, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 3; i++) { const f = i;
      for (let j = 0; j < 3; j++) { const g = j;
      let k = 0.5 + 0.5 * sin(t * 2.0 - (f + g) * 0.8)
      cube(c, x0 + (f - g) * w * 0.155, y0 + (f + g - 2.0) * h * 0.078 - k * h * 0.16 + h * 0.06, w * 0.1, 0.7853982, -0.5235988, blend(p.accent, p.spark, k * 0.5), p.on_accent, deep(p))
      }
      }
    });
  add('dna_helix', 170, 260, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 26; i++) { const f = i;
      let a = f * 0.42 + t * 1.6
      let y = h * (0.06 + 0.0352 * f)
      let z = sin(a)
      let x = cos(a) * w * 0.28
      if (i % 2 == 0) { line(c, x0 - x, y, x0 + x, y, 2.0, p.border); }
      disc(c, x0 + x, y, w * (0.03 + 0.014 * z), blend(p.selected, p.accent, 0.6 + z * 0.4))
      disc(c, x0 - x, y, w * (0.03 - 0.014 * z), blend(p.selected, p.spark, 0.6 - z * 0.4))
      }
    });
  add('gyro_rings', 220, 220, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 3; i++) { const f = i;
      let r = w * (0.42 - f * 0.1)
      let s = t * (0.9 + f * 0.35) + f
      let b = f * 1.1 + t * 0.2
      for (let j = 0; j < 40; j++) { const g = j;
      let a = g * TAU / 40.0
      let q = a + TAU / 40.0
      let z = sin(a) * sin(s)
      line(c, x0 + cos(a) * r * cos(b) - sin(a) * cos(s) * r * sin(b), y0 + cos(a) * r * sin(b) + sin(a) * cos(s) * r * cos(b), x0 + cos(q) * r * cos(b) - sin(q) * cos(s) * r * sin(b), y0 + cos(q) * r * sin(b) + sin(q) * cos(s) * r * cos(b), 3.5 + z * 2.0, blend(p.selected, tint(i == 1, p.spark, p.accent), 0.65 + z * 0.35))
      }
      }
      disc(c, x0, y0, w * 0.07, p.accent)
      disc(c, x0 - w * 0.02, y0 - w * 0.02, w * 0.018, p.on_accent)
    });
  add('gem_spin', 200, 200, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 8; i++) { const f = i;
      let a = f * TAU / 8.0 + t * 0.8
      let b = a + TAU / 8.0
      let z = sin((a + b) * 0.5)
      if (z > -0.05) {
      let r = w * 0.34
      let xa = x0 + cos(a) * r
      let ya = y0 - h * 0.1 + sin(a) * r * 0.22
      let xb = x0 + cos(b) * r
      let yb = y0 - h * 0.1 + sin(b) * r * 0.22
      let k = 0.5 + 0.5 * cos((a + b) * 0.5 - 0.9)
      tri(c, xa, ya, xb, yb, x0, y0 + h * 0.36, blend(blend(p.accent, deep(p), 0.45), p.accent, k))
      }
      }
      for (let i = 0; i < 8; i++) { const f = i;
      let a = f * TAU / 8.0 + t * 0.8
      let b = a + TAU / 8.0
      let r = w * 0.34
      let s = w * 0.18
      let k = 0.5 + 0.5 * cos((a + b) * 0.5 - 2.2)
      quad(c, x0 + cos(a) * r, y0 - h * 0.1 + sin(a) * r * 0.22, x0 + cos(b) * r, y0 - h * 0.1 + sin(b) * r * 0.22, x0 + cos(b) * s, y0 - h * 0.24 + sin(b) * s * 0.22, x0 + cos(a) * s, y0 - h * 0.24 + sin(a) * s * 0.22, blend(p.accent, p.on_accent, k * k * 0.75))
      tri(c, x0 + cos(a) * s, y0 - h * 0.24 + sin(a) * s * 0.22, x0 + cos(b) * s, y0 - h * 0.24 + sin(b) * s * 0.22, x0, y0 - h * 0.24, blend(p.accent, p.on_accent, 0.35))
      }
    });
  add('coin_flip', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      let a = t * 2.4
      let k = mag(cos(a))
      let r = w * 0.3
      let e = sin(a) * w * 0.05
      for (let i = 0; i < 32; i++) { const f = i;
      let q = f * TAU / 32.0
      let z = q + TAU / 32.0
      quad(c, x0 + cos(q) * r, y0 + sin(q) * r * k - e, x0 + cos(z) * r, y0 + sin(z) * r * k - e, x0 + cos(z) * r, y0 + sin(z) * r * k + e, x0 + cos(q) * r, y0 + sin(q) * r * k + e, blend(p.accent, deep(p), 0.5))
      }
      for (let i = 0; i < 32; i++) { const f = i;
      let q = f * TAU / 32.0
      let z = q + TAU / 32.0
      let s = pick(cos(a) * sin(a) > 0.0, -e, e)
      tri(c, x0, y0 + s, x0 + cos(q) * r, y0 + sin(q) * r * k + s, x0 + cos(z) * r, y0 + sin(z) * r * k + s, blend(p.accent, p.spark, 0.35 + k * 0.4))
      }
    });
  add('ring_tunnel', 260, 260, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 14; i++) { const f = i;
      let z = fract(f / 14.0 + t * 0.16)
      let s = z * z
      arc(c, x0 + sin(t * 0.8 + z * 3.0) * w * 0.1 * (1.0 - z), y0 + cos(t * 0.6 + z * 3.0) * h * 0.1 * (1.0 - z), w * 0.56 * s + 2.0, 0.0, TAU, 1.0 + s * 12.0, fade(tint(i % 4 == 0, p.spark, p.accent), smooth(z * 3.0) * smooth((1.0 - z) * 5.0)))
      }
    });
  add('solar_orbit', 300, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 4; i++) { const f = i;
      let r = w * (0.17 + f * 0.085)
      for (let j = 0; j < 32; j++) { const g = j; let a = g * TAU / 32.0
      line(c, x0 + cos(a) * r, y0 + sin(a) * r * 0.34, x0 + cos(a + 0.1963495) * r, y0 + sin(a + 0.1963495) * r * 0.34, 1.0, p.border); }
      let a = t * (1.5 - f * 0.27) + f * 1.7
      if (sin(a) < 0.0) { disc(c, x0 + cos(a) * r, y0 + sin(a) * r * 0.34, w * (0.016 + 0.004 * f), tint(i % 2 == 0, p.cool, p.spark)); }
      }
      disc(c, x0, y0, w * (0.1 + 0.004 * sin(t * 3.0)), p.accent)
      disc(c, x0 - w * 0.03, y0 - w * 0.03, w * 0.025, fade(p.on_accent, 0.7))
      for (let i = 0; i < 4; i++) { const f = i;
      let r = w * (0.17 + f * 0.085)
      let a = t * (1.5 - f * 0.27) + f * 1.7
      if (sin(a) >= 0.0) { disc(c, x0 + cos(a) * r, y0 + sin(a) * r * 0.34, w * (0.024 + 0.006 * f), tint(i % 2 == 0, p.cool, p.spark)); }
      }
    });
  add('card_spin', 320, 220, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 3; i++) { const f = i;
      for (let j = 0; j < 6; j++) { const g = j;
      let a = g * TAU / 6.0 + t * 0.7
      let z = cos(a)
      let lo = f * 0.67 - 1.01
      if (z >= lo && z < lo + 0.67) {
      let s = 0.62 + 0.3 * (z + 1.0) * 0.5
      let cx = x0 + sin(a) * w * 0.3
      let hw = w * 0.11 * s * mag(z) + 1.0
      let hh = h * 0.3 * s
      let sk = sin(a) * h * 0.05 * s * pick(z > 0.0, 1.0, -1.0)
      let ink = blend(blend(p.accent, deep(p), 0.62), tint(j % 2 == 0, p.accent, p.spark), (z + 1.0) * 0.5)
      quad(c, cx - hw, y0 - hh - sk, cx + hw, y0 - hh + sk, cx + hw, y0 + hh - sk, cx - hw, y0 + hh + sk, ink)
      }
      }
      }
    });
  add('donut_chart', 200, 200, [[.42,.26,.2,.12]], function (c, t, w, h, p, values) {
      const x0 = w / 2, y0 = h / 2, n = values.length;
      let sum = 0.0001
      for (let i = 0; i < n; i++) { const f = i; sum = sum + val(values, i); }
      let a = -1.5707963
      let k = smooth(t / 1.1)
      for (let i = 0; i < n; i++) { const f = i;
      let s = val(values, i) / sum * TAU * k
      arc(c, x0, y0, w * 0.34, a + 0.02, a + most(s - 0.02, 0.021), w * 0.16, tint(i % 4 == 0, p.accent, tint(i % 4 == 1, p.spark, tint(i % 4 == 2, p.cool, p.ok))))
      a = a + s
      }
    });
  add('radial_bars', 220, 220, [[.92,.74,.58,.4,.66]], function (c, t, w, h, p, values) {
      const x0 = w / 2, y0 = h / 2, n = values.length;
      for (let i = 0; i < n; i++) { const f = i;
      let r = w * (0.44 - f * 0.07)
      let k = val(values, i) * smooth((t - f * 0.12) / 1.0)
      arc(c, x0, y0, r, -1.5707963, 3.1415927, w * 0.048, p.selected)
      if (k > 0.0) { arc(c, x0, y0, r, -1.5707963, -1.5707963 + 4.712389 * k, w * 0.048, tint(i % 2 == 0, p.accent, p.spark)); }
      }
    });
  add('needle_gauge', 240, 170, [.72], function (c, t, w, h, p, value) {
      const x0 = w / 2, y0 = h / 2;
      let y = h * 0.72
      for (let i = 0; i < 25; i++) { const f = i;
      let a = 3.1415927 + f * 3.1415927 / 24.0
      let on = f / 24.0 <= value
      line(c, x0 + cos(a) * w * 0.36, y + sin(a) * w * 0.36, x0 + cos(a) * w * 0.44, y + sin(a) * w * 0.44, 4.0, tint(on, blend(p.ok, p.accent, f / 24.0), p.selected))
      }
      let s = value * smooth(t * 1.6) + 0.05 * sin(t * 11.0) * smooth(1.0 - t * 0.55)
      let a = 3.1415927 * (1.0 + sat(s))
      tri(c, x0 + cos(a) * w * 0.32, y + sin(a) * w * 0.32, x0 - sin(a) * w * 0.025, y + cos(a) * w * 0.025, x0 + sin(a) * w * 0.025, y - cos(a) * w * 0.025, p.text)
      disc(c, x0, y, w * 0.045, p.accent)
    });
  add('pulse_line', 360, 140, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 90; i++) { const f = i;
      let x = f / 90.0
      let q = fract(x * 2.2 - t * 0.45)
      let r = fract((f + 1.0) / 90.0 * 2.2 - t * 0.45)
      let ya = smooth(1.0 - mag(q - 0.42) * 26.0) * -0.62 + smooth(1.0 - mag(q - 0.47) * 26.0) * 0.34 + smooth(1.0 - mag(q - 0.65) * 12.0) * -0.13
      let yb = smooth(1.0 - mag(r - 0.42) * 26.0) * -0.62 + smooth(1.0 - mag(r - 0.47) * 26.0) * 0.34 + smooth(1.0 - mag(r - 0.65) * 12.0) * -0.13
      line(c, x * w, h * 0.62 + ya * h * 0.75, (f + 1.0) / 90.0 * w, h * 0.62 + yb * h * 0.75, 3.0, fade(p.accent, 0.12 + 0.88 * x))
      }
    });
  add('live_signal', 360, 150, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 3; i++) { const f = i;
      for (let j = 0; j < 60; j++) { const g = j;
      let x = g / 60.0
      let z = (g + 1.0) / 60.0
      let e = sin(x * 3.1415927)
      let q = sin(z * 3.1415927)
      line(c, x * w, y0 + sin(x * (7.0 + f * 2.5) + t * (2.2 - f * 0.6) + f) * e * h * (0.38 - f * 0.08), z * w, y0 + sin(z * (7.0 + f * 2.5) + t * (2.2 - f * 0.6) + f) * q * h * (0.38 - f * 0.08), 4.0 - f, tint(i == 0, p.accent, tint(i == 1, p.spark, p.cool)))
      }
      }
    });
  add('candle_chart', 360, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 18; i++) { const f = i;
      let a = 0.5 + 0.2 * sin(f * 0.55) + 0.1 * sin(f * 1.9)
      let b = 0.5 + 0.2 * sin(f * 0.55 + 0.55) + 0.1 * sin(f * 1.9 + 1.9)
      let k = smooth((t - f * 0.05) / 0.5)
      let m = (a + b) * 0.5
      let x = w * (f + 0.5) / 18.0
      let ink = tint(b < a, p.ok, p.accent)
      line(c, x, h * (m - 0.17 * k), x, h * (m + 0.15 * k), 1.5, ink)
      line(c, x, h * (m - (mag(a - b) * 0.5 + 0.02) * k), x, h * (m + (mag(a - b) * 0.5 + 0.02) * k), w * 0.034, ink)
      }
    });
  add('stream_chart', 360, 200, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 3; i++) { const f = i;
      for (let j = 0; j < 20; j++) { const g = j;
      let x = g / 20.0
      let z = (g + 1.0) / 20.0
      let ta = 0.13 + 0.06 * sin(x * 5.0 + t + f * 2.0)
      let tb = 0.13 + 0.06 * sin(z * 5.0 + t + f * 2.0)
      let ca = 0.5 + (f - 1.0) * 0.25 + 0.06 * sin(x * 4.0 + t * 0.7)
      let cb = 0.5 + (f - 1.0) * 0.25 + 0.06 * sin(z * 4.0 + t * 0.7)
      quad(c, x * w, h * (ca - ta), z * w, h * (cb - tb), z * w, h * (cb + tb), x * w, h * (ca + ta), tint(i == 0, p.accent, tint(i == 1, p.spark, p.cool)))
      }
      }
    });
  add('blood_rain', 420, 240, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 26; i++) { const f = i;
      let s = fract(sin(f * 12.99) * 437.5)
      let x = fract(sin(f * 78.2) * 957.3) * w
      let u = fract(t * (0.22 + 0.3 * s) + fract(f * 0.618))
      let r = 2.5 + s * 5.5
      if (u < 0.8) { drop(c, x, u / 0.8 * (h * 1.05) - r, r, fade(p.accent, 0.35 + s * 0.65)); }
      if (u >= 0.8) { arc(c, x, h * (0.94 - 0.1 * s), (u - 0.8) * 5.0 * r * 4.0, 0.0, TAU, 1.5, fade(p.accent, (1.0 - u) * 5.0 * s)); }
      }
    });
  add('star_warp', 420, 240, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 90; i++) { const f = i;
      let a = fract(sin(f * 12.99) * 437.5) * TAU
      let u = fract(fract(f * 0.618) + t * 0.3)
      let r = u * u * w * 0.62
      let q = r + 2.0 + u * u * w * 0.09
      line(c, x0 + cos(a) * r, y0 + sin(a) * r, x0 + cos(a) * q, y0 + sin(a) * q, 0.8 + u * 2.4, fade(tint(i % 5 == 0, p.spark, tint(i % 3 == 0, p.accent, p.text)), smooth(u * 2.5)))
      }
    });
  add('wave_floor', 420, 240, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 11; i++) { const f = i;
      let z = f / 10.0
      let y = h * (0.28 + 0.66 * z * z)
      let s = 0.45 + z * 0.95
      for (let j = 0; j < 20; j++) { const g = j;
      let xa = (g / 20.0 - 0.5) * 2.0
      let xb = ((g + 1.0) / 20.0 - 0.5) * 2.0
      line(c, x0 + xa * w * 0.6 * s, y + sin(xa * 5.0 + t * 1.6 + f * 0.8) * h * 0.06 * s, x0 + xb * w * 0.6 * s, y + sin(xb * 5.0 + t * 1.6 + f * 0.8) * h * 0.06 * s, 1.0 + z * 2.0, fade(blend(p.spark, p.accent, z * 1.6), 0.25 + z * 0.75))
      }
      }
    });
  add('ember_rise', 420, 240, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 60; i++) { const f = i;
      let s = fract(sin(f * 12.99) * 437.5)
      let u = fract(fract(f * 0.618) + t * (0.08 + s * 0.14))
      let x = fract(sin(f * 78.2) * 957.3) * w + sin(t * 1.4 + f) * 14.0 * u
      disc(c, x, h * (1.05 - u * 1.1), (1.2 + s * 3.4) * (1.0 - u * 0.7), fade(blend(p.spark, p.accent, u * 1.4), smooth(u * 8.0) * (1.0 - u)))
      }
    });
  add('link_field', 420, 240, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 16; i++) { const f = i;
      let x = w * (0.5 + 0.46 * sin(t * (0.11 + f * 0.013) + f * 2.4))
      let y = h * (0.5 + 0.42 * cos(t * (0.13 + f * 0.011) + f * 4.1))
      for (let j = 0; j < i; j++) { const g = j;
      let xb = w * (0.5 + 0.46 * sin(t * (0.11 + g * 0.013) + g * 2.4))
      let yb = h * (0.5 + 0.42 * cos(t * (0.13 + g * 0.011) + g * 4.1))
      let q = sqrt((x - xb) * (x - xb) + (y - yb) * (y - yb))
      if (q < w * 0.27) { line(c, x, y, xb, yb, 1.5, fade(p.accent_ink, 0.75 * (1.0 - q / (w * 0.27)))); }
      }
      disc(c, x, y, 3.0 + fract(f * 0.37) * 3.0, tint(i % 4 == 0, p.spark, p.accent))
      }
    });
  add('vortex', 420, 240, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 150; i++) { const f = i;
      let u = fract(f / 150.0 + t * 0.05)
      let r = (1.0 - u) * w * 0.5
      let a = f * 2.399963 + u * 7.0 + t * 0.4
      disc(c, x0 + cos(a) * r, y0 + sin(a) * r * 0.5, 1.0 + (1.0 - u) * 3.4, fade(tint(i % 6 == 0, p.spark, p.accent), smooth(u * 6.0) * smooth((1.0 - u) * 4.0)))
      }
    });
  add('ribbon_flow', 420, 240, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 2; i++) { const f = i;
      for (let j = 0; j < 30; j++) { const g = j;
      let x = g / 30.0
      let z = (g + 1.0) / 30.0
      let a = x * 6.0 + t * 0.8 + f * 1.8
      let b = z * 6.0 + t * 0.8 + f * 1.8
      let ya = h * (0.5 + 0.2 * sin(x * 4.0 + t * 0.6 + f * 2.2))
      let yb = h * (0.5 + 0.2 * sin(z * 4.0 + t * 0.6 + f * 2.2))
      quad(c, x * w, ya - sin(a) * h * 0.2, z * w, yb - sin(b) * h * 0.2, z * w, yb + sin(b) * h * 0.2, x * w, ya + sin(a) * h * 0.2, blend(tint(i == 0, p.accent, p.spark), p.on_accent, mag(cos(a)) * 0.35))
      }
      }
    });
  add('pendulum_wave', 420, 240, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      line(c, w * 0.06, h * 0.06, w * 0.94, h * 0.06, 4.0, p.text)
      for (let i = 0; i < 15; i++) { const f = i;
      let a = 0.75 * cos(t * (1.3 + f * 0.065))
      let l = h * (0.8 - f * 0.028)
      let x = w * (0.12 + 0.76 * f / 14.0)
      line(c, x, h * 0.06, x + sin(a) * l * 0.5, h * 0.06 + cos(a) * l, 1.0, p.border)
      disc(c, x + sin(a) * l * 0.5, h * 0.06 + cos(a) * l, w * 0.018, blend(p.accent, p.spark, f / 14.0))
      }
    });
  add('bloom_dial', 240, 240, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 3; i++) { const f = i;
      for (let j = 0; j < 12; j++) { const g = j;
      let a = g * TAU / 12.0 + t * (0.3 - f * 0.22) + f * 0.26
      let r = w * (0.44 - f * 0.11) * (0.82 + 0.18 * sin(t * 1.5 + f * 1.4))
      let s = 0.17 + 0.03 * f
      tri(c, x0, y0, x0 + cos(a - s) * r * 0.7, y0 + sin(a - s) * r * 0.7, x0 + cos(a) * r, y0 + sin(a) * r, tint(i == 1, p.spark, blend(p.accent, p.on_accent, f * 0.2)))
      tri(c, x0, y0, x0 + cos(a) * r, y0 + sin(a) * r, x0 + cos(a + s) * r * 0.7, y0 + sin(a + s) * r * 0.7, tint(i == 1, blend(p.spark, p.accent, 0.3), blend(p.accent, deep(p), 0.25)))
      }
      }
    });
  add('liquid_fill', 200, 200, [.58], function (c, t, w, h, p, value) {
      const x0 = w / 2, y0 = h / 2;
      let r = w * 0.42
      for (let i = 0; i < 40; i++) { const f = i;
      let a = f * TAU / 40.0
      let b = a + TAU / 40.0
      tri(c, x0, y0, x0 + cos(a) * r, y0 + sin(a) * r, x0 + cos(b) * r, y0 + sin(b) * r, p.selected)
      }
      for (let i = 0; i < 40; i++) { const f = i;
      let xa = -cos(f * 0.0785398)
      let xb = -cos((f + 1.0) * 0.0785398)
      let ca = sqrt(1.0 - xa * xa)
      let cb = sqrt(1.0 - xb * xb)
      let la = 1.0 - value * 2.0 + 0.07 * sin(xa * 4.0 + t * 2.6)
      let lb = 1.0 - value * 2.0 + 0.07 * sin(xb * 4.0 + t * 2.6)
      let ya = most(least(la, ca), -ca)
      let yb = most(least(lb, cb), -cb)
      quad(c, x0 + xa * r, y0 + ya * r, x0 + xb * r, y0 + yb * r, x0 + xb * r, y0 + cb * r, x0 + xa * r, y0 + ca * r, p.accent)
      }
      for (let i = 0; i < 5; i++) { const f = i;
      let u = fract(t * 0.3 + f * 0.23)
      let y = mix(0.8, 1.0 - value * 2.0 + 0.12, u)
      if (y < 0.8) { disc(c, x0 + (f - 2.0) * r * 0.2 + sin(t * 2.0 + f) * 3.0, y0 + y * r, 1.5 + fract(f * 0.4) * 2.5, fade(p.on_accent, 0.5)); }
      }
    });
  add('success_check', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      let a = smooth(t / 0.55)
      let b = sat((t - 0.45) / 0.18)
      let q = sat((t - 0.6) / 0.25)
      let e = sat((t - 0.55) / 0.6)
      if (a > 0.0) { arc(c, x0, y0, w * 0.28, -1.5707963, -1.5707963 + TAU * a, w * 0.05, p.ok); }
      if (b > 0.0) { line(c, x0 - w * 0.12, y0 + w * 0.01, mix(x0 - w * 0.12, x0 - w * 0.03, b), mix(y0 + w * 0.01, y0 + w * 0.1, b), w * 0.05, p.ok); }
      if (q > 0.0) { line(c, x0 - w * 0.045, y0 + w * 0.1, mix(x0 - w * 0.045, x0 + w * 0.14, q), mix(y0 + w * 0.1, y0 - w * 0.09, q), w * 0.05, p.ok); }
      if (e > 0.0 && e < 1.0) {
      for (let i = 0; i < 12; i++) { const f = i;
      let z = f * TAU / 12.0
      line(c, x0 + cos(z) * w * (0.34 + e * 0.08), y0 + sin(z) * w * (0.34 + e * 0.08), x0 + cos(z) * w * (0.35 + e * 0.13), y0 + sin(z) * w * (0.35 + e * 0.13), 4.0 * (1.0 - e), tint(i % 2 == 0, p.spark, p.accent))
      }
      }
    });
  add('confetti_burst', 420, 260, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      let u = most(t, 0.0)
      if (u < 3.2) {
      for (let i = 0; i < 60; i++) { const f = i;
      let s = fract(sin(f * 12.99) * 437.5)
      let q = fract(sin(f * 78.2) * 957.3)
      let a = -1.5707963 + (s - 0.5) * 1.9
      let v = h * (0.95 + q * 0.95)
      let x = x0 + cos(a) * v * u * 0.75
      let y = h * 0.92 + sin(a) * v * u + h * 0.62 * u * u
      let k = cos(u * (5.0 + q * 6.0) + f)
      quad(c, x - 5.0, y - 4.0 * k, x + 5.0, y - 2.0 * k, x + 5.0, y + 4.0 * k, x - 5.0, y + 2.0 * k, fade(tint(i % 4 == 0, p.accent, tint(i % 4 == 1, p.spark, tint(i % 4 == 2, p.ok, p.cool))), smooth((3.2 - u) * 1.6)))
      }
      }
    });
  add('signal_rings', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      for (let i = 0; i < 4; i++) { const f = i;
      let u = fract(t * 0.42 + f * 0.25)
      arc(c, x0, y0, w * (0.08 + 0.36 * u), 0.0, TAU, 5.0 * (1.0 - u) + 0.5, fade(p.accent, (1.0 - u) * 0.85))
      }
      disc(c, x0, y0, w * 0.075, p.accent)
      disc(c, x0, y0, w * 0.03, p.on_accent)
    });
  add('beating_drop', 180, 180, [], function (c, t, w, h, p) {
      const x0 = w / 2, y0 = h / 2;
      let u = fract(t * 1.1)
      let k = smooth(1.0 - mag(u - 0.12) * 9.0) + 0.6 * smooth(1.0 - mag(u - 0.36) * 9.0)
      arc(c, x0, y0 + h * 0.08, w * (0.24 + 0.2 * u), 0.0, TAU, 2.5, fade(p.accent, (1.0 - u) * 0.6))
      drop(c, x0, y0 + h * 0.08, w * (0.17 + 0.03 * k), p.accent)
      disc(c, x0 - w * 0.06, y0 + h * 0.06, w * (0.028 + 0.006 * k), fade(p.on_accent, 0.75))
    });
  add('charge_cell', 240, 120, [.76], function (c, t, w, h, p, value) {
      const x0 = w / 2, y0 = h / 2;
      let l = w * 0.12
      let m = w * 0.84
      line(c, l, y0, m, y0, h * 0.56, p.selected)
      line(c, w * 0.86, y0, w * 0.91, y0, h * 0.22, p.selected)
      let e = l + (m - l) * value
      for (let i = 0; i < 14; i++) { const f = i;
      let ya = y0 - h * 0.24 + f * h * 0.48 / 14.0
      let wv = sin(f * 0.6 + t * 4.0) * w * 0.012
      line(c, l + 5.0, ya + h * 0.0171, most(e - 5.0 + wv, l + 6.0), ya + h * 0.0171, h * 0.036, p.accent)
      }
      for (let i = 0; i < 6; i++) { const f = i;
      let u = fract(t * 0.35 + f * 0.17)
      if (l + u * (m - l) < e - 8.0) { disc(c, l + 6.0 + u * (m - l), y0 + (fract(f * 0.618) - 0.5) * h * 0.34, 2.0 + fract(f * 0.37) * 2.5, fade(p.on_accent, 0.5 * (1.0 - u))); }
      }
    });
  add('countdown_ring', 200, 200, [10], function (c, t, w, h, p, seconds) {
      const x0 = w / 2, y0 = h / 2;
      let k = sat(1.0 - t / most(seconds, 0.1))
      let b = smooth(1.0 - fract(t) * 5.0)
      for (let i = 0; i < 60; i++) { const f = i;
      let a = -1.5707963 + f * TAU / 60.0
      let on = f / 60.0 < k
      line(c, x0 + cos(a) * w * 0.34, y0 + sin(a) * w * 0.34, x0 + cos(a) * w * (0.41 + 0.02 * b), y0 + sin(a) * w * (0.41 + 0.02 * b), 3.0, tint(on, blend(p.accent, p.spark, k), p.selected))
      }
      let a = -1.5707963 + TAU * k
      disc(c, x0 + cos(a) * w * 0.28, y0 + sin(a) * w * 0.28, w * 0.022, p.text)
      drop(c, x0, y0 + h * 0.05, w * 0.09 * (0.35 + 0.65 * k) * (1.0 + 0.1 * b), p.accent)
    });
  const ONCE = ['success_check', 'confetti_burst', 'countdown_ring', 'donut_chart', 'radial_bars', 'needle_gauge', 'candle_chart'];
  const D = window.V04_DEMOS = window.V04_DEMOS || {};
  Object.keys(SET).forEach((name) => {
    const s = SET[name], slider = typeof s.args[0] === 'number' && name !== 'countdown_ring', once = ONCE.includes(name);
    D[name] = {
      html: () => '<div class="stage-inner x-anim" id="d"><canvas role="img" aria-label="' + name.replace(/_/g, ' ') + ' animation" style="width:min(100%,' + Math.round(s.w * 1.5) + 'px)"></canvas>' + (slider ? '<input class="x-range" type="range" min="0" max="100" value="' + s.args[0] * 100 + '" aria-label="Value">' : '') + (once ? '<button class="btn secondary" type="button">Play again</button>' : '') + '</div>',
      mount: (root) => { const h = run(root.querySelector('canvas'), name), r = root.querySelector('input'), b = root.querySelector('button'); if (r) r.addEventListener('input', () => { h.args[0] = r.value / 100; if (calm) h.draw(); }); if (b) b.addEventListener('click', h.restart); return h.stop; }
    };
  });
  window.RED_ANIM = { run, names: Object.keys(SET) };
})();
