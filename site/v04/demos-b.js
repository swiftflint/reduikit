/* Red UI Kit previews, set B: light, dots, cells, drops, a running bead and a round menu. */
(function () {
  'use strict';
  const { TAU, calm, clamp, sat, mix, fract, smooth, esc, $, $$, blend, disc, arc, drop, spring, life, pen, canvas, stage, press } = window.V4K;
  const sin = Math.sin, cos = Math.cos;

  /* backlight */
  const backlight = {
    html: () => stage('lamp', `<div class="k4-lamp">${canvas(360, 290)}<div class="k4-lamp-foot"><b>Evening light</b><strong>70%</strong></div></div><label class="k4-field"><span>Brightness</span><input type="range" min="0" max="100" value="70"></label>`, ''),
    mount(d) {
      const L = life(), box = $('.k4-lamp', d), g = pen($('canvas', d)), range = $('input', d), num = $('strong', d), s = spring(0, 70, 9); s.to = .7;
      const kick = L.loop(box, (t, dt, p) => {
        s.step(dt); const c = g.clear(), x = g.w / 2, y = g.h * .66, v = clamp(s.x, 0, 1.15);
        const ink = [p.selected, p.cool, p.accent, blend(p.accent, p.spark, .55), p.spark];
        ink.forEach((k, i) => { const n = 5 - i; drop(c, x, y, 28 + n * (2 + 12 * v) + sin(t * 2.2 + i * .9) * v * 1.6, k, sin(t * 1.3 + i * .5) * .035 * v * n * .5); });
        drop(c, x, y, 28, p.deep);
      });
      L.on(range, 'input', () => { s.to = range.value / 100; num.textContent = range.value + '%'; kick(); });
      return L.end;
    }
  };

  /* dither_grid */
  const STEP = [.125, .625, .875, .375];
  const dither_grid = {
    html: () => stage('pond', `<div class="k4-pond">${canvas(600, 330)}</div>`, 'Move to steer the rings. Press to drop a stone.'),
    mount(d, out) {
      const L = life(), g = pen($('canvas', d)), box = $('.k4-pond', d), C = 40, R = 22, cell = 15, x = spring(C / 2, 50, 11), y = spring(R / 2, 50, 11); let held = false, rings = [], now = 0, n = 0;
      const kick = L.loop(box, (t, dt, p) => {
        now = t; if (!held) { x.to = C * (.5 + .28 * cos(t * .5)); y.to = R * (.5 + .24 * sin(t * .7)); }
        x.step(dt); y.step(dt); rings = rings.filter((r) => t - r.t < 3);
        const c = g.clear();
        for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) {
          const dist = Math.hypot(i + .5 - x.x, j + .5 - y.x); let v = 1.12 * (.5 + .5 * cos(dist * .62 - t * 2.6)) / (1 + dist * .022);
          for (const r of rings) { const e = Math.hypot(i + .5 - r.x, j + .5 - r.y) - (t - r.t) * 14; v += Math.exp(-e * e * .35) * (1 - (t - r.t) / 3); }
          const k = Math.min(3, Math.floor(v * 3 + STEP[j % 2 * 2 + i % 2]));
          disc(c, (i + .5) * cell, (j + .5) * cell, cell * (.16 + k * .1), [p.selected, p.cool, p.spark, p.accent][k]);
        }
      });
      const at = (e) => { const q = g.at(e); return [q[0] / cell, q[1] / cell]; };
      L.on(box, 'pointermove', (e) => { held = true; [x.to, y.to] = at(e); kick(); }); L.on(box, 'pointerleave', () => { held = false; });
      L.on(box, 'pointerdown', (e) => { const q = at(e); rings.push({ x: q[0], y: q[1], t: now - (calm ? .5 : 0) }); n++; out(n === 1 ? 'One stone dropped' : n + ' stones dropped'); kick(); });
      return L.end;
    }
  };

  /* particle_field */
  const particle_field = {
    html: () => stage('vessel', `<div class="k4-vessel">${canvas(640, 320)}</div><label class="k4-field"><span>Cells</span><input type="range" min="6" max="96" value="54"><b>54</b></label>`, 'Put the pointer in the flow and the cells go round it'),
    mount(d) {
      const L = life(), g = pen($('canvas', d)), box = $('.k4-vessel', d), range = $('input', d), num = $('.k4-field b', d); let n = 54, mouse = null; const push = spring(0, 60, 12);
      const kick = L.loop(box, (t, dt, p) => {
        const c = g.clear(), w = g.w, h = g.h, T = t * 60; push.to = mouse ? 1 : 0; push.step(dt); const m = mouse || L.last || [0, 0]; L.last = m;
        for (let layer = 0; layer < 3; layer++) for (let i = layer; i < n; i += 3) {
          const near = layer / 2, x0 = fract(i * .7549 + T * (.0009 + near * .0021)) * (w + 90) - 45;
          let x = x0, y = h * (.06 + fract(i * .5698 + .13) * .88) + sin(x0 * .014 + T * .02 + i) * 11;
          const dx = x - m[0], dy = y - m[1], q = Math.hypot(dx, dy) || 1, far = 92; if (q < far) { const k = (far - q) * push.x * .9; x += dx / q * k; y += dy / q * k; }
          if (i % 7 === 3) { disc(c, x, y, 3.5 + near * 5, p.spark); continue; }
          const r = 11 + near * 19 + fract(i * .71) * 6, rim = layer ? blend(p.accent, p.on, .1 + near * .28) : blend(p.accent, p.deep, .28), turn = T * .02 + i;
          c.save(); c.translate(x, y); c.rotate(turn * .4); c.scale(1, .8 + .2 * sin(turn)); disc(c, 0, 0, r, rim); disc(c, sin(turn) * r * .1, r * .06, r * .48, blend(rim, p.accent, .75)); c.restore();
        }
      });
      L.on(box, 'pointermove', (e) => { mouse = g.at(e); kick(); }); L.on(box, 'pointerleave', () => { mouse = null; kick(); });
      L.on(range, 'input', () => { n = +range.value; num.textContent = n; kick(); });
      return L.end;
    }
  };

  /* magic_card */
  const magic_card = {
    html: () => stage('magnet', `<article class="k4-magnet">${canvas(380, 190)}<div class="k4-magnet-copy"><h3>They all turn to you</h3><p>Every drop points at the pointer, and the near ones swell.</p><button type="button" class="k4-btn">Follow along</button></div></article>`, 'Move across the card'),
    mount(d, out) {
      const L = life(), box = $('.k4-magnet', d), g = pen($('canvas', d)), btn = $('.k4-btn', d), x = spring(.5, 90, 13), y = spring(.4, 90, 13); let inside = false, on = false;
      const kick = L.loop(box, (t, dt, p) => {
        if (!inside) { x.to = .5 + .36 * cos(t * .8); y.to = .5 + .32 * sin(t * 1.1); } x.step(dt); y.step(dt);
        const c = g.clear(), cols = 12, s = g.w / cols;
        for (let j = 0; j < 5; j++) for (let i = 0; i < cols; i++) {
          const cx = (i + .5) * s, cy = 25 + j * 35, dx = x.x * g.w - cx, dy = y.x * g.h - cy, k = smooth(1 - Math.hypot(dx, dy) / 165);
          drop(c, cx, cy, 3.8 + 6.2 * k, k > .62 ? p.accent : blend(p.selected, p.spark, k * 1.7), Math.atan2(dy, dx) + Math.PI / 2);
        }
      });
      L.on(box, 'pointermove', (e) => { inside = true; const b = box.getBoundingClientRect(); x.to = (e.clientX - b.left) / b.width; y.to = (e.clientY - b.top) / (b.width / 2); kick(); });
      L.on(box, 'pointerleave', () => { inside = false; kick(); });
      L.on(btn, 'click', () => { on = !on; btn.textContent = on ? 'Following' : 'Follow along'; out(on ? 'You are following' : 'You stopped following'); });
      return L.end;
    }
  };

  /* border_beam: one point on the channel, 0..1 clockwise from the top left */
  function channel(s, w, h) {
    const m = 15, r = 18, q = 4, e = Math.PI / 2, run = [w - 2 * m - 2 * r, e * r, h - 2 * m - 2 * r, e * r, w - 2 * m - r - q, e * q, h - 2 * m - r - q, e * r];
    let d = s * run.reduce((a, b) => a + b, 0), i = 0; while (i < 7 && d >= run[i]) d -= run[i++];
    const R = i === 5 ? q : r, S = sin(d / R) * R, C = cos(d / R) * R;
    return [[m + r + d, m], [w - m - r + S, m + r - C], [w - m, m + r + d], [w - m - r + C, h - m - r + S], [w - m - r - d, h - m], [m + q - S, h - m - q + C], [m, h - m - q - d], [m + r - C, m + r - S]][i];
  }
  const border_beam = {
    html: () => stage('lap', `<article class="k4-lap">${canvas(420, 220)}<div><h3>One lap a minute?</h3><p>This one does it in <b>five</b> seconds.</p><button type="button" class="k4-btn">Go faster</button></div></article>`, 'Laps done: 0'),
    mount(d, out) {
      const L = life(), box = $('.k4-lap', d), g = pen($('canvas', d)), btn = $('.k4-btn', d), word = $('b', box), pace = spring(.2, 30, 11); let s = calm ? .62 : 0, laps = 0, fast = false;
      const kick = L.loop(box, (t, dt, p) => {
        pace.step(dt); if (!calm) s += dt * pace.x; if (Math.floor(s) > laps) { laps = Math.floor(s); out('Laps done: ' + laps); }
        const c = g.clear(), w = g.w, h = g.h, at = (u) => channel(fract(u + 1), w, h);
        c.strokeStyle = p.selected; c.lineWidth = 12; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < 160; i++) c.lineTo(...at(i / 160)); c.closePath(); c.stroke();
        const len = clamp(.3 + pace.x * .5, .3, .7);
        for (let i = 0; i < 240; i++) { const u = i / 239, q = at(s - (1 - u) * len); disc(c, q[0], q[1], 1.5 + 4.5 * u, blend(p.spark, p.accent, u * 1.8 - .3)); }
        const q = at(s); disc(c, q[0], q[1], 10, p.accent); disc(c, q[0] - 3, q[1] - 3, 2.6, p.on);
      });
      L.on(btn, 'click', () => { fast = !fast; pace.to = fast ? .6 : .2; word.textContent = fast ? 'two' : 'five'; btn.textContent = fast ? 'Slow down' : 'Go faster'; kick(); });
      return L.end;
    }
  };

  /* circle_menu */
  const ITEMS = ['Write', 'Draw', 'Record', 'Share', 'Archive', 'Print'];
  const circle_menu = {
    html: () => stage('round', `<div class="k4-round" role="group" aria-label="Choose an action">${canvas(340, 340)}<button type="button" class="k4-round-hub" aria-expanded="true" aria-label="Close menu"></button>${ITEMS.map((x, i) => `<button type="button" class="k4-round-item" data-i="${i}" aria-pressed="${!i}">${x}</button>`).join('')}</div>`, 'Write'),
    mount(d, out) {
      const L = life(), box = $('.k4-round', d), g = pen($('canvas', d)), hub = $('.k4-round-hub', d), list = $$('.k4-round-item', d), n = list.length, mid = 170, item = 76, reach = mid - item / 2 - 3;
      const open = spring(0, 130, 13), turn = spring(0, 120, 14), neck = spring(1, 160, 12); let sel = 0, shown = true; open.to = 1;
      const kick = L.loop(box, (t, dt, p) => {
        const busy = [open.step(dt), turn.step(dt), neck.step(dt)].some(Boolean), c = g.clear(), o = Math.max(0, open.x);
        arc(c, mid, mid, reach * o, 0, TAU, 14 * sat(o), p.selected); disc(c, mid, mid, 46, p.accent);
        const a = turn.x * TAU / n - TAU / 4, far = reach * o * clamp(neck.x, 0, 1.1);
        for (let i = 0; i <= 50; i++) { const u = i / 50; disc(c, mid + cos(a) * far * u, mid + sin(a) * far * u, mix(46, item * .44, u) * (1 - sin(u * Math.PI) * .58 * sat(far / reach)), p.accent); }
        drop(c, mid, mid + 5, 11 + (1 - sat(o)) * 4, p.on, (1 - o) * Math.PI);
        const k = box.clientWidth / g.w;
        list.forEach((b, i) => { const q = i * TAU / n - TAU / 4; b.style.transform = `translate(${(mid + cos(q) * reach * o - item / 2) * k}px,${(mid + sin(q) * reach * o - item / 2) * k}px) scale(${k * clamp(o, .2, 1.1)})`; b.style.opacity = sat(o * 1.6 - .4); });
        return busy;
      });
      const choose = (i) => { let s = i - sel; if (s > n / 2) s -= n; if (s < -n / 2) s += n; turn.to += s; sel = i; if (!calm) neck.x = .55; press(list, i); out(ITEMS[i]); kick(); };
      list.forEach((b, i) => { L.on(b, 'click', () => choose(i)); L.on(b, 'keydown', (e) => { const s = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (s) { e.preventDefault(); const j = (i + s + n) % n; choose(j); list[j].focus(); } }); });
      L.on(hub, 'click', () => { shown = !shown; open.to = shown ? 1 : 0; hub.setAttribute('aria-expanded', shown); hub.setAttribute('aria-label', shown ? 'Close menu' : 'Open menu'); list.forEach((b) => { b.inert = !shown; }); out(shown ? ITEMS[sel] : 'Closed'); kick(); });
      L.on(window, 'resize', () => kick());
      return L.end;
    }
  };

  window.V04_DEMOS = Object.assign(window.V04_DEMOS || {}, { backlight, dither_grid, particle_field, magic_card, border_beam, circle_menu });
})();
