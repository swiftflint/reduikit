/* Specular button: a button cut in facets. The light follows the pointer and each facet answers it. */
(function () {
  'use strict';
  var V = window.V09, W = 224, H = 56;
  function corner(i, j) {
    var k = i * 5 + j * 17;
    return [i * W / 9 + (i === 0 || i === 9 ? 0 : (V.seeded(k + 2) - 0.5) * 15), j * H / 2 + (j === 1 ? (V.seeded(k + 9) - 0.5) * 22 : 0)];
  }
  V.demo('specular_button', '<div class="sb-set"><button type="button" class="sb"><canvas></canvas><span>Reserve my chair</span></button><button type="button" class="sb sb-big"><canvas></canvas><span>Give today</span></button></div>', function (k, say) {
    k.$$('.sb').forEach(function (b, n) {
      var lx = k.spring(n ? 0.72 : 0.3, null, 170, 20), ly = k.spring(0.24, null, 170, 20), dip = k.spring(0, function (v) { b.style.setProperty('--dip', v); }, 420, 20);
      k.canvas(b.querySelector('canvas'), W, H, function (c, p) {
        for (var j = 0; j < 2; j++) for (var i = 0; i < 9; i++) {
          var a = corner(i, j), d = corner(i + 1, j), e = corner(i + 1, j + 1), f = corner(i, j + 1);
          for (var t = 0; t < 2; t++) {
            var q = t ? f : d, mx = (a[0] + q[0] + e[0]) / 3, my = (a[1] + q[1] + e[1]) / 3;
            var lit = V.sat(1 - Math.hypot(mx - lx.x * W, my - ly.x * H) / 74), cut = V.seeded(i * 11 + j * 29 + t * 7 + 1);
            var body = V.blend(p.accent, p.deep, 0.36 * cut * (1 - lit));
            c.tri(a[0], a[1], q[0], q[1], e[0], e[1], V.blend(body, p.on_accent, 0.26 * lit * (0.4 + 0.6 * cut)));
          }
        }
      });
      b.querySelector('canvas').style.width = '';
      k.on(b, 'pointermove', function (e) { var m = k.at(b, e); lx.to(m.x); ly.to(m.y); b.style.setProperty('--ry', (m.x - 0.5) * 16 + 'deg'); b.style.setProperty('--rx', (0.5 - m.y) * 22 + 'deg'); });
      k.on(b, 'pointerleave', function () { lx.to(n ? 0.72 : 0.3); ly.to(0.24); b.style.removeProperty('--ry'); b.style.removeProperty('--rx'); dip.to(0); });
      k.on(b, 'pointerdown', function () { dip.to(1); });
      k.on(b, 'pointerup', function () { dip.to(0); });
      k.on(b, 'click', function () { lx.to(lx.goal, 14); say(b.textContent + ' pressed'); });
    });
  });
})();
