/* Decay card: a red poster that melts while you touch it and pulls itself together when you leave. */
(function () {
  'use strict';
  var V = window.V09, W = 320, H = 280;
  V.demo('decay_card', '<button type="button" class="dc" aria-pressed="false"><canvas></canvas><b>Handle with care</b></button>', function (k, say) {
    var b = k.$('.dc'), on = false, over = false, d = k.spring(0.12, null, 26, 8, 0.001), clock = 0;
    k.canvas(b.querySelector('canvas'), W, H, function (c, p) {
      var t = V.clamp(d.x, 0, 1.1), back = V.blend(p.accent, p.deep, 0.45), edge = 196 - 36 * t;
      c.quad(0, 0, W, 0, W, edge, 0, edge, p.accent);
      for (var row = 0; row < 2; row++) for (var i = 0; i < 12; i++) {
        var r = V.seeded(i * 17 + row * 31 + 5), ink = row ? p.accent : back, x = (i + (row ? 0.5 : 0)) * W / 12 + (row ? 0 : 4), run = (row ? 2 + 92 * r * r * t : 10 + 74 * r * t) + Math.sin(clock * 2 + i) * 3 * t;
        c.line(x, edge - (row ? 14 : 0), x, edge + run, 27 - 9 * t * r, ink); c.disc(x, edge + run, 13.5 - 4.5 * t * r, ink);
        if (row && r > 0.62 && t > 0.25) { var f = (clock * 0.55 + r * 7) % 1, size = (5 + 3 * r) * Math.min(1, f * 5); c.drop(x, edge + run + 8 + f * f * 130, size, p.accent); }
      }
    });
    k.each(function (dt) { if (d.x < 0.25 && d.goal < 0.25) return false; clock += dt; return !V.calm.matches; });
    function pose() { d.to(on || over ? 1 : 0.12); }
    k.on(b, 'pointerenter', function (e) { if (e.pointerType === 'mouse') { over = true; pose(); } }); k.on(b, 'pointerleave', function () { over = false; pose(); });
    k.on(b, 'click', function () { on = !on; b.setAttribute('aria-pressed', on); pose(); say(on ? 'Melting' : 'Whole again'); });
  });
})();
