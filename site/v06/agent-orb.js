/* Red UI Kit: Fourteen beads that rearrange themselves into a picture of what the agent is doing. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function spot(s, i, t) {
    if (s == 4.0) {
      if (i < 8.0) {
        let a = i * TAU / 8.0 + t * 1.1;
        return [-0.3 + cos(a) * 0.52, 0.16 + sin(a) * 0.52, 0.125];
      }
      let b = i * TAU / 6.0 - t * 1.1 * 1.3333;
      return [0.55 + cos(b) * 0.33, -0.45 + sin(b) * 0.33, 0.105];
    }
    if (s == 3.0) {
      let sway = 0.13 * sin(t * 2.0);
      if (i < 10.0) {
        let a = i * TAU / 10.0 + t * 0.5;
        return [-0.16 + cos(a) * 0.55 + sway, -0.16 + sin(a) * 0.55, 0.12];
      }
      let d = 0.5 + (i - 10.0) * 0.17;
      return [-0.16 + d + sway, -0.16 + d, 0.125];
    }
    if (s == 2.0) {
      if (i < 2.0) { return [-0.86, (i - 0.5) * (0.2 + 0.3 * mag(sin(t * 5.0))), 0.13] }
      let ring = pick(i < 5.0, 1.0, pick(i < 9.0, 2.0, 3.0));
      let many = ring + 2.0;
      let first = pick(ring == 1.0, 2.0, pick(ring == 2.0, 5.0, 9.0));
      let a = ((i - first) / (many - 1.0) - 0.5) * 1.75;
      let r = ring * 0.47 + 0.07 * sin(t * 5.0 - ring * 1.4);
      return [-0.78 + cos(a) * r, sin(a) * r, 0.085 + 0.045 * most(sin(t * 5.0 - ring * 1.4), 0.0)];
    }
    if (s == 1.0) {
      let x = (i - 6.5) / 6.5;
      let lift = mag(sin(t * 3.0 + i * 0.9)) * (1.0 - x * x);
      return [x * 0.98, 0.0, 0.055 + 0.17 * lift];
    }
    if (s == 5.0) {
      let row = floor(i / 5.0);
      let col = i % 5.0;
      let on = smooth((fract(t * 0.3) * 18.0 - i) * 1.5);
      return [(col - 2.0) * 0.4, (row - 1.0) * 0.45, 0.05 + 0.09 * on];
    }
    if (s == 7.0) {
      let bar = pick(i < 2.0, 0.0, pick(i < 6.0, 1.0, pick(i < 9.0, 2.0, 3.0)));
      let first = pick(bar == 0.0, 0.0, pick(bar == 1.0, 2.0, pick(bar == 2.0, 6.0, 9.0)));
      let tall = 0.82 + 0.18 * sin(t * 1.8 + bar * 1.3);
      return [(bar - 1.5) * 0.46, 0.72 - (i - first) * 0.34 * tall, 0.15];
    }
    if (s == 6.0) {
      let row = pick(i < 5.0, 0.0, pick(i < 9.0, 1.0, pick(i < 12.0, 2.0, 3.0)));
      let first = pick(row == 0.0, 0.0, pick(row == 1.0, 5.0, pick(row == 2.0, 9.0, 12.0)));
      let drop_in = smooth((fract(t * 0.24) * 22.0 - i) * 0.9);
      let many = 5.0 - row;
      return [(i - first - (many - 1.0) * 0.5) * 0.37, 0.62 - row * 0.33 - (1.0 - drop_in) * 0.5, 0.175 * drop_in + 0.01];
    }
    if (s == 0.0) {
      if (i < 3.0) { return [(i - 1.0) * 0.36, -0.14 - 0.14 * most(sin(t * 4.0 - i * 0.8), 0.0), 0.12] }
      if (i > 11.0) { return [-0.55 - (i - 12.0) * 0.2, 0.62 + (i - 12.0) * 0.2, 0.1 - (i - 12.0) * 0.035] }
      let a = (i - 3.0) / 9.0 * TAU;
      return [cos(a) * 0.86, -0.12 + sin(a) * 0.56, 0.15];
    }
    let a = i / 14.0 * TAU + t * 0.8;
    return [sin(a) * 0.9, sin(a * 2.0) * 0.42, 0.1 + 0.04 * sin(a * 2.0 + t)];
  }
  A.add('agent_state_orb', {
    w: 240, h: 220, label: "What the agent is doing, shown with beads", args: [0, 8, 1],
    bg: (p) => p.accent,
    controls: [], snap: [0, 1], ease: 3.4,
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [action, from, morph] = args;
      let to = wrap(action, 9);
      let was = wrap(from, 9);
      let k = sat(morph);
      let u = h * 0.36;
      let x0 = w * 0.5;
      let y0 = h * 0.5;
      for (let i = 0; i < 14; i++) {
        let wait = seed(i + 2.0) * 0.4;
        let e = smooth((k - wait) / 0.6);
        let [ax, ay, ar] = spot(was, i, t);
        let [bx, by, br] = spot(to, i, t);
        let arch = sin(e * 3.1415927) * 0.3;
        let x = x0 + mix(ax, bx, e) * u;
        let y = y0 + (mix(ay, by, e) - arch) * u;
        let r = mix(ar, br, e) * u;
        let ink = tint(i % 5.0 == 2.0, p.spark, tint(i % 7.0 == 4.0, p.cool, p.on_accent));
        disc(c, x + r * 0.16, y + r * 0.34, r, blend(p.accent, deep(p), 0.34));
        disc(c, x, y, r, ink);
      }
    } }
    ]
  });
  const NAMES = ['Thinking', 'Listening', 'Speaking', 'Searching', 'Working', 'Planning', 'Building', 'Analysing', 'Processing'];
  A.D.agent_state_orb = {
    html: () => `<div class="stage-inner ra ra-small" id="d">${A.art('agent_state_orb')}<div class="ra-pick" role="group" aria-label="Action">${NAMES.map((n, i) => `<button type="button" data-a="${i}" aria-pressed="${i === 0}">${n}</button>`).join('')}</div><span class="ra-sr" aria-live="polite"></span></div>`,
    mount(el) {
      const o = A.run(el.querySelector('canvas'), 'agent_state_orb'), say = el.querySelector('.ra-sr'); let rest = 0, mine = false;
      const go = (i) => { if (i === o.goal[0]) return; o.set(1, o.goal[0]); o.set(0, i); o.jump(2, 0); o.goal[2] = 1; rest = 0; el.querySelectorAll('[data-a]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.a === i)); };
      el.querySelectorAll('[data-a]').forEach((b) => b.addEventListener('click', () => { mine = true; go(+b.dataset.a); say.textContent = NAMES[o.goal[0]]; }));
      if (!A.calm) o.tick = (dt) => { rest += dt; if (!mine && rest > 3.4) go((o.goal[0] + 1) % 9); };
      return o.stop;
    }
  };
})();
