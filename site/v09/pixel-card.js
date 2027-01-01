/* Pixel card: a poster whose pixels lie scattered until you touch it, then snap into a drop. */
(function () {
  'use strict';
  var V = window.V09, W = 280, H = 226, ROWS = [1, 3, 3, 5, 7, 7, 9, 9, 7, 5], S = 17, CELLS = [];
  ROWS.forEach(function (n, r) { for (var q = 0; q < n; q++) CELLS.push({ r: r, off: q - (n - 1) / 2 }); });
  V.demo('pixel_card', '<button type="button" class="px" aria-pressed="true"><canvas></canvas><b>One drop</b></button>', function (k, say) {
    var b = k.$('.px'), on = true, mx = -999, my = -999;
    var go = CELLS.map(function (c, i) { return k.spring(1, null, 120 + 160 * V.seeded(i + 60), 13 + 6 * V.seeded(i + 90)); });
    k.canvas(b.querySelector('canvas'), W, H, function (c, p) {
      var shade = V.blend(p.accent, p.deep, 0.35);
      CELLS.forEach(function (cell, n) {
        var t = go[n].x, a = V.seeded(n * 7 + 3), d = V.seeded(n * 13 + 11), x = V.mix(20 + a * (W - 40), W / 2 + cell.off * S, t), y = V.mix(18 + d * (H - 36), 34 + cell.r * S, t), h = Math.max(1.5, V.mix(2.5 + 3 * a, S / 2 - 0.9, t));
        var gap = Math.hypot(x - mx, y - my), push = Math.max(0, 1 - gap / 52) * 16; if (push) { x += (x - mx) / (gap || 1) * push; y += (y - my) / (gap || 1) * push; }
        var lit = cell.r > 4 && cell.r < 8 && cell.off < -1.5 && cell.off > -3.5;
        c.quad(x - h, y - h, x + h, y - h, x + h, y + h, x - h, y + h, lit ? p.on_accent : cell.off > 2.5 || cell.r === 9 ? shade : p.accent);
      });
      for (var i = 0; i < 8; i++) { var s = i % 2 ? 1 : -1, X = W / 2 + s * (88 + 30 * V.seeded(i + 40)), Y = 28 + i * 23, h = V.mix(3, 7, V.sat(go[i].x)); c.quad(X - h, Y - h, X + h, Y - h, X + h, Y + h, X - h, Y + h, p.cool); }
    });
    k.on(b, 'pointermove', function (e) { var m = k.at(b.querySelector('canvas'), e); mx = m.x * W; my = m.y * H; k.ask(); });
    k.on(b, 'pointerleave', function () { mx = my = -999; k.ask(); });
    k.on(b, 'click', function () { on = !on; b.setAttribute('aria-pressed', on); go.forEach(function (s) { s.to(on ? 1 : 0); }); say(on ? 'Pixels together' : 'Pixels scattered'); });
  });
})();
