/* Sling button: pull the ball back and let go, or just press the button. */
(function () {
  'use strict';
  var V = window.V09, W = 260, H = 64, POST = 62, GOAL = W - 36;
  V.demo('sling_button', '<button type="button" class="sl"><canvas></canvas><span>Send it</span></button>', function (k, say) {
    var b = k.$('.sl'), label = b.querySelector('span'), pull = k.spring(0, null, 700, 16), fly = 0, state = 'rest', hit = k.spring(0, null, 300, 12), from = null, moved = false;
    k.canvas(b.querySelector('canvas'), W, H, function (c, p) {
      var y = H / 2, free = state === 'fly' || state === 'sent', bx = state === 'sent' ? GOAL : state === 'fly' ? V.mix(POST, GOAL, fly) : POST - pull.x * 32, by = state === 'fly' ? y - Math.sin(fly * Math.PI) * 15 : y;
      c.arc(GOAL, y, 17 + hit.x * 4, 0, V.TAU, 6, state === 'sent' ? p.spark : p.cool);
      var hold = free ? POST + 4 - pull.x * 32 : bx - 8, w = 4 - 1.6 * V.sat(pull.x);
      c.line(POST, 12, hold, y, w, p.accent_ink); c.line(POST, H - 12, hold, y, w, p.accent_ink);
      c.disc(POST, 12, 5, p.text); c.disc(POST, H - 12, 5, p.text);
      c.disc(bx, by, 11, p.accent); c.disc(bx - 3.5, by - 3.5, 2.6, V.fade(p.on_accent, 0.7));
    });
    function fire() {
      if (state !== 'rest') return; state = 'fly'; fly = V.calm.matches ? 1 : 0; pull.to(0, -18); label.textContent = 'Sending'; k.ask();
    }
    k.each(function (dt) {
      if (state !== 'fly') return false; fly += dt * 3;
      if (fly >= 1) { state = 'sent'; hit.to(0, 24); label.textContent = 'Sent'; say('Sent'); k.later(function () { state = 'rest'; label.textContent = 'Send it'; k.ask(); }, 1700); return false; }
      return true;
    });
    k.on(b, 'pointerdown', function (e) { if (state === 'rest') { from = e.clientX; moved = false; b.setPointerCapture(e.pointerId); pull.to(0.35); } });
    k.on(b, 'pointermove', function (e) { if (from != null) { var d = from - e.clientX; if (Math.abs(d) > 4) moved = true; pull.to(V.clamp(0.35 + d / 60, 0, 1.15)); } });
    k.on(b, 'pointerup pointercancel', function () { from = null; if (moved) fire(); });
    k.on(b, 'click', function (e) { if (state !== 'rest') return; if (!e.detail && !V.calm.matches) { pull.to(1); k.later(fire, 220); } else fire(); });
  });
})();
