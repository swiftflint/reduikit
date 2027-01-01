/* Key reveal: the padlock opens and each drop turns into the character it was hiding. */
(function () {
  'use strict';
  var V = window.V09, KEY = 'red-4f81-c20e-97', INK = ['accent', 'spark', 'cool'];
  V.demo('key_reveal', '<div class="kr"><button type="button" aria-pressed="false"><canvas></canvas><span>Reveal</span></button><code aria-label="Hidden key">' + KEY.split('').map(function (c, i) { return '<i style="--n:' + i + ';--c:var(--' + INK[i % 3] + ')" aria-hidden="true"><b>' + c + '</b></i>'; }).join('') + '</code></div>', function (k, say) {
    var box = k.$('.kr'), b = k.$('button'), code = k.$('code'), on = false, lock = k.spring(0, null, 330, 12);
    k.canvas('.kr canvas', 92, 52, function (c, p) {
      var x = 46, t = lock.x, side = 12 * t, y = 22 - 5 * t;
      c.arc(x + side, y, 7, Math.PI, V.TAU, 3.6, p.on_accent); c.line(x - 7 + side, y, x - 7 + side, 30, 3.6, p.on_accent); if (t < 0.5) c.line(x + 7 + side, y, x + 7 + side, 30, 3.6, p.on_accent);
      c.quad(x - 13, 27, x + 13, 27, x + 13, 46, x - 13, 46, p.on_accent); c.disc(x, 35, 2.8, p.accent); c.line(x, 35, x, 41, 2.6, p.accent);
    });
    k.on(b, 'click', function () { on = !on; lock.to(on ? 1 : 0); box.toggleAttribute('data-open', on); b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? 'Hide' : 'Reveal'; code.setAttribute('aria-label', on ? KEY : 'Hidden key'); say(on ? 'Key shown' : 'Key hidden'); });
  });
})();
