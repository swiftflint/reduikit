/* Status mark: a drop that waits, fills, gets ticked, cracks or spills. */
(function () {
  'use strict';
  var V = window.V09, WORDS = ['Waiting', 'Running', 'Done', 'Failed', 'Cancelled'];
  V.demo('status_mark', '<ul class="st">' + ['Check the sample', 'Match the type', 'Label the bag', 'Print the form', 'Call the courier'].map(function (t, i) { return '<li><canvas></canvas><b>' + t + '</b><span></span></li>'; }).join('') + '</ul><div class="k9-aside"><button type="button" data-go>Run again</button></div>', function (k, say) {
    var rows = k.$$('li').map(function (li, i) {
      var r = { st: 0, t: 0, li: li, end: [2, 2, 2, 3, 4][i], pop: null }; r.pop = k.spring(1, null, 420, 12);
      k.canvas(li.querySelector('canvas'), 36, 46, function (c, p) {
        var x = 18, y = 29, R = 13 * r.pop.x, st = r.st, i;
        if (st === 4) { c.line(x - 10, y + 9, x + 10, y + 9, 7, p.faint); c.disc(x - 10, y + 9, 3.5, p.faint); c.disc(x + 10, y + 9, 3.5, p.faint); c.disc(x + 13, y - 1, 2.4, p.faint); return; }
        c.drop(x, y, R, st === 2 ? p.ok : st === 3 ? p.danger : p.selected);
        if (st === 0) for (i = 0; i < 3; i++) c.disc(x - 5.5 + i * 5.5, y + 1, 1.9, p.muted);
        if (st === 1) for (i = 0; i < 26; i++) { var up = (i + 0.5) * 1.5; if (up > R * 3 * r.t) break; var ly = y + R - up, d = ly - y, h = d > -R / 2 ? Math.sqrt(Math.max(0, R * R - d * d)) : (d + R * 2) * 0.577; c.line(x - h, ly, x + h, ly, 1.7, p.accent); }
        if (st === 2) { c.line(x - 5.5, y, x - 1.5, y + 4.5, 3.2, p.surface); c.line(x - 1.5, y + 4.5, x + 6, y - 4.5, 3.2, p.surface); }
        if (st === 3) { c.line(x + 1, y - 23, x - 3.5, y - 7, 3, p.surface); c.line(x - 3.5, y - 7, x + 3.5, y - 1, 3, p.surface); c.line(x + 3.5, y - 1, x - 2, y + 5, 3, p.surface); c.line(x - 2, y + 5, x + 1, y + 14, 3, p.surface); }
      });
      return r;
    });
    function set(r, st) { r.st = st; r.li.dataset.st = st; if (st) r.pop.to(1, 7); if (st > 1) r.li.querySelector('span').textContent = WORDS[st]; }
    var i = -1;
    function start() { rows.forEach(function (r) { r.t = 0; set(r, 0); r.li.querySelector('span').textContent = WORDS[0]; }); i = 0; set(rows[0], 1); k.ask(); }
    k.each(function (dt) {
      if (i < 0) return false; var r = rows[i];
      r.t += dt / (V.calm.matches ? 0.05 : 1.3); r.li.querySelector('span').textContent = Math.min(100, Math.round(r.t * 100)) + '%';
      if (r.t >= (r.end === 2 ? 1 : 0.55)) { set(r, r.end); i++; if (i < rows.length) set(rows[i], 1); else { i = -1; say('All jobs finished'); return false; } }
      return true;
    });
    start(); k.on(k.$('[data-go]'), 'click', start);
  });
})();
