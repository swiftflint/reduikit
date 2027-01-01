/* Red UI Kit: Station-board tiles on a bright board. Each tile drops a leaf as the message changes. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  const SET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:-&!', MAX = 12, LINES = ['Doors open', 'Platform 4', 'Blood drive', 'Free coffee', 'Gate 27'];
  A.D.split_flap_board = {
    html: () => `<div class="stage-inner ra" id="d"><div class="v6-flaps" role="img"></div><form class="ra-dock"><label class="v6-say"><span>Message</span><input type="text" maxlength="${MAX}" value="Doors open" autocomplete="off"></label><button class="ra-go">Show it</button><div class="ra-pick" role="group" aria-label="Tiles"><button type="button" data-c="1" aria-pressed="true">Red</button><button type="button" data-c="0" aria-pressed="false">Plain</button></div></form></div>`,
    mount(el) {
      const board = el.querySelector('.v6-flaps'), field = el.querySelector('input'); let cells = [], timers = [], dead = false, n = 0, touched = false, seen = true;
      const half = (k, ch) => `<i class="${k}"><em>${A.esc(ch)}</em></i>`;
      const face = (c, ch) => { c.ch = ch; c.el.innerHTML = half('t', ch) + half('b', ch); };
      function leaf(c, ch, then) {
        if (A.calm) { face(c, ch); return then(); }
        const old = c.ch; c.el.innerHTML = half('t', ch) + half('b', old) + half('t f1', old) + half('b f2', ch);
        timers.push(setTimeout(() => { if (dead) return; face(c, ch); then(); }, 150));
      }
      function show(text) {
        const s = Array.from(text).slice(0, MAX); timers.forEach(clearTimeout); timers = [];
        while (cells.length < s.length) { const d = document.createElement('div'); d.className = 'v6-flap'; board.append(d); const c = { el: d }; face(c, ' '); cells.push(c); }
        while (cells.length > Math.max(1, s.length)) cells.pop().el.remove();
        board.setAttribute('aria-label', text); board.style.setProperty('--n', cells.length);
        cells.forEach((c, i) => {
          const want = s[i] || ' ', steps = []; let k = SET.indexOf(want.toUpperCase());
          if (k > 0) for (let q = 4; q > 0; q--) steps.push(SET[(k - q + SET.length) % SET.length]); steps.push(want);
          const run = () => { if (steps.length) leaf(c, steps.shift(), run); }; if (c.ch !== want) timers.push(setTimeout(run, A.calm ? 0 : i * 55));
        });
      }
      const io = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; }); io.observe(board);
      const auto = setInterval(() => { if (!touched && seen && !document.hidden && !A.calm) { n = (n + 1) % LINES.length; field.value = LINES[n]; show(LINES[n]); } }, 4200);
      field.addEventListener('focus', () => { touched = true; });
      el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); touched = true; show(field.value || ' '); });
      el.querySelectorAll('[data-c]').forEach((b) => b.addEventListener('click', () => { board.classList.toggle('is-plain', b.dataset.c === '0'); el.querySelectorAll('[data-c]').forEach((z) => z.setAttribute('aria-pressed', z === b)); }));
      show(LINES[0]);
      return () => { dead = true; clearInterval(auto); timers.forEach(clearTimeout); io.disconnect(); };
    }
  };
})();
