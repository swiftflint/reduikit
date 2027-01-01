/* Pulse heart: a like button that floods red and throws off coloured drops. */
(function () {
  'use strict';
  var V = window.V09;
  V.demo('pulse_heart', '<button type="button" class="ph" aria-pressed="false" aria-label="Like this story"><canvas></canvas><b><i>128</i></b></button>', function (k, say) {
    var b = k.$('.ph'), num = k.$('.ph i'), on = false, n = 128, beat = k.spring(1, null, 420, 13), out = k.spring(0, null, 130, 17);
    k.canvas(b.querySelector('canvas'), 64, 64, function (c, p) {
      var x = 33, y = 25, a = 10 * beat.x, h = on ? p.on_accent : p.accent;
      c.quad(x - a * 0.92, y - a * 0.3, x + a * 0.92, y - a * 0.3, x + a * 1.62, y + a * 0.7, x - a * 1.62, y + a * 0.7, h);
      c.tri(x - a * 1.62, y + a * 0.7, x + a * 1.62, y + a * 0.7, x, y + a * 2.3, h);
      c.disc(x - a * 0.92, y, a, h); c.disc(x + a * 0.92, y, a, h);
      if (out.x > 0.02) for (var i = 0; i < 8; i++) { var t = i * 0.785 + 0.35, far = (24 + 3 * V.seeded(i + 4)) * out.x; c.disc(x + Math.cos(t) * far, y + 6 + Math.sin(t) * far, (2 + 1.6 * V.seeded(i + 21)) * V.sat(out.x), i % 2 ? p.cool : p.spark); }
    });
    k.on(b, 'click', function () {
      on = !on; n += on ? 1 : -1; b.setAttribute('aria-pressed', on); num.textContent = n;
      if (!V.calm.matches) num.animate([{ transform: 'translateY(' + (on ? 90 : -90) + '%)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,1.5,.4,1)' });
      beat.to(1, on ? 9 : -4); out.to(on ? 1 : 0); say(n + ' likes');
    });
  });
})();
