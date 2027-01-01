/* Border glow: a card ringed with coloured rays that reach for the pointer. */
(function () {
  'use strict';
  var V = window.V09, W = 380, H = 260, M = 32, N = 60, IW = W - M * 2, IH = H - M * 2;
  V.demo('border_glow', '<div class="bg9" tabindex="0"><canvas></canvas><div><h3>Bright at the edges</h3><p>Come close to any side and the rays reach out to meet you.</p></div></div>', function (k) {
    var box = k.$('.bg9'), hx = k.spring(W - M, null, 120, 15, 0.05), hy = k.spring(M, null, 120, 15, 0.05), f = k.spring(0.75, null, 150, 13);
    k.canvas(box.querySelector('canvas'), W, H, function (c, p) {
      var tones = [p.accent, p.spark, p.cool];
      for (var i = 0; i < N; i++) {
        var s = (i + 0.5) * (IW + IH) * 2 / N, x = M, y = M, nx = 0, ny = 0;
        if (s < IW) { x += s; ny = -1; } else if (s < IW + IH) { x += IW; y += s - IW; nx = 1; } else if (s < IW * 2 + IH) { x += IW - (s - IW - IH); y += IH; ny = 1; } else { y += IH - (s - IW * 2 - IH); nx = -1; }
        var lx = (x - W / 2) / (IW / 2), ly = (y - H / 2) / (IH / 2), dx = nx + (ny ? lx * lx * lx * 0.55 : 0), dy = ny + (nx ? ly * ly * ly * 0.55 : 0);
        var near = V.sat(1 - Math.hypot(x - hx.x, y - hy.x) / 250), len = 5 + 19 * f.x * near * near * (0.7 + 0.3 * V.seeded(i));
        c.line(x - dx * 4, y - dy * 4, x + dx * len, y + dy * len, 7, tones[i % 3]); c.disc(x + dx * len, y + dy * len, 3.5, tones[i % 3]);
      }
    });
    k.on(box, 'pointermove', function (e) { var m = k.at(box, e); hx.to(m.x * W); hy.to(m.y * H); f.to(1.1); });
    k.on(box, 'pointerleave blur', function () { hx.to(W - M); hy.to(M); f.to(0.75); });
    k.on(box, 'focus', function () { f.to(1.2); });
  });
})();
