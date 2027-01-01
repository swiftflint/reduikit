/* Red UI Kit: shared kit for the round 09 previews.
   Drawing follows src/fx.blood: triangles always paint beneath lines and discs of the same canvas,
   so a preview shows what the native component shows. Motion is springs that stop once settled. */
(function () {
  'use strict';
  var docEl = document.documentElement, TAU = Math.PI * 2;
  var calm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  // Paper, from site/catalog.js. Used only when the page has not set its palette yet.
  var FALLBACK = {
    bg: '#fff7f6', sunken: '#fbe9e7', surface: '#ffffff', raised: '#fbe4e1', selected: '#f6d0cc',
    border: '#d99a98', text: '#33070f', muted: '#7a3f47', faint: '#8a5860', accent: '#c4000f',
    'on-accent': '#ffffff', 'accent-ink': '#a60011', link: '#9a2b0c', ok: '#1d6a3a', warn: '#7d4c00',
    danger: '#a31515', spark: '#ffb020', cool: '#4aa8f0'
  };

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function sat(v) { return clamp(v, 0, 1); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function seeded(i) { var s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); }
  function parse(hex) {
    var h = String(hex || '').trim().replace('#', '');
    if (h.length === 3) h = h.replace(/./g, '$&$&');
    return /^[0-9a-f]{6}/i.test(h) ? [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }).concat(1) : null;
  }
  function css(c) { return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + c[3] + ')'; }
  function fade(c, a) { return [c[0], c[1], c[2], sat(a)]; }
  function blend(a, b, t) { t = sat(t); return a.map(function (v, i) { return v + (b[i] - v) * t; }); }

  // Live palette as [r, g, b, a]. `deep` is the darker of background and text, as in fx.deep.
  function theme() {
    var s = getComputedStyle(docEl), o = {};
    Object.keys(FALLBACK).forEach(function (k) { o[k.replace('-', '_')] = parse(s.getPropertyValue('--' + k)) || parse(FALLBACK[k]); });
    var sum = function (c) { return c[0] + c[1] + c[2]; };
    o.deep = sum(o.bg) < sum(o.text) ? o.bg : o.text;
    return o;
  }

  // Collects shapes, then paints triangles first and strokes second, like the native canvas.
  function Pen() { this.tris = []; this.marks = []; }
  Pen.prototype = {
    poly: function (ink, pts) { this.tris.push([ink, pts]); },
    tri: function (a, b, c, d, e, f, ink) { this.poly(ink, [a, b, c, d, e, f]); },
    quad: function (a, b, c, d, e, f, g, h, ink) { this.poly(ink, [a, b, c, d, e, f, g, h]); },
    line: function (a, b, c, d, w, ink) { this.marks.push(['l', ink, a, b, c, d, w]); },
    arc: function (x, y, r, a0, a1, w, ink) { this.marks.push(['a', ink, x, y, Math.max(r, 0.1), a0, a1, w]); },
    disc: function (x, y, r, ink) { this.marks.push(['d', ink, x, y, Math.max(r, 0.1)]); },
    drop: function (x, y, r, ink) { this.disc(x, y, r, ink); this.tri(x - r * 0.866, y - r * 0.5, x + r * 0.866, y - r * 0.5, x, y - r * 2, ink); },
    flush: function (c) {
      c.lineJoin = 'round';
      this.tris.forEach(function (t) {
        var p = t[1]; c.fillStyle = c.strokeStyle = css(t[0]); c.lineWidth = 0.7; c.beginPath(); c.moveTo(p[0], p[1]);
        for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
        c.closePath(); c.fill(); if (t[0][3] === 1) c.stroke();
      });
      this.marks.forEach(function (m) {
        c.beginPath();
        if (m[0] === 'd') { c.fillStyle = css(m[1]); c.arc(m[2], m[3], m[4], 0, TAU); c.fill(); return; }
        c.strokeStyle = css(m[1]);
        if (m[0] === 'l') { c.lineWidth = m[6]; c.moveTo(m[2], m[3]); c.lineTo(m[4], m[5]); } else { c.lineWidth = m[7]; c.arc(m[2], m[3], m[4], m[5], m[6]); }
        c.stroke();
      });
    }
  };

  // One clock per preview: springs, per-frame steps and canvases that repaint only when asked.
  function Kit(root) {
    var self = this, gate = new AbortController(), springs = [], steps = [], views = [], timers = [], raf = 0, last = 0, alive = true;
    this.root = root; this.p = theme(); this.ends = [];
    function paint() {
      views.forEach(function (v) { var c = v.ctx; c.setTransform(v.k, 0, 0, v.k, 0, 0); c.clearRect(0, 0, v.w, v.h); var pen = new Pen(); v.draw(pen, self.p); pen.flush(c); });
    }
    function tick(now) {
      raf = 0; if (!alive) return;
      var dt = last ? Math.min(0.034, (now - last) / 1000) : 0.016, busy = false; last = now;
      springs.forEach(function (s) {
        if (s.x === s.goal && !s.v) return;
        for (var i = 0; i < 4; i++) { s.v += (s.k * (s.goal - s.x) - s.c * s.v) * dt / 4; s.x += s.v * dt / 4; }
        if (Math.abs(s.goal - s.x) < s.eps && Math.abs(s.v) < s.eps * 20) { s.x = s.goal; s.v = 0; } else busy = true;
        if (s.fn) s.fn(s.x, s.v);
      });
      steps.forEach(function (f) { if (f(dt, now)) busy = true; });
      paint(); if (busy) ask(); else last = 0;
    }
    function ask() { if (!raf && alive) raf = requestAnimationFrame(tick); }
    this.ask = ask;
    this.$ = function (s) { return root.querySelector(s); };
    this.$$ = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
    this.on = function (el, types, fn, opts) { types.split(' ').forEach(function (t) { el.addEventListener(t, fn, Object.assign({ signal: gate.signal }, opts)); }); };
    this.later = function (fn, ms) { var t = setTimeout(function () { if (alive) fn(); }, ms); timers.push(t); return t; };
    // A spring from x. Stiffness and damping default to a small overshoot. `eps` is the settle distance.
    this.spring = function (x, fn, k, c, eps) {
      var s = { x: x, v: 0, goal: x, k: k || 260, c: c || 18, eps: eps || 0.002, fn: fn };
      s.to = function (g, kick) { s.goal = g; if (kick) s.v += kick; if (calm.matches) { s.x = g; s.v = 0; if (fn) fn(g, 0); } ask(); return s; };
      s.set = function (g) { s.x = s.goal = g; s.v = 0; if (fn) fn(g, 0); ask(); return s; };
      springs.push(s); return s;
    };
    this.each = function (fn) { steps.push(fn); ask(); };
    this.canvas = function (el, w, h, draw) {
      el = typeof el === 'string' ? root.querySelector(el) : el;
      var k = Math.min(2, window.devicePixelRatio || 1) * 1.25;
      el.width = w * k; el.height = h * k; el.style.width = w + 'px'; el.style.aspectRatio = w + ' / ' + h; el.setAttribute('aria-hidden', 'true');
      views.push({ ctx: el.getContext('2d'), w: w, h: h, k: k, draw: draw }); paint(); return el;
    };
    // Pointer position inside el, as fractions.
    this.at = function (el, e) { var b = el.getBoundingClientRect(); return { x: (e.clientX - b.left) / (b.width || 1), y: (e.clientY - b.top) / (b.height || 1) }; };
    // Horizontal drag over el, reporting 0..1.
    this.drag = function (el, fn, end) {
      var held = false;
      self.on(el, 'pointerdown', function (e) { if (e.button) return; held = true; el.setPointerCapture(e.pointerId); fn(sat(self.at(el, e).x), self.at(el, e).y); });
      self.on(el, 'pointermove', function (e) { if (held) fn(sat(self.at(el, e).x), self.at(el, e).y); });
      self.on(el, 'pointerup pointercancel', function () { if (held) { held = false; if (end) end(); } });
    };
    // Arrow keys for a control with role slider.
    this.arrows = function (el, get, set) {
      self.on(el, 'keydown', function (e) {
        var d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key];
        if (d) set(clamp(Math.round(get()) + d, 0, 100)); else if (e.key === 'Home') set(0); else if (e.key === 'End') set(100); else return;
        e.preventDefault();
      });
    };
    var mo = new MutationObserver(function () { self.p = theme(); paint(); });
    mo.observe(docEl, { attributes: true, attributeFilter: ['style', 'class'] });
    this.stop = function () { alive = false; cancelAnimationFrame(raf); timers.forEach(clearTimeout); mo.disconnect(); gate.abort(); self.ends.forEach(function (f) { f(); }); };
  }

  // Register a preview. `mount` receives the kit and a function that announces a message.
  function demo(slug, html, mount, wide) {
    window.V04_DEMOS = window.V04_DEMOS || {};
    window.V04_DEMOS[slug] = {
      html: function () { return '<div class="stage-inner k9' + (wide ? ' k9-wide' : '') + '" id="d">' + html + '<p class="k9-say" data-out aria-live="polite"></p></div>'; },
      mount: function (root, say) { var kit = new Kit(root); mount(kit, say || function () {}); return kit.stop; }
    };
  }

  window.V09 = { demo: demo, theme: theme, parse: parse, css: css, fade: fade, blend: blend, mix: mix, sat: sat, clamp: clamp, seeded: seeded, calm: calm, TAU: TAU };
})();
