/* Staggered menu: five wide steps that come down like a staircase, each further in than the last. */
(function () {
  'use strict';
  var ITEMS = ['Book a visit', 'Centres', 'Your visits', 'Stories', 'Help'];
  window.V09.demo('staggered_menu', '<div class="stairs" data-open><div class="sm-head"><b>Where to?</b><button type="button" aria-expanded="true" aria-controls="smSteps">Close</button></div><ul id="smSteps">' + ITEMS.map(function (t, i) { return '<li style="--i:' + i + '"><button type="button">' + t + '</button></li>'; }).join('') + '</ul></div>', function (k, say) {
    var root = k.$('.stairs'), b = k.$('.sm-head button'), list = k.$('ul'), open = true;
    function set(v) { open = v; root.toggleAttribute('data-open', v); list.inert = !v; b.setAttribute('aria-expanded', v); b.textContent = v ? 'Close' : 'Menu'; say(v ? 'Menu open' : 'Menu closed'); }
    k.on(b, 'click', function () { set(!open); });
    k.on(list, 'click', function (e) { if (e.target.tagName === 'BUTTON') say(e.target.textContent); });
    k.on(root, 'keydown', function (e) { if (e.key === 'Escape' && open) { set(false); b.focus(); } });
  });
})();
