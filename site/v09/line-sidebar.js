/* Line sidebar: one flowing line that bends out to carry a drop to the entry you pick. */
(function () {
  'use strict';
  var V = window.V09, ITEMS = ['Overview', 'Visits', 'Results', 'Messages', 'Settings'], ROW = 52, H = ROW * 5;
  V.demo('line_sidebar', '<nav class="ls" aria-label="Example"><canvas></canvas><div>' + ITEMS.map(function (t, i) { return '<button type="button"' + (i === 2 ? ' aria-current="page"' : '') + '>' + t + '</button>'; }).join('') + '</div></nav>', function (k, say) {
    var items = k.$$('button'), sel = 2, at = k.spring(2.5 * ROW, null, 170, 15, 0.05);
    k.canvas('.ls canvas', 56, H, function (c, p) {
      var px = 0, py = 0, n = 60, pull = Math.min(14, Math.abs(at.v) / 50);
      for (var i = 0; i <= n; i++) {
        var y = 4 + (H - 8) * i / n, d = (y - at.x) / (21 + pull), bend = 1 / (1 + d * d * d * d), x = 8 + (34 - pull) * bend;
        if (i) c.line(px, py, x, y + 0.6, 6, V.blend(p.selected, p.accent, bend * 2.4)); px = x; py = y;
      }
      c.disc(24 - pull * 0.5, at.x, 11, p.spark);
    });
    items.forEach(function (b, i) {
      k.on(b, 'click', function () { items[sel].removeAttribute('aria-current'); sel = i; b.setAttribute('aria-current', 'page'); at.to((i + 0.5) * ROW); say(ITEMS[i]); });
      k.on(b, 'keydown', function (e) { var d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); items[(i + d + 5) % 5].focus(); } });
    });
  });
})();
