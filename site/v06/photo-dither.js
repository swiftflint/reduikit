/* Red UI Kit: A poster of a red drop, a low sun and hills, printed in dots. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function scene(u, v, p) {
    let dx = (u - 0.42) * 1.3333;
    let dy = v - 0.5;
    let round = sqrt(dx * dx + dy * dy);
    let taper = (v - 0.06) * 0.56;
    if (round < 0.24 || (v > 0.06 && v < 0.42 && mag(dx) < taper)) {
      let shine = sqrt((dx + 0.09) * (dx + 0.09) + (dy - 0.02) * (dy - 0.02));
      if (shine < 0.05) { return [0.12, p.accent] }
      return [0.72 + 0.5 * (dx + 0.1) + 0.25 * dy, p.accent];
    }
    if (v > 0.8 + 0.07 * sin(u * 7.0 + 0.6)) { return [0.95, night(p, p.accent, 0.35)] }
    if (v > 0.66 + 0.09 * sin(u * 5.0 + 3.4)) { return [0.68 + (v - 0.66) * 1.2, blend(p.accent, p.spark, 0.45)] }
    let sx = (u - 0.77) * 1.3333;
    let sy = v - 0.42;
    if (sx * sx + sy * sy < 0.022) { return [0.95, p.spark] }
    return [0.62 - v * 0.5, p.cool];
  }
  function bayer(x, y) {
    let a = x % 2.0;
    let b = y % 2.0;
    let d = floor(x / 2.0) % 2.0;
    let e = floor(y / 2.0) % 2.0;
    let lo = a * 2.0 + b * 3.0 - a * b * 4.0;
    let hi = d * 2.0 + e * 3.0 - d * e * 4.0;
    return (lo * 4.0 + hi + 0.5) / 16.0;
  }
  const drawn = scene; let photo = null;
  scene = function (u, v, p) { return photo ? photo(u, v) : drawn(u, v, p); };
  A.add('photo_dither', {
    w: 400, h: 300, label: "A red drop over hills at sunset, printed in dots", args: [3, 2, 0.5],
    bg: (p) => blend(p.spark, p.on_accent, 0.82),
    controls: [{"label": "Style", "arg": 0, "options": ["Ordered", "Scattered", "Lines", "Halftone", "Two inks", "Dashes"]}, {"label": "Grain", "arg": 1, "min": 1, "max": 8, "step": 1}, {"label": "Contrast", "arg": 2}], snap: [0, 1], ease: 7,
    layers: [
    { n: 3, draw(c, t, w, h, p, args, q) {
      const [mode, cell, level] = args;
      let m = wrap(mode, 6);
      let size = whole(cell, 1, 8);
      let cols = floor(pick(size < 2.0, 32.0, 36.0 - size * 3.0));
      let rows = floor(cols * 0.75);
      let step = w / cols;
      let gain = 0.55 + sat(level) * 0.9;
      for (let j = 0; j < 8; j++) {
        for (let i = 0; i < cols; i++) {
          let row = q * 8.0 + j;
          if (row < rows) {
            let [raw, own] = scene((i + 0.5) / cols, (row + 0.5) / rows, p);
            let tone = sat((raw - 0.5) * gain + 0.5);
            let x = (i + 0.5) * step;
            let y = (row + 0.5) * step;
            let full = step * 0.47;
            if (m == 0.0 && tone > bayer(i, row)) { disc(c, x, y, full, own) }
            if (m == 1.0 && tone > seed(i + row * 37.0)) { disc(c, x, y, full * (0.7 + 0.5 * seed(i * 3.0 + row)), own) }
            if (m == 2.0) { line(c, x - step * 0.5, y + step * 0.5, x + step * 0.5, y - step * 0.5, step * 0.66 * tone, own) }
            if (m == 3.0) { disc(c, x + pick(row % 2.0 == 0.0, step * 0.25, -step * 0.25), y, step * 0.62 * sqrt(tone), own) }
            if (m == 4.0) { disc(c, x, y, step * 0.6 * sqrt(tone), tint(tone > 0.62, p.accent, p.cool)) }
            if (m == 5.0) { rod(c, x - cos(tone * 3.1) * full * 0.8, y - sin(tone * 3.1) * full * 0.8, x + cos(tone * 3.1) * full * 0.8, y + sin(tone * 3.1) * full * 0.8, step * (0.1 + 0.34 * tone), own) }
          }
        }
      }
    } }
    ]
  });
  /* the preview can also print a picture of your own; it is read in this page and sent nowhere */
  A.D.photo_dither = {
    html: () => A.html('photo_dither').replace('<button type="button" class="ra-hold"', '<label class="ra-hold ra-file">Use my photo<input type="file" accept="image/*"></label><button hidden type="button" class="ra-hold"'),
    mount(el) {
      photo = null; const o = A.run(el.querySelector('canvas'), 'photo_dither'); A.bind(el, o); o.paused = true;
      el.querySelector('input[type="file"]').addEventListener('change', (e) => {
        const f = e.target.files[0]; if (!f) return; const url = URL.createObjectURL(f), img = new Image();
        img.onload = () => {
          const k = document.createElement('canvas'), W = k.width = 96, H = k.height = 72, x = k.getContext('2d', { willReadFrequently: true }), s = Math.max(W / img.width, H / img.height);
          x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s); URL.revokeObjectURL(url);
          const d = x.getImageData(0, 0, W, H).data;
          photo = (u, v) => { const i = (Math.min(H - 1, v * H | 0) * W + Math.min(W - 1, u * W | 0)) * 4, r = d[i], g = d[i + 1], b = d[i + 2]; return [1 - (r * 0.3 + g * 0.59 + b * 0.11) / 255, [r * 0.85, g * 0.85, b * 0.85, 1]]; };
          o.dirty = true;
        };
        img.onerror = () => URL.revokeObjectURL(url); img.src = url;
      });
      return () => { photo = null; o.stop(); };
    }
  };
})();
