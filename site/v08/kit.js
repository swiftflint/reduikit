/* Red UI Kit: shared stage for the previews in this folder. Loads before them. */
/* Every preview in this folder uses it.
 * RED_ART.add(name, spec) registers a preview: `draw` paints the Blood version on a 2D canvas,
 * and `glsl` (optional) defines vec3 art(vec2 p) for a WebGL2 version of the same picture.
 * Both work in the 420 by 220 space of the Blood component, with y pointing down. */
window.RED_ART = (function () {
  'use strict';
  window.V04_DEMOS = window.V04_DEMOS || {};
  const W = 420, H = 220, TAU = 6.2831853, sin = Math.sin, cos = Math.cos, floor = Math.floor, atan = Math.atan2;
  const sqrt = (x) => Math.sqrt(Math.max(x, 0)), fract = (x) => x - floor(x), mag = Math.abs, mix = (a, b, t) => a + (b - a) * t;
  const sat = (x) => Math.max(0, Math.min(1, x)), smooth = (x) => { const k = sat(x); return k * k * (3 - 2 * k); };
  const least = Math.min, most = Math.max, pick = (on, a, b) => on ? a : b, tint = pick;
  const fade = (c, a) => [c[0], c[1], c[2], sat(a)], blend = (a, b, t) => { t = sat(t); return [0, 1, 2, 3].map((i) => a[i] + (b[i] - a[i]) * t); };
  const sum = (c) => c[0] + c[1] + c[2], deep = (p) => sum(p.bg) < sum(p.text) ? p.bg : p.text;
  const css = (c) => 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + c[3] + ')';
  const rnd = (x) => fract(sin(x * 12.9898 + 4.1) * 437.585);
  function line(c, x0, y0, x1, y1, w, k) { c.strokeStyle = css(k); c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  function arc(c, x, y, r, a, b, w, k) { c.strokeStyle = css(k); c.lineWidth = w; c.beginPath(); c.arc(x, y, most(r, 0.1), a, b); c.stroke(); }
  function disc(c, x, y, r, k) { c.fillStyle = css(k); c.beginPath(); c.arc(x, y, most(r, 0.1), 0, TAU); c.fill(); }
  function poly(c, k, q) {
    c.fillStyle = c.strokeStyle = css(k); c.beginPath(); c.moveTo(q[0], q[1]);
    for (let i = 2; i < q.length; i += 2) c.lineTo(q[i], q[i + 1]);
    c.closePath(); c.fill(); if (k[3] === 1) { c.lineWidth = 0.7; c.stroke(); }
  }
  function tri(c, a, b, d, e, f, g, k) { poly(c, k, [a, b, d, e, f, g]); }
  function quad(c, a, b, d, e, f, g, h, i, k) { poly(c, k, [a, b, d, e, f, g, h, i]); }
  function drop(c, x, y, r, k) { c.fillStyle = css(k); c.beginPath(); c.arc(x, y, most(r, 0.1), -TAU / 12, TAU * 7 / 12); c.lineTo(x, y - r * 2); c.closePath(); c.fill(); }

  const INKS = { bg: 'bg', surface: 'surface', selected: 'selected', text: 'text', accent: 'accent', on_accent: 'on-accent', spark: 'spark', cool: 'cool' };
  function palette() {
    const s = getComputedStyle(document.documentElement), p = {};
    for (const k in INKS) { const h = s.getPropertyValue('--' + INKS[k]).trim().replace('#', ''); p[k] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) || 0).concat(1); }
    return p;
  }

  const HEAD = `#version 300 es
precision highp float;
uniform vec2 uRes, uM;
uniform float uT, uQ, uA, uB, uHit;
uniform vec3 uAccent, uSpark, uCool, uOn, uDeep, uPale;
out vec4 ink;
float aa(float d) { return clamp(0.5 - d * uRes.x / 420.0, 0.0, 1.0); }
float smooth1(float x) { x = clamp(x, 0.0, 1.0); return x * x * (3.0 - 2.0 * x); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
`, TAIL = `
void main() { ink = vec4(clamp(art(vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) * 420.0 / uRes.x), 0.0, 1.0), 1.0); }`;
  const VERTEX = `#version 300 es
void main() { gl_Position = vec4(vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0, 0.0, 1.0); }`;

  /* Returns { paint, drop } or null when WebGL2 or the shader is not available. */
  function shader(canvas, glsl) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false });
    if (!gl) return null;
    const prog = gl.createProgram(), free = () => { const x = gl.getExtension('WEBGL_lose_context'); gl.deleteProgram(prog); if (x) x.loseContext(); };
    [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, HEAD + glsl + TAIL]].forEach((d) => { const s = gl.createShader(d[0]); gl.shaderSource(s, d[1]); gl.compileShader(s); gl.attachShader(prog, s); gl.deleteShader(s); });
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn('Red UI Kit shader', gl.getProgramInfoLog(prog), gl.getAttachedShaders(prog).map((s) => gl.getShaderInfoLog(s)).join('')); free(); return null; }
    gl.useProgram(prog); gl.bindVertexArray(gl.createVertexArray());
    const at = {}, u = (n) => n in at ? at[n] : (at[n] = gl.getUniformLocation(prog, n)), rgb = (n, c) => gl.uniform3f(u(n), c[0] / 255, c[1] / 255, c[2] / 255);
    return {
      drop: free,
      paint: function (s, v) {
        const p = s.p; gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(u('uRes'), canvas.width, canvas.height); gl.uniform2f(u('uM'), s.mx, s.my);
        [['uT', s.t], ['uQ', s.q], ['uA', v[0]], ['uB', v[1]], ['uHit', s.hit]].forEach((e) => gl.uniform1f(u(e[0]), e[1]));
        rgb('uAccent', p.accent); rgb('uSpark', p.spark); rgb('uCool', p.cool); rgb('uOn', p.on_accent); rgb('uDeep', deep(p)); rgb('uPale', p.selected);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };
  }

  const CSS = `.r-demo:has(.art8) { padding: 0; min-height: 0; display: block; }
.r-demo > .stage-inner.art8 { display: block; width: 100%; max-width: none; min-height: 0; padding: 0; }
.art8 canvas { display: block; width: 100%; aspect-ratio: 420 / 220; cursor: pointer; touch-action: pan-y; }
.art8 canvas:focus-visible { outline: 3px solid var(--accent-ink); outline-offset: -6px; }
.art8-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 26px; padding: 18px 22px; background: var(--surface); }
.art8-bar label { flex: 1 1 170px; display: flex; align-items: center; gap: 12px; font: 600 15px/1.2 var(--font); color: var(--text); white-space: nowrap; }
.art8-bar input { flex: 1; min-width: 80px; height: 26px; margin: 0; background: none; appearance: none; -webkit-appearance: none; cursor: pointer; }
.art8-bar input::-webkit-slider-runnable-track { height: 10px; border-radius: 6px 6px 6px 2px; background: linear-gradient(90deg, var(--accent) var(--at), var(--selected) var(--at)); }
.art8-bar input::-moz-range-track { height: 10px; border-radius: 6px 6px 6px 2px; background: linear-gradient(90deg, var(--accent) var(--at), var(--selected) var(--at)); }
.art8-bar input::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; margin-top: -7px; border: 0; border-radius: 12px 12px 12px 4px; background: var(--accent); box-shadow: 0 0 0 4px var(--surface); }
.art8-bar input::-moz-range-thumb { width: 24px; height: 24px; border: 0; border-radius: 12px 12px 12px 4px; background: var(--accent); box-shadow: 0 0 0 4px var(--surface); }
.art8-bar input:focus-visible { outline: 3px solid var(--accent-ink); outline-offset: 3px; border-radius: 8px; }
.art8-bar button { min-width: 92px; padding: 12px 18px; border: 0; border-radius: 11px 11px 11px 3px; background: var(--accent); color: var(--on-accent); font: 600 15px/1 var(--font); cursor: pointer; }
.art8-bar button:focus-visible { outline: 3px solid var(--accent-ink); outline-offset: 3px; }`;

  const fill = (i) => i.style.setProperty('--at', (100 * (i.value - i.min) / (i.max - i.min)).toFixed(1) + '%');
  function html(name, spec) {
    const title = name.replace(/_/g, ' ');
    return '<div class="stage-inner art8" id="d"><canvas role="button" tabindex="0" aria-label="Animated ' + title + '. Press to send a pulse through it."></canvas><div class="art8-bar">' +
      spec.args.map((a) => '<label>' + a.label + '<input type="range" min="' + a.min + '" max="' + a.max + '" step="' + (a.int ? 1 : 0.01) + '" value="' + a.value + '"></label>').join('') +
      '<button type="button">Pause</button></div></div>';
  }

  function mount(root, spec) {
    if (!document.getElementById('art8-css')) { const e = document.createElement('style'); e.id = 'art8-css'; e.textContent = CSS; document.head.appendChild(e); }
    let canvas = root.querySelector('canvas'), gl = null, c = null, raf = 0, last = 0, seen = true, done = false;
    const button = root.querySelector('button'), inputs = [...root.querySelectorAll('input')], v = spec.args.map((a) => a.value);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, off = new AbortController(), on = (el, k, f) => el.addEventListener(k, f, { signal: off.signal, passive: k !== 'keydown' });
    const s = { t: 2, q: 0, w: W, h: H, mx: 0, my: 0, hit: 9, p: palette() }, ptr = { x: W / 2, y: H / 2, to: [W / 2, H / 2], k: 0, inside: false };
    let paused = calm, clicked = calm ? -9 : 0; s.q = s.t * (spec.rate ? spec.rate(v[0], v[1]) : 0);

    function paint() {
      spec.names.forEach((n, i) => { s[n] = v[i]; }); s.nf = s.n;
      s.mx = mix(spec.mx(s.t, W, H, s.a, s.b), ptr.x, ptr.k); s.my = mix(spec.my(s.t, W, H, s.a, s.b), ptr.y, ptr.k);
      s.hit = s.t - clicked; if (!calm) s.hit %= spec.period;
      if (gl) { gl.paint(s, v); return; }
      const k = canvas.width / W; c.setTransform(k, 0, 0, k, 0, 0); c.fillStyle = css(spec.field(s.p)); c.fillRect(0, 0, W, H);
      if (!spec.live || !spec.live(c, s)) spec.draw(c, s);
    }
    function frame(now) {
      raf = 0; const dt = last ? least((now - last) / 1000, 0.05) : 0.016, e = 1 - Math.exp(-dt * 9); last = now;
      s.t += dt; if (s.t > 3600) { s.t -= 3600; clicked -= 3600; } if (spec.rate) s.q += dt * spec.rate(v[0], v[1]);
      ptr.k += ((ptr.inside ? 1 : 0) - ptr.k) * e * 0.6; ptr.x += (ptr.to[0] - ptr.x) * e; ptr.y += (ptr.to[1] - ptr.y) * e;
      paint(); wake();
    }
    function wake() { if (!raf && !done && !paused && seen && !document.hidden) raf = requestAnimationFrame(frame); }
    function sleep() { cancelAnimationFrame(raf); raf = 0; last = 0; }
    function size() { const k = least(window.devicePixelRatio || 1, 2), w = most(1, Math.round(canvas.clientWidth * k)); canvas.width = w; canvas.height = most(1, Math.round(w * H / W)); paint(); }
    function spot(e) { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }
    function pulse(x, y) { clicked = s.t; if (spec.click) spec.click(s, x, y); if (paused) { if (!spec.click) s.t += 0.3; paint(); } }
    function label() { button.textContent = paused ? 'Play' : 'Pause'; }
    function flat() { const n = canvas.cloneNode(); if (canvas.parentNode) canvas.replaceWith(n); canvas = n; gl = null; c = canvas.getContext('2d'); listen(); watch.disconnect(); watch.observe(canvas); }
    function listen() {
      on(canvas, 'pointermove', (e) => { ptr.to = spot(e); if (!ptr.inside && ptr.k < 0.05) { ptr.x = ptr.to[0]; ptr.y = ptr.to[1]; } ptr.inside = true; if (spec.move && !paused) spec.move(s, ptr.to[0], ptr.to[1]); });
      on(canvas, 'pointerleave', () => { ptr.inside = false; });
      on(canvas, 'pointerdown', (e) => { ptr.to = spot(e); pulse(ptr.to[0], ptr.to[1]); });
      on(canvas, 'keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pulse(s.mx, s.my); } });
      on(canvas, 'webglcontextlost', () => { flat(); size(); });
    }
    const watch = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; if (seen) wake(); else sleep(); });
    const fit = new ResizeObserver(size), look = new MutationObserver(() => { s.p = palette(); paint(); });
    if (spec.glsl) gl = shader(canvas, spec.glsl);
    if (gl || !spec.glsl) { if (!gl) c = canvas.getContext('2d'); listen(); watch.observe(canvas); } else flat();
    inputs.forEach((i, k) => { fill(i); on(i, 'input', () => { v[k] = +i.value; fill(i); paint(); }); });
    on(button, 'click', () => { paused = !paused; label(); if (paused) sleep(); else wake(); });
    on(document, 'visibilitychange', () => { if (document.hidden) sleep(); else wake(); });
    look.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] });
    fit.observe(root); label(); size(); wake();
    return function () { if (done) return; done = true; sleep(); off.abort(); watch.disconnect(); fit.disconnect(); look.disconnect(); if (gl) gl.drop(); gl = null; canvas.width = canvas.height = 1; };
  }

  function add(name, spec) { window.V04_DEMOS[name] = { html: () => html(name, spec), mount: (root) => mount(root, spec), spec: spec }; }
  return { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, atan, rnd, line, arc, disc, tri, quad, drop, add };
})();
