/* Warm tooltip: two small drops rise from the trigger and open into a marigold tip. */
(function () {
  'use strict';
  var TIPS = [['top', 'Who can receive it?', 'Any type can receive O negative'], ['right', 'How long?', 'About ten minutes'], ['bottom', 'How often?', 'Every twelve weeks at most'], ['left', 'Before you come', 'Eat something and drink plenty']];
  window.V09.demo('warm_tooltip', '<div class="wt-set">' + TIPS.map(function (t, i) { return '<span class="wt" data-side="' + t[0] + '"' + (i ? '' : ' data-open') + '><button type="button" aria-describedby="wt' + i + '">' + t[1] + '</button><i></i><i></i><span role="tooltip" id="wt' + i + '">' + t[2] + '</span></span>'; }).join('') + '</div>', function (k) {
    var all = k.$$('.wt'), wait;
    function show(el) { clearTimeout(wait); all.forEach(function (x) { x.toggleAttribute('data-open', x === el); }); }
    all.forEach(function (el) {
      k.on(el, 'pointerenter focusin click', function () { show(el); });
      k.on(el, 'pointerleave focusout', function () { wait = k.later(function () { el.removeAttribute('data-open'); }, 160); });
    });
    k.on(k.root, 'keydown', function (e) { if (e.key === 'Escape') show(null); });
  });
})();
