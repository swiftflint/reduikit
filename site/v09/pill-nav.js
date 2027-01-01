/* Pill nav: a solid red bar with one pale tile that stretches from page to page like a drop of liquid. */
(function () {
  'use strict';
  var V = window.V09, ITEMS = ['Home', 'Donate', 'Centres', 'Stories', 'Help'];
  V.demo('pill_nav', '<nav class="pn" aria-label="Example"><i class="pn-tile"></i>' + ITEMS.map(function (t, i) { return '<button type="button"' + (i === 1 ? ' aria-current="page"' : '') + '>' + t + '</button>'; }).join('') + '</nav>', function (k, say) {
    var nav = k.$('.pn'), tile = k.$('.pn-tile'), items = k.$$('button'), sel = 1, sl, sr;
    function draw() { var w = Math.max(20, sr.x - sl.x), fast = Math.min(12, Math.abs(sl.v + sr.v) / 110); tile.style.transform = 'translateX(' + sl.x + 'px)'; tile.style.width = w + 'px'; tile.style.top = fast + 'px'; tile.style.bottom = fast + 'px'; }
    function edges(b) { return [b.offsetLeft - 4, b.offsetLeft + b.offsetWidth + 4]; }
    sl = k.spring(0, function () { draw(); }, 260, 24, 0.1); sr = k.spring(0, function () { draw(); }, 260, 24, 0.1);
    function place(now) { var e = edges(items[sel]); if (now) { sl.set(e[0]); sr.set(e[1]); } else { var right = e[0] > sl.x; sl.k = right ? 190 : 480; sl.c = right ? 21 : 32; sr.k = right ? 480 : 190; sr.c = right ? 32 : 21; sl.to(e[0]); sr.to(e[1]); } }
    place(true); var ro = new ResizeObserver(function () { place(true); }); ro.observe(nav); k.ends.push(function () { ro.disconnect(); });
    items.forEach(function (b, i) {
      k.on(b, 'click', function () { items[sel].removeAttribute('aria-current'); sel = i; b.setAttribute('aria-current', 'page'); place(); say(ITEMS[i]); });
      k.on(b, 'keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); items[(i + d + items.length) % items.length].focus(); } });
    });
  });
})();
