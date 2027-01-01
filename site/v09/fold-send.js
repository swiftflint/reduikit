/* Fold send: the letter drops into its envelope, the flap closes and it goes.. */
(function () {
  'use strict';
  var V = window.V09, WORDS = ['Send letter', 'Folding', 'Sending', 'Sent', 'Try again'];
  V.demo('fold_send', '<button type="button" class="fo"><canvas></canvas><span>Send letter</span></button><div class="k9-aside"><button type="button" data-fail aria-pressed="false">Make it fail</button></div>', function (k, say) {
    var b = k.$('.fo'), label = b.querySelector('span'), fail = k.$('[data-fail]'), st = 0;
    var drop = k.spring(0, null, 210, 20), flap = k.spring(-1, null, 190, 17), go = k.spring(0, null, 160, 15), seal = k.spring(0, null, 380, 15);
    k.canvas(b.querySelector('canvas'), 88, 66, function (c, p) {
      var x0 = 18 + go.x * 9, x1 = x0 + 54, y0 = 27 - 9 * V.sat((flap.x + 1) / 2) - go.x * 4, y1 = y0 + 31, mid = (x0 + x1) / 2;
      var dark = V.blend(p.accent, p.deep, 0.4), side = V.blend(p.accent, p.deep, 0.16), lean = st === 4 ? 5 : 0;
      c.quad(x0, y0, x1, y0, x1, y1, x0, y1, dark);
      if (flap.x < 0) c.tri(x0, y0, x1, y0, mid, y0 + 20 * flap.x, dark);
      if (drop.x < 0.97) { var top = y0 - 17 + drop.x * 25; c.quad(x0 + 7 + lean, top, x1 - 7 + lean, top + lean, x1 - 7, y1 - 4, x0 + 7, y1 - 4, p.surface); if (drop.x < 0.3) c.line(x0 + 14 + lean, top + 6, x1 - 18 + lean, top + 6 + lean * 0.7, 3, p.cool); }
      c.tri(x0, y0, x0, y1, mid, y0 + 19, side); c.tri(x1, y0, x1, y1, mid, y0 + 19, side); c.tri(x0, y1, x1, y1, mid, y0 + 13, p.accent);
      if (flap.x > 0) c.tri(x0, y0, x1, y0, mid, y0 + 21 * flap.x, V.blend(p.accent, p.on_accent, 0.16));
      if (seal.x > 0.02) { c.disc(mid, y0 + 18, 8 * seal.x, p.spark); if (st === 3) { c.line(mid - 3.6, y0 + 18, mid - 1, y0 + 21, 2.2, p.deep); c.line(mid - 1, y0 + 21, mid + 4, y0 + 14.8, 2.2, p.deep); } }
      if (st === 2) for (var i = 0; i < 3; i++) { var y = y0 + 6 + i * 9; c.line(3 + V.seeded(i + 5) * 9, y, x0 - 5, y, 3, p.cool); }
    });
    function stage(s) {
      st = s; label.textContent = WORDS[s]; b.dataset.st = s; say(WORDS[s]);
      drop.to(s > 0 && s < 4 ? 1 : 0); k.later(function () { flap.to(st === 2 || st === 3 ? 1 : st === 1 ? 0.6 : -1); }, s === 1 ? 230 : 0);
      seal.to(s === 2 || s === 3 ? 1 : 0); go.to(s === 2 ? 1 : 0); k.ask();
    }
    k.on(b, 'click', function () {
      if (st > 0 && st < 4) return; stage(1);
      k.later(function () { stage(2); }, 700);
      k.later(function () { var bad = fail.getAttribute('aria-pressed') === 'true'; stage(bad ? 4 : 3); if (!bad) k.later(function () { stage(0); }, 2000); else fail.setAttribute('aria-pressed', 'false'); }, 1900);
    });
    k.on(fail, 'click', function () { fail.setAttribute('aria-pressed', fail.getAttribute('aria-pressed') !== 'true'); });
  });
})();
