/* Hero section: the message on red, and a small city of blocks that springs up beside it. */
(function () {
  'use strict';
  var V = window.V09, W = 350, H = 400, RISE = [168, 96, 128, 62, 138, 44, 92, 26, 62], TONE = ['cool', 'on_accent', 'spark', 'spark', 'on_accent', 'cool', 'on_accent', 'cool', 'spark'];
  V.demo('hero_section', '<section class="he"><div><h3>Give blood near you this week</h3><p>Pick a centre, choose a time and we’ll remind you the day before.</p><div class="he-act"><button type="button">Find a centre</button><button type="button">How it works</button></div></div><canvas></canvas></section>', function (k, say) {
    var el = k.$('.he canvas'), up = RISE.map(function (_, i) { return k.spring(0, null, 120 - i * 5, 9); }), near = -1;
    function spot(i) { var r = Math.floor(i / 3), q = i % 3; return [178 + (q - r) * 53, 242 + (q + r) * 29]; }
    k.canvas(el, W, H, function (c, p) {
      RISE.forEach(function (rise, i) {
        var s = spot(i), x = s[0], g = s[1], y = g - Math.max(4, rise * up[i].x), a = 53, b = 29, ink = p[TONE[i]];
        c.quad(x - a, y, x, y + b, x, g + b, x - a, g, V.blend(ink, p.deep, 0.24)); c.quad(x, y + b, x + a, y, x + a, g, x, g + b, V.blend(ink, p.deep, 0.46)); c.quad(x - a, y, x, y - b, x + a, y, x, y + b, ink);
      });
    });
    up.forEach(function (s, i) { k.later(function () { s.to(1); }, 120 + i * 70); });
    k.on(el, 'pointermove', function (e) {
      var m = k.at(el, e), hit = -1; RISE.forEach(function (r, i) { var s = spot(i), x = m.x * W, y = m.y * H; if (Math.abs(x - s[0]) < 40 && y > s[1] - r - 15 && y < s[1] + 20) hit = i; });
      if (hit !== near) { if (near >= 0) up[near].to(1); near = hit; if (hit >= 0) up[hit].to(1.22); }
    });
    k.on(el, 'pointerleave', function () { if (near >= 0) up[near].to(1); near = -1; });
    k.$$('button').forEach(function (b) { k.on(b, 'click', function () { up.forEach(function (s, i) { k.later(function () { s.to(1, 5); }, i * 35); }); say(b.textContent); }); });
  }, true);
})();
