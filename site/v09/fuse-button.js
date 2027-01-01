/* Fuse button: press to light the coil. It burns inwards, and until it reaches the middle you can stop it. */
(function () {
  'use strict';
  var V = window.V09;
  V.demo('fuse_button', '<button type="button" class="fu"><span>Delete the draft</span><canvas></canvas></button>', function (k, say) {
    var b = k.$('.fu'), label = b.querySelector('span'), t = 0, lit = false, done = false;
    function word() { label.textContent = done ? 'Undo' : lit ? 'Stop, ' + Math.max(1, Math.ceil((1 - t) * 3)) + ' seconds' : 'Delete the draft'; b.classList.toggle('done', done); }
    k.canvas(b.querySelector('canvas'), 64, 58, function (c, p) {
      var ink = done ? p.ok : p.on_accent, x = 32, y = 29, n = 44, tx = x, ty = y;
      if (done) { c.line(x - 10, y, x - 3, y + 8, 4, ink); c.line(x - 3, y + 8, x + 11, y - 9, 4, ink); return; }
      for (var i = 0; i < n; i++) {
        var u = i / n, w = (i + 1.35) / n, a = u * 15 - 1.6, e = w * 15 - 1.6, r = V.mix(19, 2, u), s = V.mix(19, 2, w), burnt = u < t;
        c.line(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(e) * s, y + Math.sin(e) * s, burnt ? 1.5 : 4, V.fade(ink, burnt ? 0.4 : 1));
        if (burnt) { tx = x + Math.cos(e) * s; ty = y + Math.sin(e) * s; }
      }
      if (lit) {
        for (var m = 0; m < 6; m++) { var g = m * 1.047 + t * 40, far = 6 + 4 * V.seeded(m + 3 + Math.floor(t * 60)); c.line(tx, ty, tx + Math.cos(g) * far, ty + Math.sin(g) * far, 2.2, p.spark); }
        c.disc(tx, ty, 4.5, p.spark);
      }
    });
    k.each(function (dt) { if (!lit) return false; t += dt / 3; if (t >= 1) { t = 0; lit = false; done = true; say('Draft deleted. Press again to undo.'); } word(); return lit; });
    k.on(b, 'click', function () {
      if (done) { done = false; say('Draft restored'); } else if (lit) { lit = false; t = 0; say('Stopped'); } else { lit = true; t = 0.001; say('Deleting in three seconds'); }
      word(); k.ask();
    });
  });
})();
