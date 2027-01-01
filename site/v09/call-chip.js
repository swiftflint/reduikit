/* Call chip: a tool call drawn as a plug and socket that meet when the call comes back. */
(function () {
  'use strict';
  var V = window.V09;
  V.demo('call_chip', '<div class="cc-set">' + [['find_donors', 'type: O−', 1], ['book_chair', 'chair: 3, time: 16:00', 2], ['send_reminder', 'to: 12 people', 3]].map(function (r) { return '<button type="button" class="cc" data-st="' + r[2] + '"><i><canvas></canvas></i><span><b>' + r[0] + '</b><code>' + r[1] + '</code></span><em></em></button>'; }).join('') + '</div>', function (k, say) {
    k.$$('.cc').forEach(function (b, n) {
      var st = +b.dataset.st, first = st, ms = [0, 0, 340, 0][st], gap = k.spring(st === 2 ? 0 : st === 1 ? 5 : 12, null, 420, 13, 0.02), word = b.querySelector('em'), clock = 0;
      function set(s) { st = s; b.dataset.st = s; gap.to(s === 2 ? 0 : s === 1 ? 5 : 12); word.textContent = s === 3 ? 'Try again' : Math.round(ms) + ' ms'; k.ask(); }
      k.canvas(b.querySelector('canvas'), 92, 72, function (c, p) {
        var ink = st === 1 ? p.on_accent : p.surface, y = 36, g = gap.x, a = 40 - g / 2, e = 46 + g / 2, dy = st === 3 ? 7 : 0;
        c.line(0, y, a - 12, y, 5, ink); c.line(a - 7, y - 13, a - 7, y + 13, 14, ink);
        if (g > 1) { c.line(a, y - 6.5, a + 7, y - 6.5, 4, ink); c.line(a, y + 6.5, a + 7, y + 6.5, 4, ink); }
        c.line(e + 7, y - 13 + dy, e + 7, y + 13 + dy, 14, ink); c.line(e + 12, y + dy, 92, y, 5, ink);
        if (st === 1) for (var i = 0; i < 3; i++) { var t = (i - 1) * 0.7, far = 27 + Math.sin(clock * 12 + i * 2) * 2.5; c.line(43 + Math.sin(t) * 19, y - Math.cos(t) * 20, 43 + Math.sin(t) * far, y - Math.cos(t) * (far + 1), 3.4, p.spark); }
      });
      k.each(function (dt) { if (st !== 1) return false; clock += dt; ms += dt * 410; if (clock > 2.2 + n * 0.4) { clock = 0; set(2); say('Call finished'); return false; } word.textContent = Math.round(ms) + ' ms'; return true; });
      k.on(b, 'click', function () { ms = 0; clock = 0; set(1); say('Calling'); });
      set(first);
    });
  });
})();
