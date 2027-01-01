/* Red UI Kit: A glass jar that shows a level. The liquid tips and settles when it is moved. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function skin(x, full, lean, t, top, low) {
    let calm = smooth(full * 9.0) * smooth((1.0 - full) * 9.0 + 0.15);
    let y = low - full * (low - top);
    return least(most(y + (lean * x * 0.16 + 0.014 * sin(x * 3.4 + t * 2.6)) * (low - top) * calm, top), low);
  }
  A.add('slosh_gauge', {
    w: 240, h: 300, label: "A jar of liquid", args: [0.64, 0],
    bg: (p) => p.cool,
    controls: [],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [level, tilt] = args;
      let full = sat(level);
      let lean = reach(tilt, -1.0, 1.0);
      let x0 = w * 0.5;
      let rx = w * 0.29;
      let ry = h * 0.052;
      let top = h * 0.13;
      let low = h * 0.70;
      oval(c, x0, low + h * 0.045, rx * 1.16, ry * 1.25, blend(p.cool, deep(p), 0.26));
      oval(c, x0, low, rx, ry, blend(p.cool, p.on_accent, 0.5));
      slab(c, x0 - rx, top, rx * 2.0, low - top, blend(p.cool, p.on_accent, 0.5));
      oval(c, x0, top, rx, ry, blend(p.cool, p.on_accent, 0.72));
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [level, tilt] = args;
      let full = sat(level);
      let lean = reach(tilt, -1.0, 1.0);
      let x0 = w * 0.5;
      let rx = w * 0.29;
      let ry = h * 0.052;
      let top = h * 0.13;
      let low = h * 0.70;
      if (full > 0.004) {
        for (let i = 0; i < 20; i++) {
          let a = i / 20.0 * 2.0 - 1.0;
          let b = (i + 1.0) / 20.0 * 2.0 - 1.0;
          let ca = sqrt(1.0 - a * a) * ry;
          let cb = sqrt(1.0 - b * b) * ry;
          let ya = skin(a, full, lean, t, top, low);
          let yb = skin(b, full, lean, t, top, low);
          quad(c, x0 + a * rx, ya + ca, x0 + b * rx, yb + cb, x0 + b * rx, low + cb, x0 + a * rx, low + ca, blend(p.accent, deep(p), 0.3 * mag(a + 0.25)));
          quad(c, x0 + a * rx, ya - ca, x0 + b * rx, yb - cb, x0 + b * rx, yb + cb, x0 + a * rx, ya + ca, blend(p.accent, p.on_accent, 0.28));
        }
      }
      for (let i = 0; i < 7; i++) {
        let u = fract(t * (0.14 + 0.1 * seed(i)) + seed(i * 3.0));
        let bx = (seed(i * 5.0 + 1.0) - 0.5) * 1.3;
        let by = mix(low, skin(bx, full, lean, t, top, low), u);
        if (full > 0.1) { disc(c, x0 + bx * rx, by, h * (0.006 + 0.007 * seed(i * 2.0)), fade(p.on_accent, 0.75 * smooth((1.0 - u) * 5.0))) }
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [level, tilt] = args;
      let full = sat(level);
      let lean = reach(tilt, -1.0, 1.0);
      let x0 = w * 0.5;
      let rx = w * 0.29;
      let ry = h * 0.052;
      let top = h * 0.13;
      let low = h * 0.70;
      for (let i = 0; i < 24; i++) {
        let a = i * TAU / 24.0;
        let b = (i + 1.0) * TAU / 24.0;
        rod(c, x0 + cos(a) * rx, top + sin(a) * ry, x0 + cos(b) * rx, top + sin(b) * ry, h * 0.012, p.on_accent);
      }
      for (let i = 0; i < 11; i++) {
        let y = low - i / 10.0 * (low - top);
        let long = pick(i % 5.0 == 0.0, 0.30, 0.17);
        let a = 0.35;
        curve(c, x0 + cos(a) * rx, y + sin(a) * ry, x0 + cos(a + long * 0.5) * rx * 1.01, y + sin(a + long * 0.5) * ry * 1.03, x0 + cos(a + long) * rx, y + sin(a + long) * ry, h * 0.011, p.on_accent);
      }
      rod(c, x0 - rx * 0.8, top + h * 0.09, x0 - rx * 0.8, low - h * 0.07, w * 0.03, fade(p.on_accent, 0.6));
    } }
    ]
  });
  A.D.slosh_gauge = {
    html: () => `<div class="stage-inner ra v7-jar" id="d"><div class="ra-art" tabindex="0" role="slider" aria-label="Tank level" aria-valuemin="0" aria-valuemax="100"><canvas aria-hidden="true"></canvas><div class="v7-read"><b></b><span>Tank A</span></div></div><div class="ra-pick"><button type="button" data-l="0.15">Low</button><button type="button" data-l="0.5">Half</button><button type="button" data-l="0.92">Full</button></div></div>`,
    mount(el) {
      const o = A.run(el.querySelector('canvas'), 'slosh_gauge'), box = el.querySelector('.ra-art'), out = el.querySelector('b'); let speed = 0, drag = false, px = 0;
      const show = () => { const n = Math.round(o.goal[0] * 100); out.textContent = n + '%'; box.setAttribute('aria-valuenow', n); box.setAttribute('aria-valuetext', n + ' percent full'); };
      const to = (v) => { const n = Math.max(0, Math.min(1, v)); speed += (n - o.goal[0]) * 9; o.set(0, n); show(); };
      o.tick = (dt) => { let y = o.now[1]; speed += (-46 * y - 2.6 * speed) * dt; y += speed * dt; o.jump(1, Math.max(-1, Math.min(1, y))); };
      if (A.calm) o.tick = null;
      const at = (e) => { const b = box.getBoundingClientRect(); to((0.7 - (e.clientY - b.top) / b.height) / 0.57); speed += (e.clientX - px) * 0.09; px = e.clientX; };
      box.addEventListener('pointerdown', (e) => { drag = true; px = e.clientX; box.setPointerCapture(e.pointerId); at(e); });
      box.addEventListener('pointermove', (e) => { if (drag) at(e); });
      ['pointerup', 'pointercancel'].forEach((n) => box.addEventListener(n, () => { drag = false; }));
      box.addEventListener('keydown', (e) => { const d = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05, PageUp: 0.2, PageDown: -0.2, Home: -1, End: 1 }[e.key]; if (d) { e.preventDefault(); to(o.goal[0] + d); } });
      el.querySelectorAll('[data-l]').forEach((b) => b.addEventListener('click', () => to(+b.dataset.l)));
      show(); return o.stop;
    }
  };
})();
