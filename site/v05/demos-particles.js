/* Red UI Kit: A blood drop built from beads, filling with red as the level laps inside it. A cube of beads with waves of colour passing from corner to corner. A beach ball of beads that spins in the sun. A heart of beads that beats twice, then rests. A ring of beads striped like a candy cane. A stage where beads gather into a drop, cube, sphere, heart or ring. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  const { field, flock } = A;
  A.add('particle_glyph', {
    w: 340, h: 300, label: "A drop made of beads", args: [0],
    bg: (p) => field(0.0, p),
    controls: [{"label": "Burst", "kick": 0, "to": 1, "back": 0}], ease: 3.2,
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.52;
      let r = h * 0.37;
      oval(c, x0, h * 0.915, r * (0.72 + 0.35 * b), h * 0.03, blend(field(0.0, p), deep(p), 0.24 - 0.12 * b));
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.52;
      let r = h * 0.37;
      flock(c, 0.0, x0, y0, r, t, b, 216.0, false, p);
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.52;
      let r = h * 0.37;
      flock(c, 0.0, x0, y0, r, t, b, 216.0, true, p);
    } }
    ]
  });
  A.demo('particle_glyph');
  A.add('particle_cube', {
    w: 340, h: 300, label: "A cube made of beads", args: [0],
    bg: (p) => field(1.0, p),
    controls: [{"label": "Burst", "kick": 0, "to": 1, "back": 0}], ease: 3.2,
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.47;
      let r = h * 0.47;
      oval(c, x0, h * 0.915, r * (0.72 + 0.35 * b), h * 0.03, blend(field(1.0, p), deep(p), 0.24 - 0.12 * b));
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.47;
      let r = h * 0.47;
      flock(c, 1.0, x0, y0, r, t, b, 216.0, false, p);
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.47;
      let r = h * 0.47;
      flock(c, 1.0, x0, y0, r, t, b, 216.0, true, p);
    } }
    ]
  });
  A.demo('particle_cube');
  A.add('particle_sphere', {
    w: 340, h: 300, label: "A striped ball made of beads", args: [0],
    bg: (p) => field(2.0, p),
    controls: [{"label": "Burst", "kick": 0, "to": 1, "back": 0}], ease: 3.2,
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.49;
      let r = h * 0.42;
      oval(c, x0, h * 0.915, r * (0.72 + 0.35 * b), h * 0.03, blend(field(2.0, p), deep(p), 0.24 - 0.12 * b));
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.49;
      let r = h * 0.42;
      flock(c, 2.0, x0, y0, r, t, b, 216.0, false, p);
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.49;
      let r = h * 0.42;
      flock(c, 2.0, x0, y0, r, t, b, 216.0, true, p);
    } }
    ]
  });
  A.demo('particle_sphere');
  A.add('particle_heart', {
    w: 340, h: 300, label: "A beating heart made of beads", args: [0],
    bg: (p) => field(3.0, p),
    controls: [{"label": "Burst", "kick": 0, "to": 1, "back": 0}], ease: 3.2,
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.5;
      let r = h * 0.4;
      oval(c, x0, h * 0.915, r * (0.72 + 0.35 * b), h * 0.03, blend(field(3.0, p), deep(p), 0.24 - 0.12 * b));
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.5;
      let r = h * 0.4;
      flock(c, 3.0, x0, y0, r, t, b, 216.0, false, p);
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.5;
      let r = h * 0.4;
      flock(c, 3.0, x0, y0, r, t, b, 216.0, true, p);
    } }
    ]
  });
  A.demo('particle_heart');
  A.add('particle_torus', {
    w: 340, h: 300, label: "A striped ring made of beads", args: [0],
    bg: (p) => field(4.0, p),
    controls: [{"label": "Burst", "kick": 0, "to": 1, "back": 0}], ease: 3.2,
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.48;
      let r = h * 0.43;
      oval(c, x0, h * 0.915, r * (0.72 + 0.35 * b), h * 0.03, blend(field(4.0, p), deep(p), 0.24 - 0.12 * b));
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.48;
      let r = h * 0.43;
      flock(c, 4.0, x0, y0, r, t, b, 216.0, false, p);
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [burst] = args;
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.48;
      let r = h * 0.43;
      flock(c, 4.0, x0, y0, r, t, b, 216.0, true, p);
    } }
    ]
  });
  A.demo('particle_torus');
  A.add('particle_scene', {
    w: 560, h: 360, label: "Beads on a round stage", args: [0, 0.62, 0],
    bg: (p) => field(A.sceneShape || 0.0, p),
    controls: [{"label": "Shape", "arg": 0, "options": ["Drop", "Cube", "Sphere", "Heart", "Ring"]}, {"label": "Progress", "arg": 1}, {"label": "Burst", "kick": 2, "to": 1, "back": 0}], ease: 3.2, snap: [0],
    choose(o, i, v) { o.goal[2] = 1; clearTimeout(o.swap); o.swap = setTimeout(() => { o.set(i, v); o.tint(); o.goal[2] = 0; }, A.calm ? 0 : 420); },
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [shape, phase, burst] = args;
      let s = wrap(shape, 5);
      let ph = sat(phase);
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.43;
      let r = h * 0.36;
      for (let i = 0; i < 36; i++) {
        let a = i * TAU / 36.0;
        let z = a + 0.1745329;
        let back = i >= 18.0;
        if (i < 18.0) { quad(c, x0 + cos(a) * w * 0.34, h * 0.82 + sin(a) * h * 0.085, x0 + cos(z) * w * 0.34, h * 0.82 + sin(z) * h * 0.085, x0 + cos(z) * w * 0.34, h * 0.875 + sin(z) * h * 0.085, x0 + cos(a) * w * 0.34, h * 0.875 + sin(a) * h * 0.085, tint(1.0 - (i + 0.5) / 18.0 < ph, p.accent, blend(p.accent, deep(p), 0.6))) }
        tri(c, x0, h * 0.82, x0 + cos(a) * w * 0.34, h * 0.82 + sin(a) * h * 0.085, x0 + cos(z) * w * 0.34, h * 0.82 + sin(z) * h * 0.085, tint(back, blend(p.on_accent, p.spark, 0.1), p.on_accent));
      }
      oval(c, x0, h * 0.825, w * (0.15 + 0.1 * b), h * 0.038, blend(p.on_accent, deep(p), 0.2 - 0.1 * b));
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [shape, phase, burst] = args;
      let s = wrap(shape, 5);
      let ph = sat(phase);
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.43;
      let r = h * 0.36;
      flock(c, s, x0, y0, r, t, b, 216.0, false, p);
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [shape, phase, burst] = args;
      let s = wrap(shape, 5);
      let ph = sat(phase);
      let b = sat(burst);
      let x0 = w * 0.5;
      let y0 = h * 0.43;
      let r = h * 0.36;
      flock(c, s, x0, y0, r, t, b, 216.0, true, p);
    } }
    ]
  });
  /* the field colour follows the shape, and the name sits over the picture */
  A.D.particle_scene = {
    html: () => A.html('particle_scene').replace('</canvas>', '</canvas><b class="ra-name">Drop</b>'),
    mount(el) {
      const names = ['Drop', 'Cube', 'Sphere', 'Heart', 'Ring'], tag = el.querySelector('.ra-name'), box = el.querySelector('.ra-art');
      A.sceneShape = 0; const o = A.run(el.querySelector('canvas'), 'particle_scene'), tintBase = o.tint;
      o.tint = () => { const s = o.goal[0]; A.sceneShape = s; tag.textContent = names[s]; box.dataset.s = s; tintBase(); }; o.tint();
      A.bind(el, o); return () => { clearTimeout(o.swap); A.sceneShape = 0; o.stop(); };
    }
  };
})();
