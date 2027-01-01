/* Bounce cards: a stack of thick tiles seen from above. Hover pulls them apart, a press pops the top one. */
(function () {
  'use strict';
  var V = window.V09, W = 320, H = 350;
  V.demo('bounce_cards', '<button type="button" class="bc" aria-pressed="false" aria-label="Spread the tiles"><canvas></canvas></button>', function (k, say) {
    var b = k.$('.bc'), on = false, over = false;
    var gap = [0, 1, 2, 3, 4].map(function (i) { return k.spring(0.35, null, 250 - i * 32, 11); }), pop = k.spring(0, null, 320, 11);
    k.canvas(b.querySelector('canvas'), W, H, function (c, p) {
      var tones = [p.text, p.cool, p.spark, p.selected, p.accent], y = 256 - (1 - gap[0].x) * 20;
      tones.forEach(function (ink, i) {
        var s = gap[i].x, x = W / 2 + s * 7 * (V.seeded(i + 6) - 0.5), Y = y - i * (15 + 25 * s) - (i === 4 ? pop.x * 18 : 0), a = 118, h = a * 0.56, z = 13;
        c.quad(x - a, Y, x, Y + h, x, Y + h + z, x - a, Y + z, V.blend(ink, p.deep, 0.28));
        c.quad(x, Y + h, x + a, Y, x + a, Y + z, x, Y + h + z, V.blend(ink, p.deep, 0.48));
        c.quad(x - a, Y, x, Y - h, x + a, Y, x, Y + h, ink);
        if (i === 4) {
          var px = x + 6, ring = []; for (var q = 0; q < 24; q++) { var t = q * V.TAU / 24; ring.push(px + Math.cos(t) * 31, Y + 4 + Math.sin(t) * 18); }
          c.poly(p.on_accent, ring); c.tri(px - 29, Y + 9, px - 2, Y - 14, px - 54, Y - 16, p.on_accent);
        }
      });
    });
    function pose() { var g = on ? 1 : over ? 0.7 : 0.35; gap.forEach(function (s) { s.to(g); }); pop.to(on ? 1 : 0); }
    k.on(b, 'pointerenter', function () { over = true; pose(); }); k.on(b, 'pointerleave', function () { over = false; pose(); });
    k.on(b, 'click', function () { on = !on; b.setAttribute('aria-pressed', on); pose(); say(on ? 'Tiles spread' : 'Tiles stacked'); });
  });
})();
