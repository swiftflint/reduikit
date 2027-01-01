/* Red UI Kit: What an agent is doing, step by step, as liquid running down a tube. Drawn with the same code as the Blood source. */
(function () {
  'use strict';
  const A = window.RedArt; if (!A) return;
  const { TAU, sin, cos, sqrt, floor, fract, mag, mix, sat, smooth, least, most, pick, tint, fade, blend, deep, seed, whole, night, wrap, atan, reach, line, arc, disc, tri, quad, drop, cube, rod, curve, grad, glow, oval, slab } = A;
  function step_y(i, h) {
    return h * (i + 0.5) / 4.0;
  }
  A.add('trace_badge', { w: 52, h: 52, label: "", args: [0, 0], controls: [], layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [status, seconds] = args;
      let s = wrap(status, 4);
      t = seconds;
      let run = pick(s == 2.0, 4.0, least(0.6 + t * 0.55, 2.85));
      disc(c, w * 0.5, h * 0.5, w * 0.5, tint(s == 1.0, p.spark, tint(s == 3.0, p.raised, p.accent)));
      if (s == 0.0) {
        for (let i = 0; i < 3; i++) {
          let a = t * 3.2 + i * TAU / 3.0;
          disc(c, w * 0.5 + cos(a) * w * 0.2, h * 0.5 + sin(a) * w * 0.2, w * (0.085 + 0.03 * sin(a)), p.on_accent);
        }
      }
      if (s == 1.0) {
        rod(c, w * 0.5, h * 0.27, w * 0.5, h * 0.54, w * 0.11, deep(p));
        disc(c, w * 0.5, h * 0.73, w * 0.065, deep(p));
      }
      if (s == 2.0) {
        rod(c, w * 0.3, h * 0.52, w * 0.44, h * 0.66, w * 0.1, p.on_accent);
        rod(c, w * 0.44, h * 0.66, w * 0.71, h * 0.36, w * 0.1, p.on_accent);
      }
      if (s == 3.0) {
        rod(c, w * 0.39, h * 0.34, w * 0.39, h * 0.66, w * 0.11, p.text);
        rod(c, w * 0.61, h * 0.34, w * 0.61, h * 0.66, w * 0.11, p.text);
      }
    } }
  ] });
  A.add('trace_tube', { w: 52, h: 168, label: "", args: [0, 0], controls: [], layers: [
    { n: 1, draw(c, t, w, h, p, args, _q) {
      const [status, seconds] = args;
      let s = wrap(status, 4);
      t = seconds;
      let run = pick(s == 2.0, 4.0, least(0.6 + t * 0.55, 2.85));
      let x = w * 0.5;
      let y0 = step_y(0.0, h);
      let y1 = least(step_y(run, h), step_y(3.0, h));
      let ink = tint(s == 3.0, p.faint, p.accent);
      rod(c, x, y0, x, step_y(3.0, h), w * 0.42, p.raised);
      rod(c, x, y0, x, y1, w * 0.42, ink);
      if (s < 2.0) { disc(c, x + sin(t * 5.0) * w * 0.05, y1, w * (0.3 + 0.05 * sin(t * 6.0)), ink) }
      for (let i = 0; i < 4; i++) {
        let hit = smooth((run - i) * 4.0 + 0.5);
        disc(c, x, step_y(i, h), w * mix(0.17, 0.36, hit), tint(hit > 0.5, ink, blend(p.raised, p.text, 0.25)));
        if (hit > 0.5) { disc(c, x, step_y(i, h), w * 0.15 * hit, p.on_accent) }
      }
    } }
  ] });
  const STEPS = ['Read the clinic calendar', 'Found three free slots', 'Matched donors by type', 'Send the invitations'], TITLES = ['Planning the blood drive', 'Waiting for you', 'Finished', 'Stopped'];
  A.D.agent_trace = {
    html: () => `<div class="stage-inner ra" id="d"><section class="v6-trace" aria-label="Agent progress"><button type="button" class="v6-head" aria-expanded="true"><canvas aria-hidden="true"></canvas><b></b><time></time></button><div class="v6-steps"><canvas aria-hidden="true"></canvas><ol>${STEPS.map((s) => `<li>${s}</li>`).join('')}</ol></div><div class="v6-yes" hidden><b>Send 3 invitations?</b><button type="button" class="ra-go">Approve</button></div></section><div class="ra-dock"><button type="button" class="ra-go" data-run>Run again</button><button type="button" class="ra-hold" data-stop>Stop</button></div><span class="ra-sr" aria-live="polite"></span></div>`,
    mount(el) {
      const c = el.querySelectorAll('canvas'), a = A.run(c[0], 'trace_badge'), b = A.run(c[1], 'trace_tube'), head = el.querySelector('.v6-head'), title = head.querySelector('b'), time = head.querySelector('time'), li = [...el.querySelectorAll('li')], yes = el.querySelector('.v6-yes'), stop = el.querySelector('[data-stop]'), say = el.querySelector('.ra-sr'); let st = 0, sec = 0;
      const show = (s) => { st = s; [a, b].forEach((o) => o.jump(0, s)); title.textContent = TITLES[s]; say.textContent = TITLES[s]; yes.hidden = s !== 1; stop.disabled = s > 1; draw(); };
      const draw = () => { [a, b].forEach((o) => o.jump(1, sec)); time.textContent = sec.toFixed(1) + ' s'; const run = st === 2 ? 4 : Math.min(0.6 + sec * 0.55, 2.85); li.forEach((l, i) => l.classList.toggle('is-on', run + 0.1 > i)); };
      a.tick = (dt) => { if (st > 1) return; if (st === 0) { sec += dt; if (sec > 5.6) show(1); } draw(); };
      head.addEventListener('click', () => { const on = head.getAttribute('aria-expanded') !== 'true'; head.setAttribute('aria-expanded', on); el.querySelector('.v6-steps').hidden = !on; yes.hidden = !on || st !== 1; });
      yes.querySelector('button').addEventListener('click', () => show(2)); stop.addEventListener('click', () => show(3));
      el.querySelector('[data-run]').addEventListener('click', () => { sec = 0; show(0); });
      show(0); return () => { a.stop(); b.stop(); };
    }
  };
})();
