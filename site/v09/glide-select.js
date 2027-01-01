/* Glide select: a field with a red drawer. A pale plate slides to the option under the pointer. */
(function () {
  'use strict';
  var V = window.V09, ITEMS = ['Northside', 'Harbour Street', 'Old Mill', 'University', 'Mobile clinic'], ROW = 48;
  V.demo('glide_select', '<div class="gs"><button type="button" class="gs-field" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="gsList" aria-label="Centre"><span>Northside</span><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></i></button><ul id="gsList" role="listbox" aria-label="Centres" inert><i></i>' + ITEMS.map(function (t, i) { return '<li role="option" id="gs' + i + '" aria-selected="' + !i + '">' + t + '</li>'; }).join('') + '</ul></div>', function (k, say) {
    var root = k.$('.gs'), b = k.$('.gs-field'), list = k.$('ul'), plate = k.$('ul > i'), opts = k.$$('li'), sel = 0, cur = 0, open = false;
    var y = k.spring(0, function (x, v) { plate.style.transform = 'translateY(' + x + 'px) scaleY(' + (1 + Math.min(0.35, Math.abs(v) / 2600)) + ')'; }, 420, 27, 0.05);
    function aim(i, now) { cur = i; now ? y.set(i * ROW) : y.to(i * ROW); opts.forEach(function (o, n) { o.toggleAttribute('data-on', n === i); }); b.setAttribute('aria-activedescendant', open ? 'gs' + i : ''); }
    function set(v) { open = v; root.toggleAttribute('data-open', v); list.inert = !v; b.setAttribute('aria-expanded', v); aim(sel, true); }
    function pick(i) { opts[sel].setAttribute('aria-selected', 'false'); sel = i; opts[i].setAttribute('aria-selected', 'true'); b.querySelector('span').textContent = ITEMS[i]; set(false); say(ITEMS[i] + ' chosen'); }
    aim(0, true);
    k.on(b, 'click', function () { set(!open); });
    k.on(b, 'keydown', function (e) {
      var d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (d) { e.preventDefault(); open ? aim((cur + d + ITEMS.length) % ITEMS.length) : set(true); }
      else if (open && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(cur); } else if (e.key === 'Escape' && open) set(false);
    });
    opts.forEach(function (o, i) { k.on(o, 'pointermove', function () { if (cur !== i) aim(i); }); k.on(o, 'click', function () { pick(i); b.focus(); }); });
    k.on(document, 'pointerdown', function (e) { if (open && !root.contains(e.target)) set(false); });
    k.on(root, 'focusout', function (e) { if (open && !root.contains(e.relatedTarget)) set(false); });
  });
})();
