/* Red UI Kit: browser previews of the v10 components. Each mirrors src/components/<name>.blood. */
(function () {
  'use strict';
  var D = window.V04_DEMOS = window.V04_DEMOS || {};
  var wrap = function (body, w) { return '<div class="stage-inner" id="d"' + (w ? ' style="width:100%;max-width:' + w + 'px"' : '') + '>' + body + '<div class="x-out" data-out aria-live="polite"></div></div>'; };
  var q = function (r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  // State in, markup out, redraw on click. Every [data-i] reports its index.
  function live(slug, state, view, on, width) {
    D[slug] = {
      html: function () { return wrap('<div class="x-live"></div>', width); },
      mount: function (root, say) {
        var s = JSON.parse(JSON.stringify(state)), box = root.querySelector('.x-live');
        function draw(focus) {
          box.innerHTML = view(s);
          if (focus != null) { var f = box.querySelector('[data-i="' + focus + '"]'); if (f && !f.disabled) f.focus({ preventScroll: true }); }
        }
        function click(e) { var b = e.target.closest('[data-i]'); if (!b || b.disabled || !on) return; var m = on(s, +b.dataset.i, b); draw(b.dataset.i); if (m) say(m); }
        box.addEventListener('click', click); draw();
        return function () { box.removeEventListener('click', click); };
      }
    };
  }
  function ring(v, label, size) {
    var r = 40, c = 2 * Math.PI * r, arc = c * 0.75;
    return '<div class="x-ring" style="width:' + size + 'px;height:' + size + 'px" role="img" aria-label="' + label + ' ' + Math.round(v * 100) + '%"><svg viewBox="0 0 100 100"><g transform="rotate(135 50 50)" fill="none" stroke-width="10"><circle cx="50" cy="50" r="' + r + '" stroke="var(--selected)" stroke-dasharray="' + arc + ' ' + c + '"/><circle cx="50" cy="50" r="' + r + '" stroke="var(--accent)" stroke-dasharray="' + arc * v + ' ' + c + '"/></g></svg><div><b>' + Math.round(v * 100) + '%</b><span>' + label + '</span></div></div>';
  }
  function area(vals, w, h) {
    var hi = Math.max.apply(0, vals), st = (w - 16) / (vals.length - 1);
    var pts = vals.map(function (v, i) { return [8 + i * st, h - 4 - v / hi * (h - 14)]; });
    var l = pts.map(function (p) { return p.join(' '); }).join(' L'), e = pts[pts.length - 1], grid = '';
    for (var g = 0; g < 4; g++) { var y = 10 + (h - 14) * g / 3; grid += '<path d="M0 ' + y + 'H' + w + '" stroke="var(--border)" stroke-opacity=".4"/>'; }
    return '<svg class="x-area" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Area chart, latest value ' + vals[vals.length - 1] + '">' + grid + '<path d="M8 ' + (h - 4) + ' L' + l + ' L' + e[0] + ' ' + (h - 4) + 'Z" fill="var(--accent)" fill-opacity=".26"/><path d="M' + l + '" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="' + e[0] + '" cy="' + e[1] + '" r="4.5" fill="var(--accent)" stroke="var(--text)" stroke-width="2.5"/></svg>';
  }
  function bars(labels, vals, sel) {
    var hi = Math.max.apply(0, vals);
    return '<div class="x-bars">' + labels.map(function (l, i) { return '<button data-i="' + i + '" aria-pressed="' + (i === sel) + '"><span><i style="height:' + Math.max(3, vals[i] / hi * 100) + '%"></i></span>' + l + '</button>'; }).join('') + '</div>';
  }
  function heat(n) {
    var o = '', seed = 7;
    for (var i = 0; i < n; i++) { seed = (seed * 48271) % 2147483647; var v = seed / 2147483647, l = v * (0.35 + 0.65 * Math.sin(i / 19) * Math.sin(i / 19)); o += '<i data-l="' + Math.min(4, Math.round(l * 5)) + '"></i>'; }
    return '<div class="x-heat" role="img" aria-label="Activity over ' + Math.ceil(n / 7) + ' weeks">' + o + '</div>';
  }
  function av(list, max) { return '<div class="x-av">' + list.slice(0, max).map(function (a, i) { return '<span data-t="' + i % 4 + '">' + a + '</span>'; }).join('') + (list.length > max ? '<span class="more">+' + (list.length - max) + '</span>' : '') + '</div>'; }
  function rating(v) { var o = ''; for (var i = 1; i < 6; i++) o += '<button data-i="' + i + '" aria-label="Rate ' + i + ' of 5" aria-pressed="' + (i <= v) + '"></button>'; return '<div class="x-rate">' + o + '</div>'; }
  function bubble(t, meta, mine) { return '<div class="x-msg' + (mine ? ' mine' : '') + '"><p>' + t + '</p>' + (meta ? '<small>' + meta + '</small>' : '') + '</div>'; }
  function meter(parts) { var t = ['accent', 'warn', 'link', 'ok']; return '<div class="x-meter"><div>' + parts.map(function (p, i) { return '<i style="width:' + p[1] + '%;background:var(--' + t[i] + ')"></i>'; }).join('') + '</div><ul>' + parts.map(function (p, i) { return '<li><i style="background:var(--' + t[i] + ')"></i>' + p[0] + ' ' + p[1] + '%</li>'; }).join('') + '</ul></div>'; }
  function menu() { return '<div class="x-menu" role="menu">' + [['Rename', 'F2'], ['Duplicate', 'Ctrl D'], ['Move to folder', ''], ['Delete', 'Del']].map(function (m, i) { return '<button role="menuitem" data-i="' + i + '"' + (i === 3 ? ' class="danger"' : '') + '>' + m[0] + '<kbd>' + m[1] + '</kbd></button>'; }).join('') + '</div>'; }
  function alertBox(t, d, tone, act) { return '<div class="x-alert" style="--t:var(--' + tone + ')"><div><b>' + t + '</b><p>' + d + '</p></div>' + (act ? '<button data-i="0">' + act + '</button>' : '') + '</div>'; }
  function qty(n, lo, hi) { return '<div class="x-qty"><button data-i="0" aria-label="One less"' + (n <= lo ? ' disabled' : '') + '>−</button><output>' + n + '</output><button data-i="1" aria-label="One more"' + (n >= hi ? ' disabled' : '') + '>+</button></div>'; }
  function choices(list, sel) { return '<div class="x-choice">' + list.map(function (c, i) { return '<button data-i="' + i + '" aria-pressed="' + (i === sel) + '"><i></i><b>' + c[0] + '</b><span>' + c[1] + '</span></button>'; }).join('') + '</div>'; }

  live('ring_gauge', { v: .68 }, function (s) { return '<div class="x-col">' + ring(s.v, 'Storage used', 168) + '<div class="x-rowc"><button class="btn secondary" data-i="0">Less</button><button class="btn secondary" data-i="1">More</button></div></div>'; }, function (s, i) { s.v = Math.max(0, Math.min(1, s.v + (i ? .08 : -.08))); });
  live('area_chart', {}, function () { return area([12, 18, 15, 24, 31, 27, 38, 35, 47, 52, 49, 63], 620, 220); }, null, 620);
  live('bar_chart', { i: 3 }, function (s) { return bars(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [34, 52, 41, 78, 60, 22, 17], s.i); }, function (s, i, b) { s.i = i; return 'Picked ' + b.textContent; }, 520);
  live('heat_calendar', {}, function () { return heat(26 * 7); });
  live('usage_meter', {}, function () { return meter([['Photos', 42], ['Apps', 21], ['Mail', 9], ['Backups', 6]]); }, null, 460);
  live('detail_list', {}, function () { return '<dl class="x-dl">' + [['Plan', 'Team'], ['Seats', '12 of 20'], ['Renews', '14 March'], ['Region', 'Frankfurt'], ['Owner', 'Ana Kovač']].map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>'; }, null, 420);
  live('timeline', { i: 2 }, function (s) { return '<ol class="x-time">' + [['Order placed', 'Paid by card', 'Mon 09:12'], ['Packed', 'Two boxes', 'Mon 15:40'], ['On its way', 'Left the Leipzig depot', 'Tue 06:05'], ['Delivered', '', 'Expected Wed']].map(function (r, i) { return '<li class="' + (i === s.i ? 'on' : i < s.i ? 'past' : '') + '"><b>' + r[0] + '</b>' + (r[1] ? '<p>' + r[1] + '</p>' : '') + '<small>' + r[2] + '</small></li>'; }).join('') + '</ol><button class="btn secondary" data-i="0">Next step</button>'; }, function (s) { s.i = (s.i + 1) % 4; });
  live('alert_banner', {}, function () { return '<div class="x-stack">' + alertBox('Payment failed', 'Your card was declined. Update it to keep your plan.', 'danger', 'Update card') + alertBox('Storage almost full', '2 GB left of 50 GB.', 'warn') + alertBox('Backup finished', 'All 1,204 files are safe.', 'ok') + '</div>'; }, function () { return 'Update card'; }, 560);
  live('chat_bubble', {}, function () { return '<div class="x-chat">' + bubble('Is the new build up?', 'Ana, 09:41') + bubble('Going out now. Tests are green.', '', true) + bubble('I’ll post the link when it’s live.', '09:42', true) + bubble('Great, thank you!', 'Ana, 09:43') + '</div>'; }, null, 440);
  live('avatar_group', {}, function () { return av(['AK', 'BT', 'CM', 'DO', 'EL', 'FR', 'GS'], 4); });
  live('pagination', { p: 4 }, function (s) { var f = Math.min(Math.max(0, s.p - 2), 4), o = '<button data-i="100"' + (s.p === 0 ? ' disabled' : '') + '>Previous</button>'; for (var i = f; i < f + 5; i++) o += '<button data-i="' + i + '"' + (i === s.p ? ' aria-current="page"' : '') + '>' + (i + 1) + '</button>'; return '<nav class="x-pages" aria-label="Pages">' + o + '<button data-i="101"' + (s.p === 8 ? ' disabled' : '') + '>Next</button></nav>'; }, function (s, i) { s.p = i === 100 ? s.p - 1 : i === 101 ? s.p + 1 : i; return 'Page ' + (s.p + 1) + ' of 9'; });
  live('breadcrumb', {}, function () { return '<nav class="x-crumb" aria-label="Breadcrumb"><button data-i="0">Workspace</button><i></i><button data-i="1">Design</button><i></i><button data-i="2">Icons</button><i></i><b aria-current="page">Arrow set</b></nav>'; }, function (s, i, b) { return 'Go to ' + b.textContent; });
  live('menu_list', {}, menu, function (s, i, b) { return b.firstChild.textContent; });
  live('drop_rating', { v: 3 }, function (s) { return rating(s.v); }, function (s, i) { s.v = i; return i + ' of 5'; });
  live('pin_code', { d: '41' }, function (s) { var o = ''; for (var i = 0; i < 6; i++) o += '<span class="' + (i === s.d.length ? 'on' : i < s.d.length ? 'full' : '') + '">' + (s.d[i] || '') + '</span>'; var k = ''; for (i = 1; i <= 10; i++) k += '<button class="btn secondary" data-i="' + i % 10 + '">' + i % 10 + '</button>'; return '<div class="x-col"><div class="x-pin">' + o + '</div><div class="x-keys">' + k + '<button class="btn ghost" data-i="99">Clear</button></div></div>'; }, function (s, i) { s.d = i === 99 ? '' : (s.d + i).slice(0, 6); return s.d.length === 6 ? 'Code complete' : ''; });
  live('choice_cards', { i: 1 }, function (s) { return choices([['Just me', 'One seat, local files'], ['My team', 'Shared projects, up to 20 people'], ['Company', 'Single sign-on and audit log']], s.i); }, function (s, i, b) { s.i = i; return b.querySelector('b').textContent; }, 620);
  live('tag_list', { t: ['native', 'charts', 'dark mode', 'forms'] }, function (s) { return s.t.length ? '<div class="x-tags">' + s.t.map(function (t, i) { return '<span>' + t + '<button data-i="' + i + '" aria-label="Remove ' + t + '">×</button></span>'; }).join('') + '</div>' : '<button class="btn secondary" data-i="0">Restore tags</button>'; }, function (s, i) { if (!s.t.length) { s.t = ['native', 'charts', 'dark mode', 'forms']; return ''; } return 'Removed ' + s.t.splice(i, 1)[0]; });
  live('quantity_stepper', { n: 2 }, function (s) { return qty(s.n, 1, 8); }, function (s, i) { s.n += i ? 1 : -1; });

  window.RED_PARTS = { ring: ring, area: area, bars: bars, heat: heat, av: av, rating: rating, bubble: bubble, meter: meter, menu: menu, alertBox: alertBox, qty: qty, choices: choices, q: q };
})();
