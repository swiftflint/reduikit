/* Elastic slider: a taut string with the value hanging from it in a drop. Pull it down and let go and it twangs. */
(function () {
  'use strict';
  var V = window.V09, W = 340, H = 150, X0 = 28, X1 = W - 28, Y0 = 26, R = 25;
  V.demo('elastic_slider', '<div class="es" role="slider" tabindex="0" aria-label="Chair temperature" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"><canvas></canvas><b>40</b></div>', function (k) {
    var el = k.$('.es'), num = k.$('b'), v = 40;
    function place() { num.style.transform = 'translate(-50%,-50%) translate(' + (X0 + (X1 - X0) * V.sat(t.x)) + 'px,' + (Y0 + sag() + R * 1.72) + 'px)'; }
    function sag() { var q = V.sat(t.x); return 4 + 72 * q * (1 - q) + pull.x; }
    var t = k.spring(0.4, null, 420, 30, 0.0005), pull = k.spring(0, null, 620, 8, 0.05);
    k.canvas(el.querySelector('canvas'), W, H, function (c, p) {
      var x = X0 + (X1 - X0) * V.sat(t.x), y = Y0 + sag(), by = y + R * 1.72;
      c.line(x, y, X1, Y0, 6, p.border); c.line(X0, Y0, x, y, 6, p.accent); c.disc(X0, Y0, 8, p.accent); c.disc(X1, Y0, 8, p.border);
      c.drop(x, by, R, p.accent); c.disc(x, y, 5, p.spark); place();
    });
    function set(n) { v = n; t.to(n / 100); num.textContent = Math.round(n); el.setAttribute('aria-valuenow', Math.round(n)); }
    k.drag(el, function (x, y) { set(V.clamp((x * W - X0) / (X1 - X0), 0, 1) * 100); pull.to(V.clamp(y * H - 70, -18, 34)); }, function () { pull.to(0); });
    k.arrows(el, function () { return v; }, function (n) { set(n); pull.to(0, 90); });
  });
})();
