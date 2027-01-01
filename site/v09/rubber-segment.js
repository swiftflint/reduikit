/* Rubber segment: separate blocks. The chosen one swells and shoves its neighbours along. */
(function () {
  'use strict';
  var V = window.V09, ITEMS = ['Whole blood', 'Plasma', 'Platelets'];
  V.demo('rubber_segment', '<div class="rs" role="radiogroup" aria-label="What to give">' + ITEMS.map(function (t, i) { return '<button type="button" role="radio" aria-checked="' + !i + '" tabindex="' + (i ? -1 : 0) + '">' + t + '</button>'; }).join('') + '</div>', function (k, say) {
    var items = k.$$('button'), sel = 0;
    var s = items.map(function (b, i) { return k.spring(i ? 0 : 1, function (x, v) { var big = V.clamp(x, -0.3, 1.3), wob = V.clamp(v / 90, -0.07, 0.07); b.style.flexGrow = 88 + 62 * big; b.style.height = 46 + 18 * big - 46 * wob + 'px'; b.style.fontSize = 15 + 4 * V.sat(x) + 'px'; }, 300, 12); });
    s.forEach(function (x) { x.set(x.x); });
    function pick(i, focus) { if (i === sel) { s[i].to(1, 5); return; } items[sel].setAttribute('aria-checked', 'false'); items[sel].tabIndex = -1; s[sel].to(0); sel = i; items[i].setAttribute('aria-checked', 'true'); items[i].tabIndex = 0; s[i].to(1); if (focus) items[i].focus(); say(ITEMS[i]); }
    items.forEach(function (b, i) {
      k.on(b, 'click', function () { pick(i); });
      k.on(b, 'keydown', function (e) { var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); pick((i + d + items.length) % items.length, true); } });
    });
  });
})();
