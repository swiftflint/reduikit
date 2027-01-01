/* Card nav: a bar that opens into three big colour tiles of different sizes. */
(function () {
  'use strict';
  window.V09.demo('card_nav', '<div class="cn" data-open><div class="cn-bar"><b>Donor centre</b><button type="button" aria-expanded="true" aria-controls="cnTiles">Close</button></div><div class="cn-tiles" id="cnTiles"><a href="#/components/card_nav" class="t0"><canvas></canvas><b>Give blood</b><span>Book a chair near you. It takes about ten minutes.</span></a><a href="#/components/card_nav" class="t1"><b>Find a centre</b><span>Open late on Thursdays</span></a><a href="#/components/card_nav" class="t2"><b>Your results</b><span>Ready after two days</span></a></div></div>', function (k, say) {
    var root = k.$('.cn'), b = k.$('.cn-bar button'), tiles = k.$('.cn-tiles'), open = true, fall = k.spring(1, null, 200, 11);
    k.canvas('.cn canvas', 90, 96, function (c, p) { c.drop(32, 62 - (1 - fall.x) * 46, 30, p.on_accent); c.drop(74, 78 - (1 - fall.x) * 80, 14, p.spark); });
    function set(v) { open = v; root.toggleAttribute('data-open', v); tiles.inert = !v; b.setAttribute('aria-expanded', v); b.textContent = v ? 'Close' : 'Menu'; if (v) { fall.set(0); k.later(function () { fall.to(1); }, 160); } say(v ? 'Menu open' : 'Menu closed'); }
    k.on(b, 'click', function () { set(!open); });
    k.on(root, 'keydown', function (e) { if (e.key === 'Escape' && open) { set(false); b.focus(); } });
  });
})();
