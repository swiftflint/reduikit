/* Red UI Kit: A ball of beads that shows what a voice assistant is doing. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function ball(c, s, amp, x0, y0, big, t, front, p) {
    for (let i = 0; i < 220; i++) {
      let y = 1.0 - 2.0 * (i + 0.5) / 220.0;
      let r = sqrt(1.0 - y * y);
      let band = floor((y + 1.0) * 3.5);
      let spin = t * 0.45 + pick(s == 2.0, pick(band % 2.0 == 0.0, t * 0.9, t * -1.3), 0.0);
      let a = i * 2.399963 + spin;
      let x = cos(a) * r;
      let z = sin(a) * r;
      let out = 1.0 + 0.025 * sin(t * 1.7);
      let gap = 0.0;
      if (s == 1.0) { out = 1.0 - amp * 0.34 * smooth(1.0 - sqrt((x - 0.15) * (x - 0.15) + (y + 0.1) * (y + 0.1)) * 1.3) * (0.75 + 0.25 * sin(t * 7.0)) * pick(z > 0.0, 1.0, 0.0) + 0.04 * sin(y * 9.0 + t * 5.0) * amp }
      if (s == 3.0) { out = 0.9 + amp * 0.34 * mag(sin(x * 3.0 + t * 5.0) * sin(y * 4.0 - t * 3.6)) }
      if (s == 4.0) { gap = pick(y > 0.0, 0.26, -0.26) * smooth(sin(t * 1.9) * 1.4 + 0.5) }
      let pitch = y * 0.93 - z * 0.36;
      let depth = z * 0.93 + y * 0.36;
      if (depth > 0.0 == front) {
        let lit = s == 0.0 && band % 7.0 == 3.0 || s == 1.0 && out < 0.93 || s == 2.0 && band % 2.0 == 0.0 || s == 3.0 && out > 0.99 + amp * 0.06 || s == 4.0 && mag(y) < 0.3;
        let ink = tint(lit, p.on_accent, p.accent);
        disc(c, x0 + x * out * big, y0 + (pitch * out + gap) * big, big * (0.088 + 0.03 * depth), blend(ink, deep(p), pick(front, 0.16 * (1.0 - depth), 0.38)));
      }
    }
  }
  A.add('dot_sphere_orb', {
    w: 260, h: 240, label: "A voice assistant shown as a ball of beads", args: [1, 0.6],
    bg: (p) => p.spark,
    controls: [{"label": "State", "arg": 0, "options": ["Idle", "Listening", "Thinking", "Speaking", "Working"]}, {"label": "Voice", "arg": 1}], snap: [0],
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [state, amplitude] = args;
      let s = wrap(state, 5);
      let amp = sat(amplitude);
      let x0 = w * 0.5;
      let y0 = h * 0.47;
      let big = h * 0.34;
      oval(c, x0, h * 0.93, big * (0.8 + 0.1 * sin(t * 1.7)), h * 0.028, blend(p.spark, deep(p), 0.24));
      ball(c, s, amp, x0, y0, big, t, false, p);
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [state, amplitude] = args;
      let s = wrap(state, 5);
      let amp = sat(amplitude);
      let x0 = w * 0.5;
      let y0 = h * 0.47;
      let big = h * 0.34;
      ball(c, s, amp, x0, y0, big, t, true, p);
    } }
    ]
  });
  A.demo('dot_sphere_orb');
})();
