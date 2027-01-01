/* Pricing section: three plans as wide rows, each with a pile of blocks that grows with the plan. */
(function () {
  'use strict';
  var V = window.V09, PLANS = [['One centre', 'Bookings and reminders for a single site.', 0, 0, 'Start free'], ['A whole region', 'Up to twelve sites, with shared stock and staff.', 29, 23, 'Try for 14 days'], ['Nationwide', 'Every site you run, with your own sign-in and reports.', 79, 63, 'Talk to us']];
  V.demo('pricing_section', '<section class="pr"><header><h3>Pay for the sites you run</h3><label><span>Monthly</span><button type="button" role="switch" aria-checked="false" aria-label="Pay yearly"><i></i></button></label></header>' + PLANS.map(function (p, i) { return '<article class="p' + i + '"><canvas></canvas><div><h4>' + p[0] + '</h4><p>' + p[1] + '</p></div><div class="pr-cost"><b>$' + p[2] + '</b><small>' + (i ? 'a month each' : 'for good') + '</small></div><button type="button" class="pr-go">' + p[4] + '</button></article>'; }).join('') + '</section>', function (k, say) {
    var sw = k.$('[role=switch]'), word = k.$('header span'), nums = k.$$('.pr-cost b'), year = false;
    var cost = PLANS.map(function (p, i) { return k.spring(p[2], function (x) { nums[i].textContent = '$' + Math.round(x); }, 200, 26, 0.02); });
    k.$$('article').forEach(function (row, plan) {
      var H = plan === 1 ? 158 : 136, side = plan + 1, z = [], i, hop = function (on) { z.forEach(function (s, n) { k.later(function () { s.to(1, on); }, n * 28); }); };
      for (i = 0; i < side * side; i++) z.push(k.spring(0, null, 200, 11));
      k.canvas(row.querySelector('canvas'), 150, H, function (c, p) {
        var a = 23, b = 13, y0 = H / 2 + [12, 24, 20][plan], ink = plan === 1 ? p.on_accent : p.accent, other = plan === 1 ? p.spark : p.cool;
        for (var r = 0; r < side; r++) for (var q = 0; q < side; q++) {
          var tall = plan ? plan + side - 1 - Math.max(r, q) : 1, x = 75 + (q - r) * a, g = y0 + (q + r - side + 1) * b, y = g - 24 * tall * (plan === 2 ? 0.5 : 1) * z[r * side + q].x, t = (r + q) % 2 ? other : ink;
          c.quad(x - a, y, x, y + b, x, g + b, x - a, g, V.blend(t, p.deep, 0.24)); c.quad(x, y + b, x + a, y, x + a, g, x, g + b, V.blend(t, p.deep, 0.46)); c.quad(x - a, y, x, y - b, x + a, y, x, y + b, t);
        }
      });
      k.later(function () { hop(0); }, 150 + plan * 120); k.on(row, 'pointerenter', function () { hop(4); });
      k.on(row.querySelector('.pr-go'), 'click', function () { hop(7); say(PLANS[plan][0] + ' chosen'); });
    });
    k.on(sw, 'click', function () { year = !year; sw.setAttribute('aria-checked', year); word.textContent = year ? 'Yearly, a fifth off' : 'Monthly'; PLANS.forEach(function (p, i) { cost[i].to(p[year ? 3 : 2]); }); say(word.textContent); });
  }, true);
})();
