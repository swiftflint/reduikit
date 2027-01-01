/* Red UI Kit: A prompt box with crystals growing from behind its top edge. They rise while it listens and lean away from the pointer. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function shard(c, i, near, px, t, lift, w, h, p) {
    let k = i + near * 15.0;
    let x = w * (0.05 + 0.9 * (i + 0.5 * near + seed(k + 2.0) * 0.5) / 15.4);
    let arch = 1.0 - (x / w * 2.0 - 1.0) * (x / w * 2.0 - 1.0);
    let wave = 0.5 + 0.5 * sin(t * (2.0 + seed(k) * 2.4) + k * 1.9);
    let tall = h * (0.16 + 0.22 * seed(k * 3.0 + 1.0) + arch * 0.12 + lift * (0.12 + 0.34 * wave * arch)) * (1.0 - near * 0.2);
    let away = (x - px) / (w * 0.12);
    let push = away / (0.35 + away * away) * w * 0.02;
    let tip = (seed(k * 7.0) - 0.5) * w * 0.03 + push;
    let wide = w * (0.013 + 0.012 * seed(k * 5.0));
    let ink = tint(k % 4.0 == 1.0, p.spark, tint(k % 4.0 == 3.0, p.cool, p.accent));
    let light = blend(ink, p.on_accent, 0.34);
    let dark = blend(ink, deep(p), 0.2);
    let sx = x + tip * 0.72;
    let sy = h - tall * 0.74;
    quad(c, x - wide * 0.8, h, sx - wide, sy, sx + wide * 0.2, sy + wide * 0.5, x + wide * 0.15, h, light);
    tri(c, sx - wide, sy, x + tip, h - tall, sx + wide * 0.2, sy + wide * 0.5, blend(light, p.on_accent, 0.4));
    quad(c, x + wide * 0.15, h, sx + wide * 0.2, sy + wide * 0.5, sx + wide, sy, x + wide * 0.8, h, dark);
    tri(c, sx + wide * 0.2, sy + wide * 0.5, x + tip, h - tall, sx + wide, sy, ink);
  }
  A.add('crystal_prompt', {
    w: 520, h: 112, label: "", args: [0, 0.5],
    bg: (p) => p.surface,
    controls: [], ease: 5,
    layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [listening, hover_x] = args;
      let px = sat(hover_x) * w;
      let lift = listening;
      for (let i = 0; i < 15; i++) {
        shard(c, i, 0.0, px, t, lift, w, h, p);
      }
    } },
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [listening, hover_x] = args;
      let px = sat(hover_x) * w;
      let lift = listening;
      for (let i = 0; i < 15; i++) {
        shard(c, i, 1.0, px, t, lift, w, h, p);
      }
    } }
    ]
  });
  A.D.crystal_prompt = {
    html: () => `<div class="stage-inner ra" id="d"><form class="v6-ask"><div class="ra-art"><canvas aria-hidden="true"></canvas></div><div class="v6-askbox"><textarea rows="2" aria-label="Your request" placeholder="What do you need?"></textarea><div><select aria-label="Model"><option>Quick</option><option>Careful</option><option>Long read</option></select><button type="button" class="ra-hold" aria-pressed="false">Talk</button><button class="ra-go">Send</button></div></div></form><p class="v6-note" aria-live="polite"></p></div>`,
    mount(el) {
      const o = A.run(el.querySelector('canvas'), 'crystal_prompt'), form = el.querySelector('form'), box = el.querySelector('textarea'), mic = el.querySelector('.ra-hold'), note = el.querySelector('.v6-note'); let words = 0;
      o.tint = () => { el.querySelector('.ra-art').style.background = 'none'; o.dirty = true; }; o.tint();
      const talk = (on) => { clearInterval(words); o.goal[0] = on ? 1 : 0; mic.textContent = on ? 'Stop' : 'Talk'; mic.setAttribute('aria-pressed', on); box.placeholder = on ? 'Listening, go ahead' : 'What do you need?'; if (on) { const say = 'Find three donors with O negative for Friday'.split(' '); let i = 0; box.value = ''; words = setInterval(() => { box.value = say.slice(0, ++i).join(' '); if (i === say.length) talk(false); }, 330); } };
      form.addEventListener('pointermove', (e) => { const b = form.getBoundingClientRect(); o.goal[1] = (e.clientX - b.left) / b.width; });
      mic.addEventListener('click', () => talk(mic.getAttribute('aria-pressed') !== 'true'));
      box.addEventListener('input', () => { o.jump(0, 0.9); o.goal[0] = 0; });
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
      form.addEventListener('submit', (e) => { e.preventDefault(); talk(false); const s = box.value.trim(); note.textContent = s ? 'Sent to ' + el.querySelector('select').value + ': ' + s : 'Write something first.'; if (s) { box.value = ''; o.jump(0, 1.6); o.goal[0] = 0; } });
      return () => { clearInterval(words); o.stop(); };
    }
  };
})();
