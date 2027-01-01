/* Counter: an odometer. Each digit is a real ten-sided drum in CSS 3D; the last one is red. */
(function () {
  'use strict';
  var V = window.V09, N = 6;
  V.demo('counter', '<div class="ct" role="img">' + Array(N).fill('<span><i>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (d) { return '<b style="--d:' + d + '">' + d + '</b>'; }).join('') + '</i></span>').join('') + '</div><div class="k9-aside"><button type="button" data-n="1">Add one</button><button type="button" data-n="250">Add 250</button><button type="button" data-n="0">Start over</button></div>', function (k, say) {
    var box = k.$('.ct'), value = 128490, drums = k.$$('.ct i');
    var s = drums.map(function (d, i) { return k.spring(0, function (x) { d.style.transform = 'translateZ(-71px) rotateX(' + -x * 36 + 'deg)'; }, 90 + i * 14, 15 + i, 0.002); });
    function show(now) { drums.forEach(function (d, i) { var turns = Math.floor(value / Math.pow(10, N - 1 - i)); now ? s[i].set(turns % 10) : s[i].to(s[i].goal + roll(turns - at[i])); at[i] = turns; }); box.setAttribute('aria-label', value.toLocaleString('en') + ' donations'); }
    // Fast drums skip whole turns but still land on the right digit.
    function roll(n) { return n > 20 ? 10 + n % 10 : n; }
    var at = []; show(true);
    k.$$('[data-n]').forEach(function (b) { k.on(b, 'click', function () { var n = +b.dataset.n; value = n ? (value + n) % 1e6 : 128490; show(!n); say(value.toLocaleString('en') + ' donations'); }); });
    k.later(function () { value += 7; show(); }, 500);
  });
})();
