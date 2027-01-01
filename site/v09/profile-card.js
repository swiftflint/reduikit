/* Profile card: a cut-paper portrait whose layers slide apart as the card tilts under the pointer. */
(function () {
  'use strict';
  var V = window.V09, W = 190, H = 220;
  V.demo('profile_card', '<div class="pf-room"><article class="pf"><canvas></canvas><div><h3>Noor Adeyemi</h3><p>Ward nurse</p></div></article></div>', function (k) {
    var card = k.$('.pf'), room = k.$('.pf-room');
    function turn() { card.style.transform = 'rotateY(' + tx.x * 13 + 'deg) rotateX(' + -ty.x * 11 + 'deg)'; }
    var tx = k.spring(0, turn, 130, 13), ty = k.spring(0, turn, 130, 13);
    k.canvas(card.querySelector('canvas'), W, H, function (c, p) {
      var x = W / 2, a = tx.x, b = ty.x, hair = p.deep, skin = V.blend(p.spark, p.on_accent, 0.55);
      c.disc(x + 42 + a * 4, 62 + b * 3, 40, p.spark);
      c.disc(x + a * 9, 232 + b * 5, 78, p.accent);
      c.disc(x + a * 12, 112 + b * 7, 42, hair);
      c.line(x + a * 11, 130 + b * 7, x + a * 10, 160 + b * 6, 26, skin);
      c.disc(x + 4 + a * 15, 120 + b * 8, 32, skin);
      c.arc(x + 2 + a * 15, 110 + b * 8, 27, 3.3, 5.7, 15, hair);
      c.arc(x + a * 10, 154 + b * 6, 17, 0.3, 2.84, 8, p.on_accent);
    });
    k.on(room, 'pointermove', function (e) { var m = k.at(room, e); tx.to(V.clamp(m.x * 2 - 1, -1, 1)); ty.to(V.clamp(m.y * 2 - 1, -1, 1)); });
    k.on(room, 'pointerleave', function () { tx.to(0); ty.to(0); });
  });
})();
