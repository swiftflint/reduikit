/* Red UI Kit previews, set C: folders, trays, sidebar, tiles, calendar, terminal, code and keyboard. */
(function () {
  'use strict';
  const { TAU, calm, clamp, sat, esc, $, $$, blend, disc, arc, poly, drop, spring, life, pen, canvas, stage, group, press } = window.V4K;
  const sin = Math.sin;

  /* glass_folder_cards: a drawer of solid folders */
  const DRAWER = [['Recipes', 'Blood orange cake', 'Six eggs, four oranges'], ['Trips', 'Night train', 'Leaves at 22:40'], ['House', 'Paint for the door', 'Two tins of cherry red']];
  const glass_folder_cards = {
    html: () => stage('drawer', `<div class="k4-drawer">${DRAWER.map((f, i) => `<div class="k4-folder f${i}" style="--i:${i}"><div class="k4-folder-page"><b>${f[1]}</b></div><div class="k4-folder-body"><button type="button" data-i="${i}" aria-pressed="false">${f[0]}</button></div></div>`).join('')}</div>`, 'Pick a folder to lift it'),
    mount(d, out) {
      const L = life(), tabs = $$('button', d), folders = $$('.k4-folder', d);
      const open = (i) => { press(tabs, i); folders.forEach((f, k) => f.classList.toggle('is-up', k === i)); out(DRAWER[i][2]); };
      folders.forEach((f, i) => L.on(f, 'click', () => open(i))); open(1);
      return L.end;
    }
  };

  /* folder_stack: trays in a pile */
  const TRAYS = ['Plans', 'Receipts', 'Letters', 'Photos'];
  const folder_stack = {
    html: () => stage('trays', `<div class="k4-trays">${canvas(340, 330)}<div class="k4-trays-list">${TRAYS.map((x, i) => `<button type="button" class="t${i}" data-i="${i}" aria-pressed="false"><i></i>${x}</button>`).join('')}</div></div>`, 'Pick a tray. Pick it again to put it back.'),
    mount(d, out) {
      const L = life(), box = $('.k4-trays', d), g = pen($('canvas', d)), list = $$('button', d), pos = TRAYS.map(() => spring(0, 150, 13)); let on = 0; pos[0].to = 1;
      const kick = L.loop(box, (t, dt, p) => {
        const busy = pos.map((s) => s.step(dt)).some(Boolean), c = g.clear(), w = g.w, a = w * .33, b = a * .5, h = 20, inks = [p.accent, p.spark, p.cool, blend(p.accent, p.spark, .5)];
        for (let i = 3; i >= 0; i--) {
          const s = pos[i].x, x = w * .42 + s * w * .2, y = b + 18 + i * 44 + s * w * .1, ink = inks[i], k = .78;
          poly(c, blend(ink, p.deep, .22), [x - a, y, x, y + b, x, y + b + h, x - a, y + h]); poly(c, blend(ink, p.deep, .42), [x + a, y, x, y + b, x, y + b + h, x + a, y + h]);
          poly(c, ink, [x, y - b, x + a, y, x, y + b, x - a, y]); poly(c, blend(ink, p.deep, .16), [x, y - b * k, x + a * k, y, x, y + b * k, x - a * k, y]);
          poly(c, blend(ink, p.on, .24), [x, y - b * k + 7, x + a * k - 14, y, x, y + b * k, x - a * k + 14, y]);
        }
        return busy;
      });
      const choose = (i) => { on = on === i ? -1 : i; pos.forEach((s, k) => { s.to = k === on ? 1 : 0; }); press(list, on); out(on < 0 ? 'All trays are in' : TRAYS[on] + ' is out'); kick(); };
      press(list, 0); list.forEach((b, i) => L.on(b, 'click', () => choose(i)));
      return L.end;
    }
  };

  /* empty_state: an open box waiting for a drop */
  const empty_state = {
    html: () => stage('empty', `<div class="k4-empty">${canvas(160, 176)}<div><h3>Nothing here yet</h3><p>Add the first one and it will show up here.</p><button type="button" class="k4-btn">Add a drop</button></div></div>`, ''),
    mount(d, out) {
      const L = life(), box = $('.k4-empty', d), g = pen($('canvas', d)), btn = $('.k4-btn', d), h3 = $('h3', d), text = $('.k4-empty p', d), fill = spring(0, 80, 11); let fall = -1, n = 0;
      const kick = L.loop(box, (t, dt, p) => {
        const c = g.clear(), x = 80, y = 92, a = 68, b = 32, H = 42; fill.step(dt);
        if (fall >= 0) { fall += dt * 2.6; if (fall >= 1 || calm) { fall = -1; fill.to = n / 5; if (calm) fill.x = fill.to; } }
        poly(c, blend(p.accent, p.deep, .62), [x - a, y, x, y - b, x, y + b]); poly(c, blend(p.accent, p.deep, .48), [x, y - b, x + a, y, x, y + b]);
        const falling = () => { const q = Math.max(0, fall); drop(c, x, 44 + sin(t * 2.6) * (fall < 0 ? 4 : 0) + q * q * 60, 14 * (fall < 0 && n >= 5 ? 0 : 1), p.spark); };
        if (fill.x > .01) { const f = sat(fill.x), k = .35 + f * .6, lift = (1 - f) * 12; poly(c, p.spark, [x, y - b * k + lift, x + a * k, y + lift, x, y + b * k + lift, x - a * k, y + lift]); }
        falling();
        poly(c, p.accent, [x - a, y, x, y + b, x, y + b + H, x - a, y + H]); poly(c, blend(p.accent, p.deep, .28), [x + a, y, x, y + b, x, y + b + H, x + a, y + H]);
        return true;
      });
      L.on(btn, 'click', () => {
        if (n >= 5) { n = 0; fill.to = 0; } else { n++; fall = 0; }
        h3.textContent = n ? (n === 5 ? 'The box is full' : n + (n === 1 ? ' drop' : ' drops') + ' in the box') : 'Nothing here yet';
        text.textContent = n ? (n === 5 ? 'Empty it to start again.' : 'There is room for ' + (5 - n) + ' more.') : 'Add the first one and it will show up here.';
        btn.textContent = n === 5 ? 'Empty the box' : 'Add a drop'; kick();
      });
      return L.end;
    }
  };

  /* collapsible_sidebar */
  const PAGES = ['Today', 'Orders', 'Stock', 'People', 'Settings'];
  const collapsible_sidebar = {
    html: () => stage('side', `<div class="k4-side" data-open="true"><nav aria-label="Sample sidebar"><button type="button" class="k4-side-fold" aria-expanded="true" aria-label="Fold the sidebar"><i></i></button><span class="k4-side-plate" aria-hidden="true"></span>${PAGES.map((x, i) => `<button type="button" class="k4-side-item" data-i="${i}" aria-label="${x}"><b>${x[0]}</b><span>${x.slice(1)}</span></button>`).join('')}</nav><section><h3></h3><div class="k4-side-bars" aria-hidden="true">${'<i></i>'.repeat(7)}</div></section></div>`, 'Press the drop to fold the sidebar'),
    mount(d, out) {
      const L = life(), box = $('.k4-side', d), fold = $('.k4-side-fold', d), items = $$('.k4-side-item', d), bars = $$('.k4-side-bars i', d), h3 = $('h3', d); let open = true;
      const set = (v) => { open = v; box.dataset.open = v; fold.setAttribute('aria-expanded', v); fold.setAttribute('aria-label', v ? 'Fold the sidebar' : 'Open the sidebar'); };
      const go = (i) => { box.style.setProperty('--on', i); items.forEach((b, k) => k === i ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); h3.textContent = PAGES[i]; bars.forEach((b, k) => { b.style.height = 24 + (k * 53 + i * 37) % 74 + '%'; }); };
      if (box.clientWidth && box.clientWidth < 460) set(false);
      go(0); L.on(fold, 'click', () => { set(!open); out(open ? 'Sidebar open' : 'Sidebar folded'); });
      items.forEach((b, i) => L.on(b, 'click', () => { go(i); out('Showing ' + PAGES[i]); }));
      return L.end;
    }
  };

  /* widget_grid: four tiles that trade places */
  const TILES = [['Visitors', '184'], ['Goal', '72%'], ['Rating', '4.6'], ['Seats left', '31']];
  function tileArt(c, i, t, p) {
    const s = 72;
    if (i === 0) for (let k = 0; k < 3; k++) arc(c, s, s, 18 + k * 21 + sin(t * 2 - k) * 2, Math.PI, TAU * .75, 10, blend(p.accent, p.on, .95 - k * .28));
    else if (i === 1) { arc(c, 36, 36, 28, 0, TAU, 13, p.selected); arc(c, 36, 36, 28, -TAU / 4, -TAU / 4 + TAU * .72 * sat(t * 1.2), 13, p.accent); }
    else if (i === 2) [30, 51, 39, 66].forEach((h, k) => { const q = h * sat(t * 1.6 - k * .15); c.fillStyle = k === 3 ? p.accent : p.spark; c.beginPath(); c.roundRect(k * 18.5, s - q, 13, q, [6, 6, 6, 2]); c.fill(); });
    else for (let k = 0; k < 16; k++) disc(c, 9 + k % 4 * 18, 9 + (k >> 2) * 18, 6.5, k < 9 ? p.cool : p.selected);
  }
  const widget_grid = {
    html: () => stage('tiles', `<div class="k4-tiles">${TILES.map((x, i) => `<button type="button" class="k4-tile" data-i="${i}" aria-label="${x[0]}, ${x[1]}. Drag it, or use the arrow keys, to move it."><span>${x[0]}</span><b>${x[1]}</b>${canvas(72, 72)}</button>`).join('')}<i class="k4-hollow" hidden></i></div>`, 'Drag a tile to trade places'),
    mount(d, out) {
      const L = life(), box = $('.k4-tiles', d), tiles = $$('.k4-tile', d), hollow = $('.k4-hollow', d), at = [0, 1, 2, 3]; let held = null;
      const P = 12, slot = (s) => { const W = box.clientWidth, H = box.clientHeight, room = W - P * 3, h = (H - P * 3) / 2, w = room * (s === 0 || s === 3 ? .56 : .44); return { x: s % 2 ? W - P - w : P, y: P + (s >> 1) * (h + P), w, h }; };
      const place = (el, r) => { el.style.width = r.w + 'px'; el.style.height = r.h + 'px'; el.style.transform = `translate(${r.x}px,${r.y}px)`; };
      const lay = () => { tiles.forEach((t, i) => { if (!held || held.i !== i) place(t, slot(at[i])); }); if (held) place(hollow, slot(at[held.i])); };
      const swap = (i, s) => { const j = at.indexOf(s); if (j === i) return; at[j] = at[i]; at[i] = s; lay(); out(TILES[i][0] + ' traded with ' + TILES[j][0]); };
      box.classList.add('still'); lay(); requestAnimationFrame(() => box.classList.remove('still'));
      const ro = new ResizeObserver(lay); ro.observe(box); L.add(() => ro.disconnect());
      tiles.forEach((el, i) => {
        const g = pen($('canvas', el)); L.loop(el, (t, dt, p) => { tileArt(g.clear(), i, t, p); return i === 0 || t < 2; });
        L.on(el, 'pointerdown', (e) => { const r = slot(at[i]); held = { i, x: e.clientX, y: e.clientY, r }; el.setPointerCapture(e.pointerId); el.classList.add('is-up'); hollow.hidden = false; lay(); });
        L.on(el, 'pointermove', (e) => {
          if (!held || held.i !== i) return; const x = clamp(held.r.x + e.clientX - held.x, 2, box.clientWidth - held.r.w - 2), y = clamp(held.r.y + e.clientY - held.y, 2, box.clientHeight - held.r.h - 2);
          el.style.transform = `translate(${x}px,${y}px) scale(1.04)`; const cx = x + held.r.w / 2, cy = y + held.r.h / 2;
          const s = (cy > box.clientHeight / 2 ? 2 : 0) + (cx > box.clientWidth / 2 ? 1 : 0); if (s !== at[i]) swap(i, s);
        });
        const end = () => { if (!held || held.i !== i) return; held = null; el.classList.remove('is-up'); hollow.hidden = true; lay(); };
        L.on(el, 'pointerup', end); L.on(el, 'pointercancel', end);
        L.on(el, 'keydown', (e) => { const s = at[i], to = { ArrowLeft: s & 2, ArrowRight: s | 1, ArrowUp: s & 1, ArrowDown: s | 2 }[e.key]; if (to != null) { e.preventDefault(); swap(i, to); } });
      });
      return L.end;
    }
  };

  /* calendar_grid: 2027, Monday first */
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const calendar_grid = {
    html: () => stage('month', `<div class="k4-month"><div class="k4-month-head">${canvas(372, 112)}<strong></strong><span></span><button type="button" data-step="-1" aria-label="Previous month"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-step="1" aria-label="Next month"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div><div class="k4-month-days"></div></div>`, ''),
    mount(d, out) {
      const L = life(), head = $('.k4-month-head', d), g = pen($('canvas', d)), big = $('strong', d), name = $('.k4-month-head span', d), grid = $('.k4-month-days', d), sun = spring(.4, 60, 11); let m = 11, day = 12, n = 31;
      const kick = L.loop(head, (t, dt, p) => {
        const b = sun.step(dt), c = g.clear(), u = sun.x; disc(c, g.w * (.06 + .88 * u), 0, 22, p.spark);
        disc(c, g.w * .3, 258 - 62 * u, 160, blend(p.accent, p.deep, .22)); disc(c, g.w * .9, 238 - 62 * u, 150, blend(p.accent, p.deep, .4)); return b;
      });
      const mark = (say) => { big.textContent = day; $$('[data-day]', grid).forEach((b) => { const on = +b.dataset.day === day; b.setAttribute('aria-pressed', on); b.tabIndex = on ? 0 : -1; }); sun.to = day / n; kick(); if (say) out(MONTHS[m] + ' ' + day); };
      const draw = () => {
        n = new Date(2027, m + 1, 0).getDate(); day = Math.min(day, n); name.textContent = MONTHS[m];
        grid.innerHTML = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x) => `<i aria-hidden="true">${x}</i>`).join('') + '<u></u>'.repeat((new Date(2027, m, 1).getDay() + 6) % 7) + Array.from({ length: n }, (_, i) => `<button type="button" data-day="${i + 1}" aria-label="${MONTHS[m]} ${i + 1}"${(new Date(2027, m, i + 1).getDay() + 6) % 7 > 4 ? ' class="end"' : ''}>${i + 1}</button>`).join(''); mark();
      };
      draw(); $$('[data-step]', d).forEach((b) => L.on(b, 'click', () => { m = (m + +b.dataset.step + 12) % 12; draw(); out(MONTHS[m]); }));
      L.on(grid, 'click', (e) => { const b = e.target.closest('[data-day]'); if (b) { day = +b.dataset.day; mark(true); } });
      L.on(grid, 'keydown', (e) => { const s = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (s) { e.preventDefault(); day = clamp(day + s, 1, n); mark(true); $(`[data-day="${day}"]`, grid).focus(); } });
      return L.end;
    }
  };

  /* terminal_window: type a command */
  const SAY = {
    check: ['✓ 24 files read', '✓ nothing to fix'],
    test: ['# three tests', '✓ button sends its message', '✓ bar stays inside its track', '✗ badge overflows at 320 points', '# one to fix'],
    help: ['check looks for mistakes', 'test runs the tests', 'clear empties the window'],
  };
  const tone = (s) => s[0] === '✓' ? 'good' : s[0] === '✗' ? 'bad' : '';
  const terminal_window = {
    html: () => stage('term', `<div class="k4-term"><div class="k4-term-log" role="log" tabindex="0" aria-label="Output"></div><form><i></i><input type="text" aria-label="Command" placeholder="Type help" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40"><button type="submit" class="k4-btn">Run</button></form></div>${group('Commands', ['check', 'test', 'clear'], -1, 'cmd')}`, ''),
    mount(d) {
      const L = life(), log = $('.k4-term-log', d), form = $('form', d), input = $('input', d), jobs = new Set(); L.add(() => jobs.forEach(clearTimeout));
      const run = (raw) => {
        const cmd = raw.trim(); if (!cmd) return; if (cmd === 'clear') { jobs.forEach(clearTimeout); jobs.clear(); log.innerHTML = ''; return; }
        const b = document.createElement('div'); b.className = 'k4-term-block'; b.innerHTML = `<p><i></i>${esc(cmd)}</p>`; log.append(b);
        (SAY[cmd] || ['✗ no command called ' + cmd]).forEach((s, i) => { const id = setTimeout(() => { jobs.delete(id); const e = document.createElement('span'); e.className = tone(s); e.textContent = s; b.append(e); log.scrollTop = log.scrollHeight; }, calm ? 0 : 160 + i * 170); jobs.add(id); });
        log.scrollTop = log.scrollHeight;
      };
      run('test'); L.on(form, 'submit', (e) => { e.preventDefault(); run(input.value); input.value = ''; });
      $$('[data-cmd]', d).forEach((b) => L.on(b, 'click', () => run(b.textContent)));
      return L.end;
    }
  };

  /* code_diff: removed to the left, added to the right */
  const DIFF = ['  pub fn greet(name: str) {', '-     let text = "Hello"', '-     v.label(text)', '+     let text = "Hello, ${name}"', '+     v.label(text)', '+     v.badge("new")', '  }'];
  const code_diff = {
    html: () => stage('diff', `<div class="k4-diff"><div class="k4-diff-sum"><b class="add">3 added</b><i class="add"></i><i class="del"></i><b class="del">2 removed</b></div><ol>${DIFF.map((s, i) => { const k = s[0] === '+' ? 'add' : s[0] === '-' ? 'del' : ''; return `<li class="${k}"><div><em>${k ? (k === 'add' ? '+' : '−') : ''}</em><code>${esc(s.slice(2))}</code></div></li>`; }).join('')}</ol></div>${group('Version', ['Before', 'Both', 'After'], 1)}`, ''),
    mount(d, out) {
      const L = life(), box = $('.k4-diff', d), segs = $$('[data-seg]', d);
      segs.forEach((b, i) => L.on(b, 'click', () => { press(segs, i); box.dataset.view = ['before', 'both', 'after'][i]; out(['The code before the change', 'Both versions', 'The code after the change'][i]); }));
      return L.end;
    }
  };

  /* mechanical_keyboard */
  const KEYS = [
    [['esc', 'Escape', 44, 'a'], ...Array.from({ length: 12 }, (_, i) => ['F' + (i + 1), 'F' + (i + 1), 44, i > 3 && i < 8 ? 'm' : '']), ['scr', 'ScrollLock', 44, 'm'], ['del', 'Delete', 44, 'm'], ['lit', 'Light', 44, 'm']],
    [...'`1234567890-='].map((c, i) => [c, ['Backquote', ...'1234567890'.split('').map((x) => 'Digit' + x), 'Minus', 'Equal'][i], 44, '']).concat([['←', 'Backspace', 88, 'm'], ['pgup', 'PageUp', 44, 'm']]),
    [['tab', 'Tab', 66, 'm'], ...[...'QWERTYUIOP'].map((c) => [c, 'Key' + c, 44, '']), ['[', 'BracketLeft', 44, ''], [']', 'BracketRight', 44, ''], ['\\', 'Backslash', 66, 'm'], ['pgdn', 'PageDown', 44, 'm']],
    [['caps lock', 'CapsLock', 88, 'm'], ...[...'ASDFGHJKL'].map((c) => [c, 'Key' + c, 44, '']), [';', 'Semicolon', 44, ''], ["'", 'Quote', 44, ''], ['return', 'Enter', 88, 'a'], ['home', 'Home', 44, 'm']],
    [['shift', 'ShiftLeft', 108, 'm'], ...[...'ZXCVBNM'].map((c) => [c, 'Key' + c, 44, '']), [',', 'Comma', 44, ''], ['.', 'Period', 44, ''], ['/', 'Slash', 44, ''], ['shift', 'ShiftRight', 68, 'm'], ['↑', 'ArrowUp', 44, 'a'], ['end', 'End', 44, 'm']],
    [['ctrl', 'ControlLeft', 55, 'm'], ['option', 'AltLeft', 55, 'm'], ['⌘', 'MetaLeft', 55, 'm'], [' ', 'Space', 274, ''], ['⌘', 'MetaRight', 44, 'm'], ['fn', 'Fn', 44, 'm'], ['ctrl', 'ControlRight', 44, 'm'], ['←', 'ArrowLeft', 44, 'a'], ['↓', 'ArrowDown', 44, 'a'], ['→', 'ArrowRight', 44, 'a']]
  ];
  const SPEAK = { '←': 'Left arrow', '→': 'Right arrow', '↑': 'Up arrow', '↓': 'Down arrow', ' ': 'Space', '⌘': 'Command' }, CASES = ['Classic', 'Crimson', 'Dolch', 'Scarlet'];
  const mechanical_keyboard = {
    html: () => stage('keys', `<div class="k4-keys" data-case="0"><div class="k4-keys-strip"><i></i><span>Type something</span></div>${KEYS.map((r) => `<div class="k4-keys-row">${r.map((k) => `<button type="button" tabindex="-1" class="k4-key ${k[3]}" style="--w:${k[2]}" data-code="${k[1]}" aria-label="${k[1] === 'Backspace' ? 'Backspace' : SPEAK[k[0]] || esc(k[0])}"><span>${k[0] === ' ' ? '' : esc(k[0])}</span></button>`).join('')}</div>`).join('')}</div>${group('Case', CASES, 0)}`, 'Use your own keyboard or press the keys here'),
    mount(d, out) {
      const L = life(), box = $('.k4-keys', d), strip = $('.k4-keys-strip span', d), segs = $$('[data-seg]', d), keys = {}; let text = '';
      $$('.k4-key', d).forEach((b) => { keys[b.dataset.code] = b; }); keys.Escape.tabIndex = 0;
      const type = (code) => {
        const b = keys[code]; if (!b) return; const s = b.textContent;
        if (code === 'Backspace') text = text.slice(0, -1); else if (code === 'Escape' || code === 'Enter') text = ''; else if (code === 'Space') text += ' '; else if (/^(Key|Digit|Back|Min|Equ|Bra|Sem|Quo|Com|Per|Sla)/.test(code)) text += s.toLowerCase();
        text = text.slice(-34); strip.textContent = text || (/^(Backspace|Escape|Enter)$/.test(code) ? 'Type something' : b.getAttribute('aria-label')); box.classList.toggle('has', !!text);
      };
      const up = () => $$('.k4-key.down', box).forEach((b) => b.classList.remove('down'));
      L.on(box, 'pointerdown', (e) => { const b = e.target.closest('.k4-key'); if (b) { b.classList.add('down'); type(b.dataset.code); } });
      L.on(window, 'pointerup', up); L.on(window, 'pointercancel', up); L.on(window, 'blur', up);
      L.on(window, 'keydown', (e) => {
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return; const b = keys[e.code]; if (!b) return;
        const list = Object.values(keys), i = list.indexOf(document.activeElement);
        if (i >= 0 && /^(Enter|Space)$/.test(e.code)) { e.preventDefault(); document.activeElement.classList.add('down'); type(document.activeElement.dataset.code); return; }
        if (i >= 0 && /^Arrow(Left|Right)$/.test(e.code)) { e.preventDefault(); const q = list[clamp(i + (e.code === 'ArrowLeft' ? -1 : 1), 0, list.length - 1)]; list[i].tabIndex = -1; q.tabIndex = 0; q.focus(); return; }
        b.classList.add('down'); type(e.code);
      });
      L.on(window, 'keyup', (e) => { if (keys[e.code]) keys[e.code].classList.remove('down'); if (/^(Enter|Space)$/.test(e.code)) up(); });
      segs.forEach((b, i) => L.on(b, 'click', () => { press(segs, i); box.dataset.case = i; out(CASES[i] + ' case'); }));
      return L.end;
    }
  };

  window.V04_DEMOS = Object.assign(window.V04_DEMOS || {}, { glass_folder_cards, folder_stack, empty_state, collapsible_sidebar, widget_grid, calendar_grid, terminal_window, code_diff, mechanical_keyboard });
})();
