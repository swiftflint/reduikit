/* Red UI Kit: A blood drop with a face that looks at the pointer and changes its expression. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function eye(c, x, y, r, gx, gy, open, wide, p) {
    if (open < 0.2) {
      curve(c, x - r, y, x, y + r * 0.5, x + r, y, r * 0.3, night(p, p.accent, 0.12));
    } else {
      disc(c, x, y, r * wide, p.on_accent);
      disc(c, x + gx * r * 0.42, y + gy * r * 0.42, r * 0.56, night(p, p.accent, 0.12));
      disc(c, x + gx * r * 0.42 - r * 0.18, y + gy * r * 0.42 - r * 0.2, r * 0.17, p.on_accent);
    }
  }
  A.add('agent_face', {
    w: 260, h: 260, label: "A friendly blood drop showing how the agent is doing", args: [0, 0, 0, 0.5],
    bg: (p) => p.spark,
    controls: [{"label": "State", "arg": 0, "options": ["Idle", "Listening", "Thinking", "Searching", "Creating", "Speaking"]}, {"label": "Voice", "arg": 3}], snap: [0], follow: true, drag: [1, 2], ease: 8,
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [state, gaze_x, gaze_y, level] = args;
      let s = wrap(state, 6);
      let gx = reach(gaze_x, -1.0, 1.0);
      let gy = reach(gaze_y, -1.0, 1.0);
      let loud = sat(level);
      let hop = pick(s == 4.0, mag(sin(t * 4.2)) * 0.05, 0.012 * sin(t * 2.0));
      let squash = pick(s == 4.0, 0.05 * cos(t * 8.4), 0.012 * sin(t * 2.0 + 1.0));
      let x0 = w * 0.5 + gx * w * 0.015;
      let y0 = h * (0.6 - hop);
      let r = h * 0.27;
      oval(c, w * 0.5, h * 0.915, r * (0.85 - hop * 3.0), h * 0.026, blend(p.spark, deep(p), 0.24));
      for (let i = 0; i < 20; i++) {
        let u = i / 20.0;
        let bow = sin(t * 1.6) * 0.10 - gx * 0.12;
        disc(c, x0 + bow * u * u * r * 1.6, y0 - u * r * 1.95 * (1.0 - squash), r * sqrt(1.0 - u) * (1.0 - u * 0.25) * (1.0 + squash), p.accent);
      }
      curve(c, x0 - r * 0.72, y0 + r * 0.28, x0 - r * 0.82, y0 - r * 0.2, x0 - r * 0.5, y0 - r * 0.6, r * 0.11, fade(p.on_accent, 0.55));
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [state, gaze_x, gaze_y, level] = args;
      let s = wrap(state, 6);
      let gx = reach(gaze_x, -1.0, 1.0);
      let gy = reach(gaze_y, -1.0, 1.0);
      let loud = sat(level);
      let hop = pick(s == 4.0, mag(sin(t * 4.2)) * 0.05, 0.012 * sin(t * 2.0));
      let squash = pick(s == 4.0, 0.05 * cos(t * 8.4), 0.012 * sin(t * 2.0 + 1.0));
      let x0 = w * 0.5 + gx * w * 0.015;
      let y0 = h * (0.6 - hop);
      let r = h * 0.27;
      let blink = pick(fract(t * 0.23) < 0.035, 0.0, 1.0);
      let lx = pick(s == 2.0, 0.55, pick(s == 3.0, sin(t * 2.6) * 0.95, gx));
      let ly = pick(s == 2.0, -0.9, pick(s == 3.0, 0.15, gy));
      let wide = pick(s == 1.0, 1.16, 1.0);
      let ex = x0 + gx * r * 0.14;
      let ey = y0 - r * 0.12 + gy * r * 0.1;
      let size = r * 0.27;
      eye(c, ex - r * 0.36, ey, size, lx, ly, pick(s == 4.0, 0.0, blink), wide, p);
      eye(c, ex + r * 0.36, ey, size, lx, ly, pick(s == 4.0, 0.0, blink), wide, p);
      let ink = night(p, p.accent, 0.12);
      let my = y0 + r * 0.42 + gy * r * 0.08;
      if (s == 0.0) { curve(c, ex - r * 0.2, my, ex, my + r * 0.2, ex + r * 0.2, my, r * 0.085, ink) }
      if (s == 1.0) { disc(c, ex, my + r * 0.03, r * (0.08 + 0.07 * loud), ink) }
      if (s == 2.0) { curve(c, ex - r * 0.16, my + r * 0.06, ex, my - r * 0.02, ex + r * 0.2, my - r * 0.04, r * 0.085, ink) }
      if (s == 3.0) { rod(c, ex - r * 0.13, my, ex + r * 0.13, my, r * 0.085, ink) }
      if (s == 4.0) {
        curve(c, ex - r * 0.27, my - r * 0.06, ex, my + r * 0.34, ex + r * 0.27, my - r * 0.06, r * 0.1, ink);
        for (let i = 0; i < 5; i++) {
          let a = t * 1.3 + i * TAU / 5.0;
          disc(c, x0 + cos(a) * r * 1.5, y0 - r * 0.3 + sin(a) * r * 0.85, r * (0.07 + 0.03 * sin(t * 5.0 + i)), tint(i % 2.0 == 0.0, p.cool, p.on_accent));
        }
      }
      if (s == 5.0) {
        let say = (0.25 + 0.75 * loud) * mag(sin(t * 7.0) * sin(t * 4.3 + 1.0));
        rod(c, ex - r * 0.12, my + r * 0.04, ex + r * 0.12, my + r * 0.04, r * (0.09 + 0.3 * say), ink);
        if (say > 0.35) { disc(c, ex, my + r * 0.04 + r * 0.1 * say, r * 0.13 * say, p.accent) }
      }
      if (s == 1.0) {
        for (let i = 0; i < 3; i++) {
          let u = fract(t * 0.7 + i / 3.0);
          arc(c, x0, y0 - r * 0.1, r * (1.12 + u * 0.45), -0.55, 0.55, r * 0.06, fade(p.cool, (1.0 - u) * smooth(u * 5.0)));
          arc(c, x0, y0 - r * 0.1, r * (1.12 + u * 0.45), 2.5916, 3.6916, r * 0.06, fade(p.cool, (1.0 - u) * smooth(u * 5.0)));
        }
      }
      if (s == 2.0) {
        for (let i = 0; i < 3; i++) {
          disc(c, x0 + r * (0.95 + i * 0.3), y0 - r * (0.95 + i * 0.28) - r * 0.06 * sin(t * 3.0 - i), r * (0.07 + i * 0.045), p.on_accent);
        }
      }
    } }
    ]
  });
  A.D.agent_face = {
    html: () => A.html('agent_face'),
    mount(el) {
      const o = A.run(el.querySelector('canvas'), 'agent_face'), box = el.querySelector('.ra-art'); A.bind(el, o);
      const look = (e) => { const b = box.getBoundingClientRect(); o.goal[1] = Math.max(-1, Math.min(1, (e.clientX - b.left - b.width / 2) / b.width * 1.6)); o.goal[2] = Math.max(-1, Math.min(1, (e.clientY - b.top - b.height * 0.55) / b.height * 1.6)); o.dirty = true; };
      window.addEventListener('pointermove', look, { passive: true });
      return () => { window.removeEventListener('pointermove', look); o.stop(); };
    }
  };
})();
