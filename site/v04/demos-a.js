/* Red UI Kit previews, set A, and the small drawing kit that sets B and C share.
   Each preview draws the same picture as src/components/<name>.blood. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), sat = (x) => clamp(x, 0, 1);
  const mix = (a, b, t) => a + (b - a) * t, fract = (x) => x - Math.floor(x);
  const smooth = (x) => { const k = sat(x); return k * k * (3 - 2 * k); };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];

  /* colour */
  const seen = {};
  function rgb(c) {
    if (seen[c]) return seen[c];
    const h = /^#([0-9a-f]{6})/i.exec(c), n = h ? parseInt(h[1], 16) : 0;
    return (seen[c] = h ? [n >> 16, n >> 8 & 255, n & 255] : (String(c).match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number));
  }
  const blend = (a, b, t) => { const x = rgb(a), y = rgb(b), k = sat(t); return 'rgb(' + x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',') + ')'; };
  const fade = (c, a) => 'rgba(' + rgb(c).join(',') + ',' + a + ')';
  const NAMES = { bg: 'bg', surface: 'surface', raised: 'raised', selected: 'selected', text: 'text', accent: 'accent', on: 'on-accent', spark: 'spark', cool: 'cool' };
  function colors() {
    const s = getComputedStyle(document.documentElement), o = {};
    for (const k in NAMES) o[k] = s.getPropertyValue('--' + NAMES[k]).trim() || '#000000';
    const sum = (c) => rgb(c).reduce((a, b) => a + b, 0);
    o.deep = sum(o.bg) < sum(o.text) ? o.bg : o.text;
    return o;
  }

  /* drawing */
  function disc(c, x, y, r, ink) { c.fillStyle = ink; c.beginPath(); c.arc(x, y, Math.max(r, .1), 0, TAU); c.fill(); }
  function arc(c, x, y, r, a, b, w, ink) { c.strokeStyle = ink; c.lineWidth = w; c.beginPath(); c.arc(x, y, Math.max(r, .1), a, b); c.stroke(); }
  function poly(c, ink, p) { c.fillStyle = c.strokeStyle = ink; c.lineWidth = .7; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); c.stroke(); }
  function drop(c, x, y, r, ink, turn) {
    c.save(); c.translate(x, y); c.rotate(turn || 0); c.fillStyle = ink; c.beginPath();
    c.arc(0, 0, Math.max(r, .1), -TAU / 12, TAU * 7 / 12); c.lineTo(0, -r * 2); c.closePath(); c.fill(); c.restore();
  }
  function cube(c, x, y, s, yaw, pitch, ink, light, dark) {
    const cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch);
    for (let f = 0; f < 6; f++) {
      const d = f % 2 ? -1 : 1, ax = f >> 1, n = [0, 0, 0]; n[ax] = d;
      const nz = n[2] * cy - n[0] * sy, depth = nz * cp + n[1] * sp; if (depth <= .001) continue;
      const q = [];
      for (let i = 0; i < 4; i++) {
        const a = i === 0 || i === 3 ? -1 : 1, b = i < 2 ? -1 : 1;
        const X = n[0] + (ax ? a : 0), Y = n[1] + (ax ? 0 : a) + (ax === 2 ? b : 0), Z = n[2] + (ax === 2 ? 0 : b);
        q.push(x + (X * cy + Z * sy) * s, y + (Y * cp - (Z * cy - X * sy) * sp) * s);
      }
      const lift = n[1] * cp - nz * sp;
      poly(c, lift < -.2 ? blend(ink, light, -lift * .32) : blend(ink, dark, (1 - depth) * .6), q);
    }
  }

  /* A spring that lands at once when the reader asked for less motion. */
  function spring(x, k, c) {
    return { x, to: x, v: 0, step(dt) {
      if (calm) { this.x = this.to; this.v = 0; return false; }
      for (let i = 0; i < 2; i++) { this.v += ((this.to - this.x) * (k || 190) - this.v * (c || 17)) * dt / 2; this.x += this.v * dt / 2; }
      if (Math.abs(this.to - this.x) < .002 && Math.abs(this.v) < .01) { this.x = this.to; this.v = 0; return false; }
      return true;
    } };
  }

  /* Listeners, timers and frame loops that all stop together. */
  function life() {
    const off = []; let dead = false;
    return {
      on(t, ev, fn, o) { if (!t) return; (Array.isArray(t) ? t : [t]).forEach((x) => { x.addEventListener(ev, fn, o); off.push(() => x.removeEventListener(ev, fn, o)); }); },
      every(ms, fn) { const id = setInterval(() => { if (!document.hidden) fn(); }, ms); off.push(() => clearInterval(id)); },
      add(fn) { off.push(fn); },
      /* `draw(t, dt, colours)` runs while the box is on screen; return false to sleep until kick(). */
      loop(box, draw) {
        let raf = 0, last = 0, t = 0, show = true, pal = colors();
        const frame = (now) => {
          raf = 0; if (dead) return;
          const dt = last ? Math.min(.04, (now - last) / 1000) : .016; last = now; t += calm ? 0 : dt;
          const more = draw(calm ? 1.4 : t, dt, pal);
          if (!calm && show && more !== false) raf = requestAnimationFrame(frame); else last = 0;
        };
        const kick = () => { if (!raf && !dead) raf = requestAnimationFrame(frame); };
        const io = new IntersectionObserver((e) => { show = e[e.length - 1].isIntersecting; if (show) kick(); }); io.observe(box);
        const mo = new MutationObserver(() => { pal = colors(); kick(); }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] });
        off.push(() => { cancelAnimationFrame(raf); io.disconnect(); mo.disconnect(); });
        kick(); return kick;
      },
      end() { if (dead) return; dead = true; off.forEach((f) => f()); }
    };
  }
  /* A canvas that is drawn in points and stays sharp. */
  function pen(el) {
    const w = +el.dataset.w, h = +el.dataset.h, k = Math.min(2, devicePixelRatio || 1) * 1.25;
    el.width = Math.round(w * k); el.height = Math.round(h * k);
    const c = el.getContext('2d');
    return { c, w, h, clear() { c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, w, h); return c; },
      at(e) { const b = el.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * w, (e.clientY - b.top) / b.height * h]; } };
  }
  const canvas = (w, h, cls) => `<canvas class="${cls || ''}" data-w="${w}" data-h="${h}" style="aspect-ratio:${w}/${h}" aria-hidden="true"></canvas>`;
  const stage = (name, inner, hint) => `<div class="stage-inner k4 k4s-${name}" id="d">${inner}<p class="k4-out" data-out aria-live="polite">${hint || ''}</p></div>`;
  const group = (label, items, on, attr) => `<div class="k4-seg" role="group" aria-label="${label}">${items.map((x, i) => `<button type="button" data-${attr || 'seg'}="${i}" aria-pressed="${i === on}">${x}</button>`).join('')}</div>`;
  const press = (list, i) => list.forEach((b, k) => b.setAttribute('aria-pressed', k === i));

  window.V4K = { TAU, calm, clamp, sat, mix, fract, smooth, esc, $, $$, rgb, blend, fade, disc, arc, poly, drop, cube, spring, life, pen, canvas, stage, group, press };

  /* ascii_art: a turning drop, a heart and a swell, poured in row by row */
  const COLS = 50, ROWS = 24, INK = ' .:-=+*o8#';
  const ART = [
    (x, y, t) => {
      const Y = y * 1.62 - .58, r = Y < -.5 ? (Y + 2) * .5774 : Math.sqrt(Math.max(0, 1 - Y * Y)), X = x * 1.9;
      if (Math.abs(X) >= r || Y < -2 || Y > 1) return 0;
      const a = Math.asin(X / r), light = cos(a + .7) * (Y < -.5 ? .8 : .65 + .35 * cos(Y * 1.2 + .5)), band = sin((a + t * 1.1) * 3 + Y * 4);
      return sat(.18 + light * .62 + (band > .55 ? .3 : 0));
    },
    (x, y, t) => {
      const beat = 1 + .07 * Math.pow(sin(t * 3.2), 6), X = x * 2.05 / beat, Y = -(y * 1.36 - .1) / beat, q = X * X + Y * Y - 1, f = q * q * q - X * X * Y * Y * Y;
      return f > 0 ? 0 : sat(.35 + .6 * (1 - Math.hypot(X + .35, Y - .45)) + .25);
    },
    (x, y, t) => {
      const s = .25 * sin(x * 4 + t * 1.5) + .12 * sin(x * 9 - t * 2.2), d = y - s;
      if (d < -.06) return Math.hypot(x - .5, (y + .62) * .95) < .22 ? .95 : 0;
      return d < .05 ? 1 : sat(.3 + .35 * sin(d * 14 - t * 2 + x * 3) + .15);
    }
  ];
  const ascii_art = {
    html: () => stage('ascii', `<div class="k4-ascii-field"><pre role="img" aria-label="Picture made of characters">${Array.from({ length: ROWS }, () => '<i></i>').join('')}</pre></div>${group('Picture', ['Drop', 'Heart', 'Swell'], 0)}`, 'Pick a picture to pour it again'),
    mount(d, out) {
      const L = life(), rows = $$('pre i', d), segs = $$('[data-seg]', d); let which = 0, from = 0, t0 = 0;
      const kick = L.loop(d, (t) => {
        t0 = t; const wet = calm ? ROWS : Math.min(ROWS, Math.floor((t - from) * 26));
        rows.forEach((el, r) => {
          let s = ''; const y = (r + .5) / ROWS * 2 - 1;
          for (let i = 0; i < COLS; i++) { const k = ART[which]((i + .5) / COLS * 2 - 1, y, t); s += k ? INK[Math.max(1, Math.round(k * 9))] : ' '; }
          el.textContent = s; el.style.opacity = r < ROWS - wet ? .22 : 1;
        });
      });
      segs.forEach((b, i) => L.on(b, 'click', () => { which = i; from = t0; press(segs, i); out(b.textContent + ', ' + COLS + ' characters wide'); kick(); }));
      return L.end;
    }
  };

  /* text_hover_effect: letters on blocks that rise under the pointer */
  const text_hover_effect = {
    html: () => stage('organ', `<div class="k4-organ-row" tabindex="0" role="group" aria-label="Letters. Use the left and right arrow keys."></div><label class="k4-field"><span>Your word</span><input type="text" maxlength="14" value="Heartbeat" autocomplete="off" spellcheck="false"></label>`, 'Move across the letters'),
    mount(d, out) {
      const L = life(), row = $('.k4-organ-row', d), input = $('input', d); let hot = -1, cells = [];
      const lift = (i) => { if (!cells.length) return; hot = clamp(i, 0, cells.length - 1); cells.forEach((c, k) => { c.dataset.near = Math.min(3, Math.abs(k - hot)); }); };
      const fill = () => { const s = [...(input.value || 'Type')]; row.style.setProperty('--n', Math.max(5, s.length)); row.innerHTML = s.map((c) => `<span data-near="3"><b>${c === ' ' ? '&nbsp;' : esc(c)}</b><i></i></span>`).join(''); cells = $$('span', row); lift(s.length >> 1); };
      fill(); L.on(input, 'input', fill);
      L.on(row, 'pointermove', (e) => { let best = 0, far = 1e9; cells.forEach((c, i) => { const b = c.getBoundingClientRect(), q = Math.abs(e.clientX - b.left - b.width / 2); if (q < far) { far = q; best = i; } }); if (best !== hot) { lift(best); out('Lifting “' + cells[best].textContent.trim() + '”'); } });
      L.on(row, 'keydown', (e) => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); lift(hot + s); out('Lifting “' + cells[hot].textContent.trim() + '”'); } });
      return L.end;
    }
  };

  /* container_text_flip: words on a rolling block */
  const WORDS = ['Blood', 'patience', 'colour', 'care'];
  const container_text_flip = {
    html: () => stage('roll', `<div class="k4-roll-line"><span>Made with</span><button type="button" class="k4-roll-box" aria-label="Roll to the next word"><span class="k4-roll-cube">${[0, 1, 2, 3].map((i) => `<b style="--i:${i}">${WORDS[i]}</b>`).join('')}</span></button></div>`, 'Press the block to roll it'),
    mount(d, out) {
      const L = life(), box = $('.k4-roll-box', d), cubeEl = $('.k4-roll-cube', d), faces = $$('b', cubeEl); let n = 0;
      const fit = () => { const f = faces[n % 4]; box.style.width = f.scrollWidth + 'px'; faces.forEach((x, i) => x.classList.toggle('is-front', i === n % 4)); cubeEl.style.setProperty('--n', n); };
      const roll = () => { n++; fit(); };
      fit(); if (document.fonts) document.fonts.ready.then(fit);
      L.on(box, 'click', () => { roll(); out('Made with ' + WORDS[n % 4]); });
      if (!calm) L.every(2400, () => { if (!box.matches(':hover, :focus-visible')) roll(); });
      return L.end;
    }
  };

  /* tilt_card: a thick card with a layered picture */
  const tilt_card = {
    html: () => stage('tilt', `<div class="k4-tilt-room"><article class="k4-tilt-card">${Array.from({ length: 9 }, (_, i) => `<i class="k4-slab" style="--z:${-(i + 1) * 4}px"></i>`).join('')}<div class="k4-tilt-face"><div class="k4-tilt-scene" aria-hidden="true"><i class="sun"></i><i class="hill a"></i><i class="hill b"></i><i class="bead"></i></div><div class="k4-tilt-copy"><h3>Evening over the hills</h3><p>Four layers, each moving at its own speed.</p><button type="button" class="k4-btn">Save scene</button></div></div></article></div>`, 'Move across the card'),
    mount(d, out) {
      const L = life(), room = $('.k4-tilt-room', d), card = $('.k4-tilt-card', d), btn = $('.k4-btn', d), x = spring(-.5, 120, 13), y = spring(-.5, 120, 13);
      const kick = L.loop(room, (t, dt) => { const a = x.step(dt), b = y.step(dt); card.style.setProperty('--x', x.x.toFixed(4)); card.style.setProperty('--y', y.x.toFixed(4)); return a || b; });
      L.on(room, 'pointermove', (e) => { const r = room.getBoundingClientRect(); x.to = (e.clientX - r.left) / r.width * 2 - 1; y.to = (e.clientY - r.top) / r.height * 2 - 1; kick(); });
      L.on(room, 'pointerleave', () => { x.to = y.to = -.5; kick(); });
      let saved = false; L.on(btn, 'click', () => { saved = !saved; btn.textContent = saved ? 'Scene saved' : 'Save scene'; out(saved ? 'Saved' : 'Removed'); });
      return L.end;
    }
  };

  /* cards_block: three stories, three drawings */
  const STORY = [
    ['The first drop of rain', 'It lands at about nine metres a second and the whole pond hears about it.'],
    ['Three steps up', 'Six cubes make a staircase.'],
    ['Where two tides meet', 'Neither one gives way.']
  ];
  function story(c, i, w, h, t, p) {
    if (i === 0) {
      const x = w * .58; for (let k = 0; k < 6; k++) { const u = fract((k + t * .55) / 6); arc(c, x, h * .62, 58 + u * 168, 0, TAU, 9, blend(p.accent, p.deep, .36 * (1 - u))); }
      drop(c, x, h * .62 - Math.abs(sin(t * 1.7)) * 9, 26, p.on);
    } else if (i === 1) {
      for (let a = 0; a < 3; a++) for (let b = 0; b <= a; b++) { const s = h * .112; cube(c, w * .5 + (a - 1) * s * 2.84, h * .8 - b * s * 1.76 - Math.max(0, sin(t * 2.4 - a * .8)) * 7, s, .5, -.5, p.accent, p.on, p.deep); }
    } else {
      disc(c, w * .66, h * (.3 + .03 * sin(t)), h * .15, p.spark);
      disc(c, w * (.24 + .05 * sin(t * .9)), h * 1.04, h * .62, p.accent); disc(c, w * (.82 - .05 * sin(t * .9)), h * 1.16, h * .7, blend(p.accent, p.deep, .4));
    }
  }
  const cards_block = {
    html: () => stage('story', `<div class="k4-story">${STORY.map((s, i) => `<button type="button" class="k4-story-card" data-i="${i}" aria-pressed="false"><span class="k4-story-field f${i}">${canvas(i ? 200 : 310, 178)}</span><span class="k4-story-copy"><b>${s[0]}</b><span>${s[1]}</span></span></button>`).join('')}</div>`, 'Point at a card to set it moving'),
    mount(d, out) {
      const L = life(), cards = $$('.k4-story-card', d);
      cards.forEach((el, i) => {
        const g = pen($('canvas', el)), run = spring(0, 60, 15); let t = 0;
        const kick = L.loop(el, (_, dt, p) => { const m = run.step(dt); t += dt * run.x; story(g.clear(), i, g.w, g.h, t, p); return m || run.x > .01; });
        L.on(el, 'pointerenter', () => { run.to = 1; kick(); }); L.on(el, 'pointerleave', () => { run.to = 0; kick(); });
        L.on(el, 'focus', () => { run.to = 1; kick(); }); L.on(el, 'blur', () => { run.to = 0; kick(); });
        L.on(el, 'click', () => { press(cards, i); out('Chose “' + STORY[i][0] + '”'); });
      });
      return L.end;
    }
  };

  /* comet_card: a comet that passes behind and in front of a planet */
  function comet(c, w, h, head, p) {
    const x0 = w / 2, y0 = h * .52;
    for (let i = 0; i < 9; i++) disc(c, fract(i * .7549 + .1) * w, fract(i * .5698 + .2) * h, 1.6 + fract(i * .53) * 2, p.on);
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 47; j >= 0; j--) {
        const a = head - j * .032; if ((sin(a) > 0) !== (pass === 1)) continue;
        const u = 1 - j / 48, ox = cos(a) * w * .41, oy = sin(a) * h * .17;
        disc(c, x0 + ox * .94 - oy * .34, y0 + oy * .94 + ox * .34, (1.5 + 10 * u * u) * (1 + sin(a) * .28), j ? blend(p.spark, p.on, (u - .7) * 2) : p.on);
      }
      if (!pass) { const r = h * .27; disc(c, x0, y0, r, blend(p.accent, p.deep, .35)); disc(c, x0 - r * .1, y0 - r * .1, r * .86, p.accent); disc(c, x0 - r * .36, y0 - r * .34, r * .2, blend(p.accent, p.on, .4)); }
    }
  }
  const comet_card = {
    html: () => stage('comet', `<article class="k4-comet-card"><div class="k4-comet-sky">${canvas(320, 230)}</div><h3>Once every 76 years</h3><p>Halley’s comet is next due in 2061.</p><button type="button" class="k4-btn" aria-pressed="false">Hold it still</button></article>`, 'Point at the sky to speed it up'),
    mount(d, out) {
      const L = life(), g = pen($('canvas', d)), sky = $('.k4-comet-sky', d), btn = $('.k4-btn', d), pace = spring(1, 40, 12); let a = 2.2, held = false;
      const kick = L.loop(sky, (_, dt, p) => { const m = pace.step(dt); if (!calm) a += dt * 1.5 * pace.x; comet(g.clear(), g.w, g.h, a, p); return m || pace.to > 0; });
      const set = (v) => { pace.to = held ? 0 : v; kick(); };
      L.on(sky, 'pointerenter', () => set(2.6)); L.on(sky, 'pointerleave', () => set(1));
      L.on(btn, 'click', () => { held = !held; btn.setAttribute('aria-pressed', held); btn.textContent = held ? 'Let it go' : 'Hold it still'; out(held ? 'Holding' : 'Moving'); set(1); });
      return L.end;
    }
  };

  /* draggable_card: a card on a neck of liquid */
  const draggable_card = {
    html: () => stage('pull', `<div class="k4-pull">${canvas(380, 270)}<button type="button" class="k4-pull-card" aria-label="Pull me away. Drag, or use the arrow keys.">Pull me away</button></div>`, 'Drag it anywhere. Press Escape to send it home.'),
    mount(d, out) {
      const L = life(), box = $('.k4-pull', d), card = $('.k4-pull-card', d), g = pen($('canvas', d)), x = spring(0, 150, 9), y = spring(0, 150, 9); let grab = null;
      const CW = 148, CH = 96, P = 16, maxX = g.w - CW - P * 2, maxY = g.h - CH - P * 2;
      const kick = L.loop(box, (t, dt, p) => {
        let m = true; if (!grab) { const a = x.step(dt), b = y.step(dt); m = a || b; }
        const c = g.clear(), hx = P + CW / 2, hy = P + CH / 2, tx = hx + x.x, ty = hy + y.x, thin = sat(Math.hypot(x.x, y.x) / 190), home = mix(46, 30, thin);
        disc(c, hx, hy, home + 11, p.selected);
        for (let i = 0; i <= 70; i++) { const u = i / 70; disc(c, mix(hx, tx, u), mix(hy, ty, u), mix(home, 40, u) * (1 - sin(u * Math.PI) * thin * .84), p.accent); }
        const k = box.clientWidth / g.w; card.style.transform = `translate(${(P + x.x) * k}px,${(P + y.x) * k}px) scale(${k})`;
        return m;
      });
      const go = (ax, ay) => { x.to = clamp(ax, 0, maxX); y.to = clamp(ay, 0, maxY); };
      L.on(card, 'pointerdown', (e) => { const q = g.at(e); grab = [q[0] - x.x, q[1] - y.x]; card.setPointerCapture(e.pointerId); kick(); });
      L.on(card, 'pointermove', (e) => { if (!grab) return; const q = g.at(e); go(q[0] - grab[0], q[1] - grab[1]); const ox = x.x, oy = y.x; x.x = x.to; y.x = y.to; x.v = clamp((x.x - ox) * 30, -700, 700); y.v = clamp((y.x - oy) * 30, -700, 700); out('Pulled ' + Math.round(Math.hypot(x.x, y.x)) + ' points'); kick(); });
      const free = () => { if (!grab) return; grab = null; kick(); };
      go(178, 126); L.on(card, 'pointerup', free); L.on(card, 'pointercancel', free); L.on(window, 'resize', () => kick());
      L.on(card, 'keydown', (e) => { const s = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key]; if (s) { e.preventDefault(); go(x.to + s[0], y.to + s[1]); out('Pulled ' + Math.round(Math.hypot(x.to, y.to)) + ' points'); kick(); } else if (e.key === 'Escape') { go(0, 0); out('Home again'); kick(); } });
      return L.end;
    }
  };

  /* footer_four_grids: a red brand panel and four tiles */
  const LINKS = [['Product', 'Components', 'Palettes', 'Releases'], ['Learn', 'Guides', 'Examples', 'Questions'], ['Company', 'Our story', 'Jobs'], ['Help', 'Contact', 'Report a bug']];
  const footer_four_grids = {
    html: () => stage('foot', `<div class="k4-foot"><div class="k4-foot-brand">${canvas(320, 260)}<strong>Red UI Kit</strong><span>© Red UI Kit. MIT license.</span></div>${LINKS.map((g) => `<nav class="k4-foot-tile" aria-label="${g[0]}"><b>${g[0]}</b>${g.slice(1).map((x) => `<a href="#">${x}</a>`).join('')}</nav>`).join('')}</div>`, 'Pick a link'),
    mount(d, out) {
      const L = life(), g = pen($('canvas', d)), panel = $('.k4-foot-brand', d);
      L.loop(panel, (t, dt, p) => { const c = g.clear(), s = sin(t * .7) * 9; disc(c, g.w * .9, 26 + s * .4, 64, p.spark); disc(c, g.w * .16 + s, g.h + 96, 150, blend(p.accent, p.deep, .22)); disc(c, g.w * .84 - s, g.h + 110, 150, blend(p.accent, p.deep, .4)); });
      $$('a', d).forEach((a) => L.on(a, 'click', (e) => { e.preventDefault(); out('Opened ' + a.textContent); }));
      return L.end;
    }
  };

  window.V04_DEMOS = Object.assign(window.V04_DEMOS || {}, { ascii_art, text_hover_effect, container_text_flip, tilt_card, cards_block, comet_card, draggable_card, footer_four_grids });
})();
