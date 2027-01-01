/* Red UI Kit: A die-cut sticker whose corner folds over along a real crease. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function edge_at(i, round) {
    let a = i * TAU / 40.0;
    let x = cos(a);
    let y = sin(a);
    if (round) { return [x, y] }
    let g = 0.9 / sqrt(sqrt(x * x * x * x + y * y * y * y));
    return [x * g, y * g];
  }
  function hold(x, y, f) {
    let over = most((x - y) * 0.7071068 - f, 0.0);
    return [x - over * 0.7071068, y + over * 0.7071068];
  }
  function turned(x, y, f) {
    let over = most((x - y) * 0.7071068 - f, 0.0);
    return [x - over * 1.4142136, y + over * 1.4142136];
  }
  A.add('sticker_front', { w: 230, h: 230, label: "", args: [0.35, 0, 1], controls: [], layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [peel, detached, round] = args;
      let k = sat(peel);
      let r = w * 0.36;
      let ext = pick(round, 1.0, 1.08);
      let f = ext - k * (ext - 0.42);
      let x0 = w * 0.5 + pick(detached, w * 0.045, 0.0);
      let y0 = h * 0.5 - pick(detached, h * 0.045, 0.0);
      if (detached) {
        for (let i = 0; i < 40; i++) {
          let [xa, ya] = edge_at(i, round);
          let [xb, yb] = edge_at(i + 1.0, round);
          tri(c, w * 0.46, h * 0.545, w * 0.46 + xa * r, h * 0.545 + ya * r, w * 0.46 + xb * r, h * 0.545 + yb * r, blend(p.cool, deep(p), 0.24));
        }
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [peel, detached, round] = args;
      let k = sat(peel);
      let r = w * 0.36;
      let ext = pick(round, 1.0, 1.08);
      let f = ext - k * (ext - 0.42);
      let x0 = w * 0.5 + pick(detached, w * 0.045, 0.0);
      let y0 = h * 0.5 - pick(detached, h * 0.045, 0.0);
      for (let i = 0; i < 40; i++) {
        let [xa, ya] = edge_at(i, round);
        let [xb, yb] = edge_at(i + 1.0, round);
        let [pa, qa] = hold(xa, ya, f);
        let [pb, qb] = hold(xb, yb, f);
        tri(c, x0, y0, x0 + pa * r, y0 + qa * r, x0 + pb * r, y0 + qb * r, p.on_accent);
      }
      for (let i = 0; i < 40; i++) {
        let [xa, ya] = edge_at(i, round);
        let [xb, yb] = edge_at(i + 1.0, round);
        let [pa, qa] = hold(xa * 0.89, ya * 0.89, f);
        let [pb, qb] = hold(xb * 0.89, yb * 0.89, f);
        tri(c, x0, y0, x0 + pa * r, y0 + qa * r, x0 + pb * r, y0 + qb * r, p.accent);
      }
    } }
  ] });
  A.add('sticker_flap', { w: 230, h: 230, label: "", args: [0.35, 0, 1], controls: [], layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [peel, detached, round] = args;
      let k = sat(peel);
      let r = w * 0.36;
      let ext = pick(round, 1.0, 1.08);
      let f = ext - k * (ext - 0.42);
      let x0 = w * 0.5 + pick(detached, w * 0.045, 0.0);
      let y0 = h * 0.5 - pick(detached, h * 0.045, 0.0);
      for (let i = 0; i < 40; i++) {
        let [xa, ya] = edge_at(i, round);
        let [xb, yb] = edge_at(i + 1.0, round);
        let sa = (xa - ya) * 0.7071068;
        let sb = (xb - yb) * 0.7071068;
        if (sa > f || sb > f) {
          let ka = pick(sa < f, (f - sa) / most(sb - sa, 0.0001), 0.0);
          let kb = pick(sb < f, (f - sb) / most(sa - sb, 0.0001), 0.0);
          let ax = mix(xa, xb, ka);
          let ay = mix(ya, yb, ka);
          let bx = mix(xb, xa, kb);
          let by = mix(yb, ya, kb);
          let [pa, qa] = hold(ax, ay, f);
          let [pb, qb] = hold(bx, by, f);
          let [ra, sa2] = turned(ax, ay, f);
          let [rb, sb2] = turned(bx, by, f);
          grad(c, x0 + pa * r, y0 + qa * r, x0 + pb * r, y0 + qb * r, x0 + rb * r, y0 + sb2 * r, x0 + ra * r, y0 + sa2 * r, blend(p.spark, deep(p), 0.3), blend(p.spark, p.on_accent, 0.35));
        }
      }
    } }
  ] });
  A.D.sticker_peel = {
    html: () => `<div class="stage-inner ra ra-small" id="d"><div class="ra-art v6-stick" tabindex="0" role="slider" aria-label="Peel the sticker" aria-valuemin="0" aria-valuemax="100"><canvas aria-hidden="true"></canvas><b>Fragile</b><div><canvas aria-hidden="true"></canvas></div></div><div class="ra-pick" role="group" aria-label="Shape"><button type="button" data-r="1" aria-pressed="true">Round</button><button type="button" data-r="0" aria-pressed="false">Square</button><button type="button" data-back>Stick it back</button></div></div>`,
    mount(el) {
      const c = el.querySelectorAll('canvas'), a = A.run(c[0], 'sticker_front'), b = A.run(c[1], 'sticker_flap'), box = el.querySelector('.v6-stick'); let on = false, off = false;
      const each = (i, v) => { a.set(i, v); b.set(i, v); };
      const peel = (k) => { k = A.sat(k); each(0, k); box.setAttribute('aria-valuenow', Math.round(k * 100)); };
      const lift = (v) => { off = v; a.jump(1, v ? 1 : 0); b.jump(1, v ? 1 : 0); box.classList.toggle('is-off', v); box.setAttribute('aria-valuetext', v ? 'Lifted off' : 'On the sheet'); };
      const at = (e) => { const r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; peel((0.86 - (x - y + 0.1)) * 0.9); };
      box.addEventListener('pointerdown', (e) => { lift(false); on = true; box.setPointerCapture(e.pointerId); at(e); });
      box.addEventListener('pointermove', (e) => { if (on) at(e); });
      const end = () => { if (!on) return; on = false; lift(a.goal[0] > 0.9); peel(off ? 0.12 : 0.18); };
      box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
      box.addEventListener('keydown', (e) => { const d = { ArrowRight: 0.1, ArrowUp: 0.1, ArrowLeft: -0.1, ArrowDown: -0.1 }[e.key]; if (d) { e.preventDefault(); peel(a.goal[0] + d); if (a.goal[0] >= 1) { lift(true); peel(0.12); } } });
      el.querySelectorAll('[data-r]').forEach((q) => q.addEventListener('click', () => { const v = +q.dataset.r; a.jump(2, v); b.jump(2, v); el.querySelectorAll('[data-r]').forEach((z) => z.setAttribute('aria-pressed', z === q)); }));
      el.querySelector('[data-back]').addEventListener('click', () => { lift(false); peel(0); });
      a.tint = () => { box.style.background = A.css(A.pal.cool); a.dirty = true; }; a.tint(); lift(false); peel(0.35); return () => { a.stop(); b.stop(); };
    }
  };
})();
