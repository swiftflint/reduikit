/* Scrub field: drag anywhere across it. The bars swell around the value as it passes. */
(function () {
  'use strict';
  var V = window.V09, W = 300, H = 118;
  V.demo('scrub_field', '<div class="sf" role="slider" tabindex="0" aria-label="Warmth" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"><canvas></canvas><div><span>Warmth</span><b>62</b></div></div>', function (k) {
    var el = k.$('.sf'), num = k.$('b'), v = 62, t = k.spring(0.62, null, 300, 22, 0.0005), swell = k.spring(0, null, 260, 14);
    k.canvas(el.querySelector('canvas'), W, H, function (c, p) {
      var q = V.sat(t.x), near = Math.round(q * 30);
      for (var i = 0; i < 31; i++) { var d = (i - q * 30) / (2.6 + swell.x * 1.4), tall = 8 + (40 + swell.x * 8) / (1 + d * d), x = 18 + (W - 36) * i / 30; c.line(x, H - 14 - tall, x, H - 14, 5, i === near ? p.spark : i < near ? p.accent : p.border); }
    });
    function set(n) { v = n; t.to(n / 100); num.textContent = Math.round(n); el.setAttribute('aria-valuenow', Math.round(n)); }
    k.drag(el, function (x) { swell.to(1); set(V.clamp((x * W - 18) / (W - 36), 0, 1) * 100); }, function () { swell.to(0); });
    k.arrows(el, function () { return v; }, set);
  });
})();
