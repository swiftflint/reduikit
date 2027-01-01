/* FAQ section: questions on the left, one large answer on the right, and a drop for each question. */
(function () {
  'use strict';
  var V = window.V09, QA = [['What do I need to start?', 'Blood and Python 3. The add command copies a component and whatever it relies on into your project.'], ['How do palettes work?', 'A palette is one value you pass to every component. Swap it and the whole screen changes colour together.'], ['Does the motion cost much?', 'Springs only run while something is changing. Once it settles, nothing is redrawn.'], ['Can I change a component?', 'Yes. The source lives in your project, so edit it like any other file of yours.'], ['May I use it at work?', 'Yes. The kit is under the MIT licence, which covers client and commercial work.'], ['Is there a web version?', 'The previews on the site are written for the browser. The components themselves are native Blood.']];
  V.demo('faq_section', '<section class="fq"><div class="fq-list">' + QA.map(function (x, i) { return '<button type="button" aria-controls="fqA" aria-expanded="' + (i === 1) + '">' + x[0] + '</button>'; }).join('') + '</div><div class="fq-a" id="fqA" role="region" aria-live="polite" data-open><canvas></canvas><h3></h3><p></p></div></section>', function (k) {
    var qs = k.$$('.fq-list button'), box = k.$('.fq-a'), h = k.$('h3'), t = k.$('.fq-a p'), open = 1;
    var size = QA.map(function (_, i) { return k.spring(i === 1 ? 1 : 0, null, 320, 13); });
    k.canvas('.fq canvas', 170, 96, function (c, p) {
      var x = 2; size.forEach(function (s) { var r = Math.max(4, 7 + 13 * s.x), rest = open < 6 ? V.blend(p.accent, p.on_accent, 0.5) : V.blend(p.selected, p.text, 0.4); c.drop(x + r, 92 - r, r, V.blend(rest, p.spark, s.x)); x += r * 2 + 5; });
    });
    function fill() { h.textContent = open < 6 ? QA[open][0] : 'Pick a question'; t.textContent = open < 6 ? QA[open][1] : 'The answer opens here.'; }
    function set(i) {
      open = i === open ? 6 : i; qs.forEach(function (q, n) { q.setAttribute('aria-expanded', n === open); size[n].to(n === open ? 1 : 0); }); box.toggleAttribute('data-open', open < 6); fill();
      if (!V.calm.matches) [h, t].forEach(function (el, n) { el.animate([{ transform: 'translateY(26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: n * 50, fill: 'backwards', easing: 'cubic-bezier(.2,1.4,.4,1)' }); });
    }
    fill();
    qs.forEach(function (q, i) { k.on(q, 'click', function () { set(i); }); k.on(q, 'keydown', function (e) { var d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); qs[(i + d + 6) % 6].focus(); } }); });
  }, true);
})();
