/* Footer section: two waves roll in, then one large line, a sign-up card and the links. */
(function () {
  'use strict';
  var V = window.V09, W = 820, H = 92;
  V.demo('footer_section', '<div class="ft"><canvas></canvas><div class="ft-body"><h3>Build something red</h3><div class="ft-main"><form novalidate><h4>News when there is some</h4><p>A short email for each release, and nothing in between.</p><div class="ft-in"><input type="email" aria-label="Email address" placeholder="you@example.com" autocomplete="off"><button type="submit">Subscribe</button></div><p class="ft-msg" role="status"></p></form>' + [['Components', 'Palettes', 'Get started'], ['Source', 'Releases', 'Licence']].map(function (c) { return '<ul>' + c.map(function (t) { return '<li><a href="#/components/footer_section">' + t + '</a></li>'; }).join('') + '</ul>'; }).join('') + '</div><small>Red UI Kit, free under the MIT licence.</small></div></div>', function (k) {
    var box = k.$('.ft'), form = k.$('form'), input = k.$('input'), msg = k.$('.ft-msg'), clock = 0, over = false, swell = k.spring(0.4, null, 40, 7);
    k.canvas('.ft canvas', W, H, function (c, p) {
      for (var l = 0; l < 2; l++) { var f = l ? 0.0115 : 0.0135, base = l ? 52 : 30, turn = l ? 0.4 + clock * 0.9 : 2.6 - clock * 0.7, pts = [0, H]; for (var i = 0; i <= 30; i++) { var x = W * i / 30; pts.push(x, base + 22 * swell.x * Math.sin(x * f + turn)); } pts.push(W, H); c.poly(l ? p.accent : p.spark, pts); }
    });
    k.$('.ft canvas').style.width = '100%';
    k.each(function (dt) { if (V.calm.matches || (!over && clock > 3)) return false; clock += dt; return true; });
    swell.to(1);
    k.on(box, 'pointerenter', function () { over = true; swell.to(1.15); }); k.on(box, 'pointerleave', function () { over = false; swell.to(0.9); });
    k.on(form, 'submit', function (e) {
      e.preventDefault(); var ok = /^\S+@\S+\.\S+$/.test(input.value.trim());
      input.setAttribute('aria-invalid', !ok); msg.className = 'ft-msg ' + (ok ? 'ok' : 'bad'); msg.textContent = ok ? 'Thank you. You’re on the list.' : 'That doesn’t look like an email address.'; if (ok) { form.classList.add('done'); swell.to(0.9, 6); } else input.focus();
    });
  }, true);
})();
