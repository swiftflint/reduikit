/* Red UI Kit: the small canvas kit behind the art, particle and agent previews.
   It keeps the rules of the native canvas: triangles paint beneath lines, arcs and discs, one canvas
   holds 128 triangles and 256 strokes, and pictures that need more are stacked. No WebGL is used. */
(function () {
  'use strict';
  const TAU = 6.2831853, sin = Math.sin, cos = Math.cos, floor = Math.floor;
  const sqrt = (x) => Math.sqrt(Math.max(x, 0)), fract = (x) => x - floor(x), mag = Math.abs, mix = (a, b, t) => a + (b - a) * t;
  const sat = (x) => Number.isFinite(x) ? Math.max(0, Math.min(1, x)) : 0, smooth = (x) => { const k = sat(x); return k * k * (3 - 2 * k); };
  const least = Math.min, most = Math.max, pick = (o, a, b) => (o ? a : b), tint = pick;
  const fade = (c, a) => [c[0], c[1], c[2], sat(a)], blend = (a, b, t) => { t = sat(t); return [0, 1, 2, 3].map((i) => a[i] + (b[i] - a[i]) * t); };
  const sum = (c) => c[0] + c[1] + c[2], deep = (p) => (sum(p.bg) < sum(p.text) ? p.bg : p.text);
  const seed = (i) => fract(sin(i * 12.99 + 4.1) * 437.5), whole = (n, lo, hi) => Math.max(lo, Math.min(hi, Math.round(n))), wrap = (n, of) => ((Math.round(n) % of) + of) % of;
  const atan = Math.atan2, reach = (x, lo, hi) => (Number.isFinite(x) ? Math.max(lo, Math.min(hi, x)) : lo);
  const night = (p, tone, k) => blend(deep(p), tone, k);
  const css = (c) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${c[3]})`;

  /* Recorder: triangles go straight to the 2D context, strokes wait until the layer ends. */
  const shape = (c, n, k, pts) => {
    if ((c.tris += n) > 128) return;
    const x = c.x; x.fillStyle = x.strokeStyle = css(k); x.lineWidth = k[3] < 1 ? 0.01 : 0.7; x.beginPath(); x.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]);
    x.closePath(); x.fill(); if (k[3] >= 1) x.stroke();
  };
  const stroke = (c, f) => { if (++c.strokes <= 256) c.later.push(f); };
  const pen = (x, w, k, cap) => { x.strokeStyle = css(k); x.lineWidth = Math.max(w, 0.01); x.lineCap = cap; x.beginPath(); };
  const line = (c, a, b, d, e, w, k) => stroke(c, (x) => { pen(x, w, k, 'butt'); x.moveTo(a, b); x.lineTo(d, e); x.stroke(); });
  const rod = (c, a, b, d, e, w, k) => stroke(c, (x) => { pen(x, w, k, 'round'); x.moveTo(a, b); x.lineTo(d + 0.001, e); x.stroke(); });
  const curve = (c, a, b, m, n, d, e, w, k) => stroke(c, (x) => { pen(x, w, k, 'round'); x.moveTo(a, b); x.quadraticCurveTo(m, n, d, e); x.stroke(); });
  const arc = (c, a, b, r, s, e, w, k) => stroke(c, (x) => { pen(x, w, k, 'butt'); x.arc(a, b, Math.max(r, 0.1), Math.min(s, e), Math.max(s, e)); x.stroke(); });
  const disc = (c, a, b, r, k) => stroke(c, (x) => { x.fillStyle = css(k); x.beginPath(); x.arc(a, b, Math.max(r, 0.1), 0, TAU); x.fill(); });
  const tri = (c, a, b, d, e, f, g, k) => shape(c, 1, k, [a, b, d, e, f, g]);
  const quad = (c, a, b, d, e, f, g, h, i, k) => shape(c, 2, k, [a, b, d, e, f, g, h, i]);
  const slab = (c, x, y, w, h, k) => quad(c, x, y, x + w, y, x + w, y + h, x, y + h, k);
  const drop = (c, x, y, r, k) => { disc(c, x, y, r, k); tri(c, x - r * 0.8660254, y - r * 0.5, x + r * 0.8660254, y - r * 0.5, x, y - r * 2, k); };
  const grad = (c, a, b, d, e, f, g, h, i, k, m) => {
    if ((c.tris += 2) > 128) return;
    const x = c.x, l = x.createLinearGradient((a + d) / 2, (b + e) / 2, (f + h) / 2, (g + i) / 2); l.addColorStop(0, css(k)); l.addColorStop(1, css(m));
    x.fillStyle = l; x.beginPath(); x.moveTo(a, b); x.lineTo(d, e); x.lineTo(f, g); x.lineTo(h, i); x.closePath(); x.fill();
    if (k[3] >= 1 && m[3] >= 1) { x.strokeStyle = l; x.lineWidth = 0.7; x.stroke(); }
  };
  const glow = (c, x, y, r, k) => { if ((c.tris += 16) > 128) return; const g = c.x.createRadialGradient(x, y, 0, x, y, Math.max(r, 0.1)); g.addColorStop(0, css(k)); g.addColorStop(1, css(fade(k, 0))); c.x.fillStyle = g; c.x.beginPath(); c.x.arc(x, y, Math.max(r, 0.1), 0, TAU); c.x.fill(); };
  const oval = (c, x, y, a, b, k) => { const q = []; for (let i = 0; i < 20; i++) q.push(x + cos(i * 0.3141593) * a, y + sin(i * 0.3141593) * b); shape(c, 18, k, q); };
  function cube(c, x, y, s, yaw, pitch, ink, light, dark) {
    const cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch);
    for (let f = 0; f < 6; f++) {
      const d = f % 2 ? -1 : 1, ax = f >> 1, n = [0, 0, 0]; n[ax] = d; const nz = n[2] * cy - n[0] * sy, depth = nz * cp + n[1] * sp; if (depth <= 0.001) continue;
      const q = []; for (let i = 0; i < 4; i++) { const a = i === 0 || i === 3 ? -1 : 1, b = i < 2 ? -1 : 1, X = n[0] + (ax ? a : 0), Y = n[1] + (ax ? 0 : a) + (ax === 2 ? b : 0), Z = n[2] + (ax === 2 ? 0 : b), rz = Z * cy - X * sy; q.push(x + (X * cy + Z * sy) * s, y + (Y * cp - rz * sp) * s); }
      const lift = n[1] * cp - nz * sp; shape(c, 2, lift < -0.2 ? blend(ink, light, -lift * 0.32) : blend(ink, dark, (1 - depth) * 0.6), q);
    }
  }

  const NAMES = ['bg', 'sunken', 'surface', 'raised', 'selected', 'border', 'text', 'muted', 'faint', 'accent', 'on_accent', 'accent_ink', 'ok', 'warn', 'spark', 'cool'];
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function colors() { const s = getComputedStyle(root), o = {}; NAMES.forEach((n) => { const v = s.getPropertyValue('--' + n.replace('_', '-')).trim().replace('#', ''); o[n] = [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16) || 0).concat(1); }); return o; }
  let pal = null, raf = 0; const live = new Set(), SET = {}, warned = new Set();

  function paint(o) {
    const s = o.spec, x = o.x, c = o.c; x.setTransform(o.k, 0, 0, o.k, 0, 0); x.clearRect(0, 0, s.w, s.h);
    s.layers.forEach((l) => { for (let q = 0; q < l.n; q++) {
      c.tris = c.strokes = 0; c.later.length = 0; l.draw(c, o.t, s.w, s.h, pal, o.now, q); c.later.forEach((f) => f(x));
      if ((c.tris > 128 || c.strokes > 256) && !warned.has(s.name)) { warned.add(s.name); console.warn('RedArt: ' + s.name + ' is over the canvas limit', c.tris, c.strokes); }
    } });
  }
  function step(o, dt) {
    let moving = false; const e = calm ? 1 : 1 - Math.exp(-dt * (o.spec.ease || 9));
    o.goal.forEach((g, i) => { const d = g - o.now[i]; if (o.spec.snap && o.spec.snap.includes(i)) o.now[i] = g; else if (Math.abs(d) > 0.0005) { o.now[i] += d * e; moving = true; } else o.now[i] = g; });
    if (!calm && !o.paused) o.t += dt;
    return moving;
  }
  function loop(now) {
    raf = 0; live.forEach((o) => {
      if (!o.seen || document.hidden) { o.last = now; return; }
      const dt = Math.min(0.05, Math.max(0, (now - o.last) / 1000)); o.last = now;
      if (o.tick) o.tick(dt);
      const moving = step(o, dt); if (!o.paused || moving || o.dirty) { o.dirty = false; paint(o); }
    });
    if (live.size) raf = requestAnimationFrame(loop);
  }
  /* Draw `name` into a canvas. Returns { set(i, value), goal, pause(on), tick, stop() }. It sleeps while off screen. */
  function run(el, name, args) {
    const spec = SET[name], k = Math.min(2, window.devicePixelRatio || 1) * 1.4; pal = pal || colors();
    el.width = Math.round(spec.w * k); el.height = Math.round(spec.h * k); el.style.aspectRatio = spec.w + '/' + spec.h;
    const x = el.getContext('2d'), a = (args || spec.args).slice();
    const o = { spec, k, x, c: { x, later: [], tris: 0, strokes: 0 }, goal: a, now: a.slice(), t: spec.start || 2, last: performance.now(), seen: true, paused: calm, dirty: true };
    const io = new IntersectionObserver((e) => { o.seen = e[e.length - 1].isIntersecting; }); io.observe(el);
    o.set = (i, v) => { o.goal[i] = v; o.dirty = true; }; o.jump = (i, v) => { o.goal[i] = o.now[i] = v; o.dirty = true; };
    o.pause = (on) => { o.paused = on; o.dirty = true; }; o.stop = () => { live.delete(o); io.disconnect(); };
    o.tint = () => { if (spec.bg && el.parentNode) el.parentNode.style.background = css(spec.bg(pal)); o.dirty = true; };
    o.tint(); paint(o); live.add(o); if (!raf) raf = requestAnimationFrame(loop);
    return o;
  }
  new MutationObserver(() => { pal = colors(); live.forEach((o) => o.tint()); }).observe(root, { attributes: true, attributeFilter: ['style', 'class'] });

  const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
  /* controls: {label, arg, min, max, step} a slider; {label, arg, options} a choice; {label, kick, to, back} a button that sets an argument and lets it settle */
  function dock(name) {
    const s = SET[name];
    return s.controls.map((c, i) => c.options
      ? `<div class="ra-pick" role="group" aria-label="${esc(c.label)}">${c.options.map((n, j) => `<button type="button" data-pick="${i}" data-v="${j}" aria-pressed="${j === s.args[c.arg]}">${esc(n)}</button>`).join('')}</div>`
      : c.kick != null ? `<button type="button" class="ra-go" data-kick="${i}">${esc(c.label)}</button>`
        : `<label class="ra-slide"><span>${esc(c.label)}</span><input type="range" data-arg="${i}" min="${c.min || 0}" max="${c.max || 1}" step="${c.step || 0.01}" value="${s.args[c.arg]}"></label>`).join('')
      + '<button type="button" class="ra-hold" data-hold aria-pressed="false">' + (calm ? 'Play' : 'Pause') + '</button>';
  }
  const art = (name, cls) => `<div class="ra-art ${cls || ''}"><canvas role="img" aria-label="${esc(SET[name].label)}"></canvas></div>`;
  const html = (name) => `<div class="stage-inner ra${SET[name].w > 320 ? '' : ' ra-small'}" id="d">${art(name)}<div class="ra-dock">${dock(name)}</div></div>`;
  function bind(el, o) {
    const s = o.spec;
    el.querySelectorAll('[data-arg]').forEach((r) => r.addEventListener('input', () => o.set(s.controls[r.dataset.arg].arg, +r.value)));
    el.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => { const c = s.controls[b.dataset.pick]; el.querySelectorAll(`[data-pick="${b.dataset.pick}"]`).forEach((z) => z.setAttribute('aria-pressed', z === b)); if (s.choose) s.choose(o, c.arg, +b.dataset.v); else o.set(c.arg, +b.dataset.v); }));
    const kick = (c) => { o.jump(c.kick, c.to); o.goal[c.kick] = c.back || 0; };
    el.querySelectorAll('[data-kick]').forEach((b) => b.addEventListener('click', () => kick(s.controls[b.dataset.kick])));
    const k = s.controls.find((c) => c.kick != null), box = el.querySelector('.ra-art'); if (k && box) { box.style.cursor = 'pointer'; box.addEventListener('click', () => kick(k)); }
    const h = el.querySelector('[data-hold]'); if (h) { h.setAttribute('aria-pressed', o.paused); h.addEventListener('click', () => { if (calm) { o.t += 0.6; o.dirty = true; return; } o.pause(!o.paused); h.setAttribute('aria-pressed', o.paused); h.textContent = o.paused ? 'Play' : 'Pause'; }); }
    if (s.drag && box) {
      box.style.touchAction = 'pan-y'; if (!k) box.style.cursor = 'grab'; let on = false;
      const move = (e) => { const b = box.getBoundingClientRect(), v = [(e.clientX - b.left) / b.width, 1 - (e.clientY - b.top) / b.height]; s.drag.forEach((i, n) => { if (i == null) return; const c = s.controls.find((q) => q.arg === i), lo = c ? c.min || 0 : -1, hi = c ? c.max || 1 : 1, q = lo + (hi - lo) * sat(v[n]); o.set(i, c && c.step >= 1 ? Math.round(q) : q); const r = c && el.querySelector(`[data-arg="${s.controls.indexOf(c)}"]`); if (r) r.value = q; }); };
      box.addEventListener('pointerdown', (e) => { on = true; box.setPointerCapture(e.pointerId); move(e); }); box.addEventListener('pointermove', (e) => { if (on || s.follow) move(e); });
      const up = () => { on = false; }; box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
    }
  }
  const D = window.V04_DEMOS = window.V04_DEMOS || {};
  function add(name, spec) { spec.name = name; SET[name] = spec; }
  function demo(name) { D[name] = { html: () => html(name), mount: (el) => { const o = run(el.querySelector('canvas'), name); bind(el, o); return o.stop; } }; }

  window.RedArt = { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab, add, run, demo, html, art, dock, bind, esc, calm, css, D, live, get pal() { return pal || (pal = colors()); } };
})();

/* Beads arranged into solids: 0 drop, 1 cube, 2 sphere, 3 heart, 4 ring. Same code as src/particles.blood. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function place(s, i, n, t) {
    let turn = i * 2.399963;
    if (s == 0.0) {
      let u = (i + 0.5) / n;
      let y = -1.15 + 2.0 * sqrt(u);
      let r = pick(y > -0.125, sqrt(0.4225 - (y - 0.2) * (y - 0.2)), (y + 1.15) * 0.55);
      return [cos(turn) * r, y, sin(turn) * r];
    }
    if (s == 1.0) {
      let x = i % 6.0;
      let y = floor(i / 6.0) % 6.0;
      let z = floor(i / 36.0) % 6.0;
      if (x > 0.5 && x < 4.5 && y > 0.5 && y < 4.5 && z > 0.5 && z < 4.5) { return [9.0, 9.0, 9.0] }
      return [(x - 2.5) * 0.215, (y - 2.5) * 0.215, (z - 2.5) * 0.215];
    }
    if (s == 2.0) {
      let y = 1.0 - 2.0 * (i + 0.5) / n;
      let r = sqrt(1.0 - y * y);
      return [cos(turn) * r * 0.88, y * 0.88, sin(turn) * r * 0.88];
    }
    if (s == 3.0) {
      let y = 1.0 - 2.0 * (i + 0.5) / n;
      let r = sqrt(1.0 - y * y);
      let x = cos(turn) * r;
      let beat = 1.0 + 0.07 * smooth(1.0 - mag(fract(t * 1.1) - 0.14) * 8.0) + 0.05 * smooth(1.0 - mag(fract(t * 1.1) - 0.4) * 8.0);
      return [x * 0.92 * beat, (y * 0.8 - sqrt(mag(x)) * 0.66 + 0.3) * beat, sin(turn) * r * 0.5 * beat];
    }
    let u = floor(i / 9.0) / 24.0 * TAU;
    let v = (i % 9.0 + (floor(i / 9.0) % 2.0) * 0.5) / 9.0 * TAU + t * 0.7;
    let r = 0.74 + 0.25 * cos(v);
    return [cos(u) * r, sin(v) * 0.25, sin(u) * r];
  }
  function field(s, p) {
    if (s == 0.0) { return p.cool }
    if (s == 1.0) { return p.spark }
    if (s == 2.0) { return p.accent }
    if (s == 3.0) { return blend(p.accent, p.on_accent, 0.76) }
    return night(p, p.cool, 0.45);
  }
  function shade(s, i, x, y, z, t, p) {
    if (s == 0.0) { return tint(y > 0.02 + 0.07 * sin(x * 5.0 + t * 2.4), p.accent, p.on_accent) }
    if (s == 1.0) {
      let k = sin((x + y + z) * 2.6 - t * 1.8);
      return tint(k > 0.35, p.on_accent, tint(k > -0.45, p.accent, night(p, p.accent, 0.3)));
    }
    if (s == 2.0) {
      let k = floor((atan(z, x) / TAU + 1.0) * 6.0) % 3.0;
      return tint(k == 0.0, p.on_accent, tint(k == 1.0, p.spark, p.cool));
    }
    if (s == 3.0) { return blend(p.accent, p.spark, 0.5 * smooth(sin(y * 3.0 - t * 2.4) * 1.5 - 0.6)) }
    let k = (floor((i % 9.0) / 3.0) + floor(floor(i / 9.0) / 2.0)) % 3.0;
    return tint(k == 0.0, p.accent, tint(k == 1.0, p.spark, p.on_accent));
  }
  function lean(s, t) {
    if (s == 0.0) { return [t * 0.5, -0.12] }
    if (s == 1.0) { return [t * 0.45, -0.58] }
    if (s == 2.0) { return [t * 0.55, -0.35] }
    if (s == 3.0) { return [0.55 * sin(t * 0.7), -0.05] }
    return [t * 0.35, -0.72 + 0.12 * sin(t * 0.5)];
  }
  function flock(c, s, x0, y0, r, t, burst, n, glint, p) {
    let b = sat(burst);
    let [yaw, pitch] = lean(s, t);
    let cy = cos(yaw + b * 1.2);
    let sy = sin(yaw + b * 1.2);
    let cp = cos(pitch);
    let sp = sin(pitch);
    for (let pass = 0; pass < 4; pass++) {
      for (let i = 0; i < n; i++) {
        let [x, y, z] = place(s, i, n, t);
        if (x < 5.0) {
          let wide = 1.0 + b * (0.35 + 1.1 * seed(i + 1.0));
          let px = (x * cy + z * sy) * wide;
          let pz = (z * cy - x * sy) * wide;
          let qy = y * wide * cp - pz * sp + b * b * 0.25 * seed(i * 3.0);
          let qz = y * wide * sp + pz * cp;
          let near = least(most(floor((qz * 0.55 + 0.5) * 4.0), 0.0), 3.0);
          if (near == pass) {
            let size = (0.072 + 0.022 * qz) * r * (1.0 - 0.35 * b * seed(i * 5.0));
            let sx = x0 + px * r * (1.0 + qz * 0.12);
            let sz = y0 + qy * r * (1.0 + qz * 0.12);
            if (glint) {
              if (qz > 0.15) { disc(c, sx - size * 0.3, sz - size * 0.34, size * 0.26, fade(p.on_accent, 0.9)) }
            } else {
              disc(c, sx, sz, size, blend(shade(s, i, x, y, z, t, p), deep(p), 0.3 - 0.3 * sat(qz * 0.6 + 0.5)));
            }
          }
        }
      }
    }
  }
  Object.assign(A, { place, field, shade, lean, flock });
})();
