/* Spring check: ticking raises a red block out of its slot. */
(function () {
  'use strict';
  var V = window.V09, ROWS = [['Remind me the day before', true], ['Tell me when my blood is used', true], ['Send a yearly summary', false]];
  V.demo('spring_check', '<div class="sc">' + ROWS.map(function (r) { return '<button type="button" role="checkbox" aria-checked="' + r[1] + '"><canvas></canvas><span>' + r[0] + '</span></button>'; }).join('') + '</div>', function (k, say) {
    k.$$('button').forEach(function (b, n) {
      var on = ROWS[n][1], z = k.spring(on ? 1 : 0, null, 380, 11);
      k.canvas(b.querySelector('canvas'), 64, 66, function (c, p) {
        var x = 32, y = 46, h = 16 * z.x, rim = V.blend(p.selected, p.text, 0.28);
        c.quad(x - 30, y, x, y - 17, x + 30, y, x, y + 17, rim); c.quad(x - 24, y + 1, x, y - 12.6, x + 24, y + 1, x, y + 14.6, p.selected);
        if (h < 0.6) return;
        c.quad(x - 24, y - h, x, y + 13.6 - h, x, y + 14, x - 24, y, V.blend(p.accent, p.deep, 0.32)); c.quad(x, y + 13.6 - h, x + 24, y - h, x + 24, y, x, y + 14, V.blend(p.accent, p.deep, 0.52));
        c.quad(x - 24, y - h, x, y - 13.6 - h, x + 24, y - h, x, y + 13.6 - h, p.accent);
        if (on) { c.line(x - 10, y - h - 1, x - 2, y - h + 5, 3.6, p.on_accent); c.line(x - 2, y - h + 5, x + 9, y - h - 5.5, 3.6, p.on_accent); }
      });
      k.on(b, 'click', function () { on = !on; b.setAttribute('aria-checked', on); z.to(on ? 1 : 0, on ? 6 : 0); say(ROWS[n][0] + (on ? ', on' : ', off')); });
    });
  });
})();
