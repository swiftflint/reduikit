/* Hold button: a thick block you push down. Keep holding and it sinks flush with its base. Styles live in v09/buttons.css. */
(function () {
  'use strict';
  var HOLD = 1.4;
  // Loaded before the v09 kit, so it registers itself on first use.
  function add() {
    window.V09.demo('hold_button', '<button type="button" class="ho"><i class="ho-base"></i><i class="ho-side"></i><span>Hold to delete</span></button>', function (k, say) {
      var b = k.$('.ho'), label = b.querySelector('span'), t = 0, held = false, done = false, back = k.spring(0, function (v) { if (!held && !done) show(v); }, 300, 17);
      function show(v) { b.style.setProperty('--t', Math.max(-0.12, Math.min(1, v))); }
      function down() { if (done) { done = false; b.classList.remove('done'); t = 0; back.set(1).to(0); label.textContent = 'Hold to delete'; say('Ready again'); return; } held = true; t = Math.max(0, back.x); k.ask(); }
      function up() { if (!held) return; held = false; if (!done) { back.set(t).to(0); t = 0; label.textContent = 'Hold to delete'; } }
      k.each(function (dt) {
        if (!held || done) return false; t += dt / HOLD; show(t); label.textContent = 'Keep holding ' + Math.min(99, Math.round(t * 100)) + '%';
        if (t >= 1) { done = true; held = false; show(1); b.classList.add('done'); label.textContent = 'Deleted'; say('Deleted. Press to reset.'); return false; }
        return true;
      });
      k.on(b, 'pointerdown', function (e) { if (!e.button) { b.setPointerCapture(e.pointerId); down(); } });
      k.on(b, 'pointerup pointercancel blur', up);
      k.on(b, 'contextmenu', function (e) { e.preventDefault(); });
      k.on(b, 'keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) down(); } });
      k.on(b, 'keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') up(); });
    });
  }
  var D = window.V04_DEMOS = window.V04_DEMOS || {};
  D.hold_button = {
    html: function () { add(); return D.hold_button.html(); },
    mount: function (root, say) { return D.hold_button.mount(root, say); }
  };
})();
