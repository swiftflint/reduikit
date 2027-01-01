/* Red UI Kit: A round button that drips its options out as red pills. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function drip(k, i) {
    let u = smooth(k * 1.75 - i * 0.15);
    return u + 0.10 * sin(u * 3.1415927) * u;
  }
  A.add('gooey_menu', {
    w: 260, h: 372, label: "", args: [0, 0],
    bg: (p) => p.surface,
    controls: [], ease: 6, snap: [1],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [progress, selected] = args;
      let k = sat(progress);
      let x0 = w * 0.5;
      let y0 = h * 0.095;
      let chosen = wrap(selected, 6);
      for (let i = 0; i < 6; i++) {
        let e = drip(k, i);
        let before = pick(i == 0.0, 0.0, drip(k, i - 1.0));
        let y = y0 + (i + 1.0) * h * 0.1373 * e;
        let up = y0 + i * h * 0.1373 * before;
        let hw = w * 0.30 * smooth(e * 2.0 - 1.0);
        if (k > 0.001) {
          for (let j = 0; j < 9; j++) {
            let u = (j + 1.0) / 10.0;
            let neck = h * 0.054 * (1.0 - smooth(e * 1.25 - 0.25) * 4.0 * u * (1.0 - u));
            if (neck > h * 0.006) { disc(c, x0, mix(up, y, u), neck, p.accent) }
          }
          rod(c, x0 - hw, y, x0 + hw, y, h * 0.108, p.accent);
        }
      }
      let done = drip(k, chosen);
      if (done > 0.6) { rod(c, x0 - w * 0.30, y0 + (chosen + 1.0) * h * 0.1373 * done, x0 + w * 0.30, y0 + (chosen + 1.0) * h * 0.1373 * done, h * 0.087 * smooth(done * 2.5 - 1.5), p.surface) }
      disc(c, x0, y0, h * 0.078, p.accent);
      let a = k * 2.3561945;
      rod(c, x0 - cos(a) * h * 0.027, y0 - sin(a) * h * 0.027, x0 + cos(a) * h * 0.027, y0 + sin(a) * h * 0.027, h * 0.013, p.on_accent);
      rod(c, x0 + sin(a) * h * 0.027, y0 - cos(a) * h * 0.027, x0 - sin(a) * h * 0.027, y0 + cos(a) * h * 0.027, h * 0.013, p.on_accent);
    } }
    ]
  });
  const ITEMS = ['Today', 'Donors', 'Stock', 'Messages', 'Reports', 'Settings'];
  A.D.gooey_menu = {
    html: () => `<div class="stage-inner ra ra-small" id="d"><div class="ra-art v6-goo"><canvas aria-hidden="true"></canvas><button type="button" class="v6-goo-go" aria-haspopup="menu" aria-expanded="false" aria-label="Menu"></button><div role="menu" aria-label="Menu" hidden>${ITEMS.map((n, i) => `<button type="button" role="menuitemradio" tabindex="-1" aria-checked="${i === 0}">${n}</button>`).join('')}</div></div><p class="v6-note" aria-live="polite">Showing Today</p></div>`,
    mount(el) {
      const o = A.run(el.querySelector('canvas'), 'gooey_menu'), go = el.querySelector('.v6-goo-go'), menu = el.querySelector('[role="menu"]'), it = [...menu.children], note = el.querySelector('.v6-note'); let timer = 0;
      o.tint = () => { el.querySelector('.ra-art').style.background = 'none'; o.dirty = true; }; o.tint();
      const open = (on, focus) => { o.goal[0] = on ? 1 : 0; go.setAttribute('aria-expanded', on); clearTimeout(timer); menu.classList.remove('is-in'); if (on) { menu.hidden = false; timer = setTimeout(() => menu.classList.add('is-in'), A.calm ? 0 : 260); if (focus) it[o.goal[1]].focus(); } else { menu.hidden = true; if (focus) go.focus(); } };
      go.addEventListener('click', (e) => open(menu.hidden, e.detail === 0 || !menu.hidden));
      it.forEach((b, i) => b.addEventListener('click', () => { o.set(1, i); it.forEach((z) => z.setAttribute('aria-checked', z === b)); note.textContent = 'Showing ' + ITEMS[i]; open(false, true); }));
      menu.addEventListener('keydown', (e) => { const at = it.indexOf(document.activeElement), to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: 5 }[e.key]; if (to != null) { e.preventDefault(); it[(to + 6) % 6].focus(); } if (e.key === 'Escape') open(false, true); if (e.key === 'Tab') open(false); });
      const away = (e) => { if (!menu.hidden && !el.querySelector('.ra-art').contains(e.target)) open(false); }; document.addEventListener('pointerdown', away);
      timer = setTimeout(() => open(true), 500);
      return () => { clearTimeout(timer); document.removeEventListener('pointerdown', away); o.stop(); };
    }
  };
})();
