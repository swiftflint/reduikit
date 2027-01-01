/* Red UI Kit site. Routes: #/ , #/components/<name> , #/start */
(function () {
  'use strict';
  const S = window.REDUIKIT, P = window.RED_PARTS, CORE = window.RED_CORE;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const all = S.categories.flatMap((c) => c.items), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DROP = '<svg viewBox="0 0 32 33" aria-hidden="true"><path d="M16 2C16 2 5 13.4 5 20a11 11 0 0 0 22 0C27 13.4 16 2 16 2Z"/></svg>';
  let pack = localStorage.getItem('reduikit.pack'); if (!S.packs[pack]) pack = 'Paper';
  let off = [];

  function paint(name) {
    pack = name; localStorage.setItem('reduikit.pack', name);
    const p = S.packs[name], r = document.documentElement;
    for (const k in p.colors) r.style.setProperty('--' + k, p.colors[k]);
    r.classList.toggle('is-light', !p.dark);
    $$('[data-pack]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.pack === name));
  }
  const packs = () => '<div class="r-packs" role="group" aria-label="Palette">' + Object.entries(S.packs).map(([k, p]) => `<button data-pack="${k}" aria-pressed="${k === pack}" title="${p.label}" aria-label="${p.label}" style="--a:${p.colors.bg};--b:${p.colors.accent}"></button>`).join('') + '</div>';

  /* fetch the preview files a component needs, once, in order */
  const got = {};
  function load(slug) {
    const L = window.RED_LAZY; return Promise.all((L.need[slug] || []).map((i) => got[i] = got[i] || new Promise((ok) => {
      const f = L.files[i], css = /\.css/.test(f), el = document.createElement(css ? 'link' : 'script'); el.onload = el.onerror = ok;
      if (css) { el.rel = 'stylesheet'; el.href = f; document.head.insertBefore(el, $('#late')); } else { el.async = false; el.src = f; document.head.append(el); }
    })));
  }
  /* mount one live preview once its files are here */
  function mountSoon(box, slug) { let stop = null, dead = false; load(slug).then(() => { if (!dead) stop = mount(box, slug); }); return () => { dead = true; if (stop) stop(); box.innerHTML = ''; }; }
  /* mount one live preview into a box */
  function mount(box, slug) {
    const own = window.V04_DEMOS && window.V04_DEMOS[slug];
    box.innerHTML = own ? own.html() : CORE.html(slug);
    const d = $('#d', box); if (!d) return () => {};
    let stop = null;
    if (own) stop = own.mount(d, (m) => { const o = $('[data-out]', d); if (o) o.textContent = m; });
    else { CORE.bind(slug); stop = () => d._cleanup && d._cleanup(); }
    return () => { if (stop) stop(); box.innerHTML = ''; };
  }

  const FACES = ['wire_globe', 'gem_spin', 'liquid_fill', 'gyro_rings', 'cube_stack', 'bloom_dial', 'dna_helix', 'beating_drop', 'radial_bars'];
  const anim = (n, arg) => `<canvas data-anim="${n}"${arg != null ? ` data-arg='${arg}'` : ''} aria-hidden="true"></canvas>`;
  const tank = (t, v) => `<div>${anim('liquid_fill', v)}<b>${t}</b></div>`;

  function home() {
    return `<section class="r-hero"><canvas id="blood" aria-hidden="true"></canvas><div class="r-hero-in"><h1>Red UI Kit</h1><p>A full UI kit for the Blood language. ${all.length} native components with depth, motion and real red.</p><div class="r-act"><a class="r-btn white" href="#/components">Browse the kit</a><a class="r-btn clear" href="#/start">Get started</a></div></div></section>

    <section class="r-sec r-ring-sec"><div class="r-ring-head"><h2>Everything moves</h2><p>Drag to spin. Each one is a single Blood function that takes the time and draws a frame.</p><div><button class="r-arrow" data-turn="-1" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button class="r-arrow" data-turn="1" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></div>
      <div class="r-stage" id="stage"><div class="r-ring" id="ring">${FACES.map((s, i) => `<article style="--i:${i}"><div class="r-face">${anim(s)}</div><a href="#/components/${s}">${S.components[s].title}</a></article>`).join('')}</div></div></section>

    <section class="r-sec r-app-sec"><div class="r-app-head"><h2>Build the whole app with it</h2><p>A donor centre running on the kit. Charts, messages, alerts and controls share one shape and one palette, so they fit together the first time.</p></div>
      <div class="r-tilt"><div class="r-app" id="app"><aside><b>Northside donor centre</b><nav>${['Today', 'Donors', 'Stock', 'Messages', 'Reports'].map((x, i) => `<button data-nav aria-pressed="${!i}">${x}</button>`).join('')}</nav><div class="r-goal">${P.ring(.68, 'of today’s goal', 150)}</div></aside>
      <div class="r-app-main">${P.alertBox('O negative is low', 'Two days of stock left.', 'danger', 'Invite donors')}
        <div class="r-app-a"><div class="r-tile"><div class="r-big">184</div><p>donations this week</p>${P.area([12, 18, 15, 24, 31, 27, 38, 35, 47, 52, 49, 63], 620, 190)}</div>
        <div class="r-tile r-tanks"><h3>Stock by type</h3><div>${tank('O−', .18)}${tank('A+', .74)}${tank('B+', .55)}${tank('AB', .88)}</div></div></div>
        <div class="r-app-b"><div class="r-tile" id="hours"></div><div class="r-tile x-chat">${P.bubble('Can I come in at four?', 'Maya, 09:41')}${P.bubble('Yes, chair three is yours.', '', true)}</div><div class="r-tile r-beat">${anim('pulse_line')}<p>Chair three, all steady</p></div></div></div></div></div></section>

    <section class="r-sec r-depth"><div class="r-depth-t"><h2>3D without a 3D engine</h2><p>Cubes, gems and globes are drawn straight to the GPU by the same canvas as your buttons. Nothing extra to install.</p><a class="r-btn ink" href="#/components/cube_stack">See the 3D set</a></div><div class="r-depth-s">${anim('card_spin')}${anim('cube_stack')}${anim('spin_cube')}</div></section>

    <section class="r-pal" aria-label="Palettes">${Object.entries(S.packs).map(([k, p]) => `<button data-pack="${k}" aria-pressed="${k === pack}" style="background:${p.colors.bg};color:${p.colors.text};--c:${p.colors.accent};--s:${p.colors.spark};--k:${p.colors.cool}"><span class="r-pal-d">${DROP}</span><span><b>${p.label}</b><small>${p.note}</small></span></button>`).join('')}</section>

    <section class="r-sec r-code-sec"><div><h2>Copy it in and it’s yours</h2><p>No package to depend on. The command puts the source in your project, ready to change.</p></div><div><div class="r-code"><pre><code>python registry/add.py --registry . --out src beating_drop</code></pre><button data-copy="python registry/add.py --registry . --out src beating_drop">Copy</button></div><div class="r-code"><pre><code>${esc(S.components.beating_drop.usage)}</code></pre><button data-copy="${esc(S.components.beating_drop.usage)}">Copy</button></div></div></section>

    <section class="r-end">${anim('blood_rain')}<h2>Make something red</h2><div class="r-act"><a class="r-btn white" href="#/components">Browse the kit</a><a class="r-btn clear" href="#/start">Get started</a></div></section>`;
  }
  function index() {
    return `<section class="r-find"><div class="r-find-l"><h1>Components</h1>${finder()}</div><div class="r-find-r"><div class="r-peek"><div class="r-peek-box" id="peek"></div><a id="peekLink" href="#/components/gem_spin"></a></div></div></section>`;
  }
  function finder() {
    return `<input class="r-search" id="q" type="search" placeholder="Search ${all.length} components" aria-label="Search components" autocomplete="off"><div class="r-list" id="list">${S.categories.map((c) => `<section><h3>${c.label}</h3>${c.items.map((s) => `<a href="#/components/${s}" data-s="${s}">${S.components[s].title}</a>`).join('')}</section>`).join('')}<p class="r-none" hidden>No component matches that. Try a shorter word.</p></div>`;
  }
  function bindFinder() {
    const q = $('#q'); q.addEventListener('input', () => {
      const t = q.value.trim().toLowerCase(); let n = 0;
      $$('#list section').forEach((s) => { let m = 0; $$('a', s).forEach((a) => { const c = S.components[a.dataset.s], ok = !t || (c.title + ' ' + c.category + ' ' + c.description).toLowerCase().includes(t); a.hidden = !ok; m += ok; }); s.hidden = !m; n += m; });
      $('.r-none').hidden = n > 0;
    });
    q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const a = $('#list a:not([hidden])'); if (a) location.hash = a.getAttribute('href'); } });
  }
  function bindHome() {
    off.push(window.RED_BLOOD($('#blood')));
    const ring = $('#ring'), stage = $('#stage'), n = FACES.length, step = 360 / n; let a = 0, goal = 0, raf = 0, drag = null, last = scrollY, idx = 0;
    const faces = $$('article', ring);
    function frame() { raf = 0; a += (goal - a) * .12; if (Math.abs(goal - a) < .02) a = goal; ring.style.setProperty('--turn', a + 'deg'); const f = ((Math.round(-a / step) % n) + n) % n; if (f !== idx) mark(f); if (a !== goal) ask(); }
    function ask() { if (!raf) raf = requestAnimationFrame(frame); }
    function mark(f) { idx = f; faces.forEach((x, i) => { x.toggleAttribute('data-front', i === f); x.inert = i !== f; }); }
    function snap() { goal = Math.round(goal / step) * step; ask(); }
    mark(0);
    $$('[data-turn]').forEach((b) => b.addEventListener('click', () => { goal = (Math.round(goal / step) - +b.dataset.turn) * step; ask(); }));
    const down = (e) => { if (e.target.closest('a,button')) return; drag = { x: e.clientX, g: goal }; }, move = (e) => { if (drag) { goal = drag.g + (e.clientX - drag.x) * .22; ask(); } }, up = () => { if (drag) { drag = null; snap(); } };
    const scroll = () => { const b = stage.getBoundingClientRect(); if (!calm && !drag && b.bottom > 0 && b.top < innerHeight) { goal -= (scrollY - last) * .05; clearTimeout(scroll.t); scroll.t = setTimeout(snap, 160); ask(); } last = scrollY; };
    stage.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('scroll', scroll, { passive: true });
    off.push(() => { cancelAnimationFrame(raf); clearTimeout(scroll.t); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('scroll', scroll); });
    const h = $('#hours'); let hi = 3; const bars = () => { h.innerHTML = '<h3>Visits by hour</h3>' + P.bars(['9', '10', '11', '12', '1', '2', '3'], [34, 52, 41, 78, 60, 47, 30], hi); }; bars();
    h.addEventListener('click', (e) => { const x = e.target.closest('[data-i]'); if (x) { hi = +x.dataset.i; bars(); $(`[data-i="${hi}"]`, h).focus({ preventScroll: true }); } });
    $$('[data-nav]').forEach((x, _, l) => x.addEventListener('click', () => l.forEach((y) => y.setAttribute('aria-pressed', y === x))));
    const app = $('#app'), tilt = () => { const b = app.parentNode.getBoundingClientRect(); app.style.setProperty('--p', calm ? 0 : Math.max(0, Math.min(1, (b.top - innerHeight * .12) / (innerHeight * .75)))); };
    addEventListener('scroll', tilt, { passive: true }); tilt(); off.push(() => removeEventListener('scroll', tilt));
  }
  function runAnims() { $$('#view [data-anim]').forEach((c) => { const h = window.RED_ANIM.run(c, c.dataset.anim); if (c.dataset.arg) h.args[0] = +c.dataset.arg; off.push(h.stop); }); }
  function bindIndex() {
    bindFinder();
    const box = $('#peek'), link = $('#peekLink'); let stop = null, cur = '', wait = 0;
    const show = (s) => { if (s === cur || innerWidth < 900) return; cur = s; if (stop) stop(); stop = mountSoon(box, s); link.href = '#/components/' + s; link.textContent = 'Open ' + S.components[s].title; };
    const over = (e) => { const x = e.target.closest('[data-s]'); if (x) { clearTimeout(wait); wait = setTimeout(() => show(x.dataset.s), 120); } };
    $('#list').addEventListener('pointerover', over); $('#list').addEventListener('focusin', over); show('gem_spin');
    const peek = $('.r-peek'); if (!calm) peek.addEventListener('pointermove', (e) => { const b = peek.getBoundingClientRect(); peek.style.setProperty('--ry', ((e.clientX - b.left) / b.width - .5) * 10 + 'deg'); peek.style.setProperty('--rx', (.5 - (e.clientY - b.top) / b.height) * 8 + 'deg'); });
    off.push(() => { clearTimeout(wait); if (stop) stop(); });
  }

  function page(slug) {
    const c = S.components[slug], i = all.indexOf(slug), prev = all[i - 1], next = all[i + 1], cmd = `python registry/add.py --registry . --out src ${slug}`;
    return `<div class="r-doc"><aside class="r-side" id="side">${finder()}</aside><article class="r-page"><h1>${c.title}</h1><p class="r-lead">${esc(c.description)}</p>
      <div class="r-view" data-cat="${S.categories.findIndex((x) => x.items.includes(slug)) % 4}"><div class="r-demo" id="demo"></div></div>
      <div class="r-tabs" role="tablist"><button role="tab" aria-selected="true" data-t="use">How to use it</button><button role="tab" aria-selected="false" data-t="src">Source</button></div>
      <div id="use"><div class="r-code"><pre><code>${esc(cmd)}</code></pre><button data-copy="${esc(cmd)}">Copy</button></div><div class="r-code"><pre><code>${esc(c.usage)}</code></pre><button data-copy="${esc(c.usage)}">Copy</button></div>
      ${c.props && c.props.length ? `<table class="r-props"><tbody>${c.props.map((p) => `<tr><th scope="row">${esc(p[0])}</th><td><code>${esc(p[1])}</code></td><td>${esc(p[2] || '')}</td></tr>`).join('')}</tbody></table>` : ''}</div>
      <div id="src" hidden><div class="r-code"><pre><code id="code">Loading…</code></pre><button id="copySrc">Copy</button></div></div>
      <nav class="r-next" aria-label="More components">${prev ? `<a href="#/components/${prev}">Previous<b>${S.components[prev].title}</b></a>` : '<span></span>'}${next ? `<a href="#/components/${next}">Next<b>${S.components[next].title}</b></a>` : ''}</nav></article></div>`;
  }
  let sideTop = 0;
  function bindPage(slug) {
    off.push(mountSoon($('#demo'), slug)); bindFinder();
    const here = $(`#list [data-s="${slug}"]`), list = $('#list'); here.setAttribute('aria-current', 'page');
    const reveal = () => { const b = here.getBoundingClientRect(), l = list.getBoundingClientRect(); if (b.top < l.top || b.bottom > l.bottom) list.scrollTop += b.top - l.top - l.height / 3; };
    list.scrollTop = sideTop; reveal(); $('#q').addEventListener('input', (e) => { if (!e.target.value) reveal(); });
    list.addEventListener('scroll', () => { sideTop = list.scrollTop; }, { passive: true });
    let loaded = false; $$('.r-tabs button').forEach((t) => t.addEventListener('click', () => {
      $$('.r-tabs button').forEach((x) => x.setAttribute('aria-selected', x === t)); $('#use').hidden = t.dataset.t !== 'use'; $('#src').hidden = t.dataset.t !== 'src';
      if (t.dataset.t === 'src' && !loaded) { loaded = true; fetch('../' + S.components[slug].file).then((r) => { if (!r.ok) throw 0; return r.text(); }).then((x) => { const el = $('#code'); if (el) el.textContent = x; }).catch(() => { const el = $('#code'); if (el) el.textContent = 'The source could not be loaded. Open ' + S.components[slug].file + ' in the project instead.'; }); }
    }));
    $('#copySrc').addEventListener('click', (e) => copy(e.currentTarget, $('#code').textContent));
  }
  function start() {
    const code = (t) => `<div class="r-code"><pre><code>${esc(t)}</code></pre><button data-copy="${esc(t)}">Copy</button></div>`;
    return `<article class="r-page r-start"><h1>Get started</h1><p class="r-lead">You need Blood v${S.blood || '0.0.30'}. Three steps give you a running app with a spinning gem.</p>
    <h2>Make an app and add the kit</h2>${code("blood new my_app\ncd my_app\nblood pkg add ui --allow-ffi --allow-callback blood_ui_live_relayout_cb\nblood pkg add ui.tokens\nblood pkg add github:swiftflint/reduikit --branch main --allow-ffi --allow-callback blood_ui_live_relayout_cb")}<p>Keep this order. The two allow flags are Blood asking permission for the window and graphics code in its own ui package.</p>
    <h2>Write your first screen</h2><p>Replace everything in <code>main.blood</code> with this.</p>${code("namespace my_app\n\nstruct State {\n    tab: u64 = 0\n    clicks: u64 = 0\n    seconds: f32 = 0.6\n    playing: bool = false\n}\n\n@derive(Copy, Eq) enum Msg { Tab(u64), Clicked, Play, Tick }\n\nfn draw(s: State, mut v: ui.View<Msg>) {\n    let p = reduikit.palette(ui.tokens.Theme.Light, .Paper)\n    let page = v.style(ui.Style { bg: .Some(p.bg), pad: ui.Insets.all(28.0) })\n    let words = v.style(ui.Style { font: ui.Font.sized(16.0, ui.FACE_MEDIUM), color: .Some(p.text) })\n    let big = reduikit.components.ButtonSpec { kind: .Primary, size: .Lg }\n\n    v.col(\"page\", ui.Box { w: .Fill, h: .Fill, gap: 20.0, style: page }) { mut v =>\n        reduikit.components.tabs(mut v, \"tabs\", [\"Overview\", \"Settings\"], s.tab, 280.0, p, |i| Msg.Tab(i))\n        reduikit.components.gem_spin(mut v, \"gem\", s.seconds, 220.0, p)\n        v.text(\"count\", \"Clicked ${s.clicks} times\", words)\n        v.row(\"actions\", ui.Box { gap: 12.0 }) { mut v =>\n            reduikit.components.button(mut v, \"add\", \"Click me\", big, p, .Clicked)\n            reduikit.components.button(mut v, \"play\", if s.playing { \"Pause\" } else { \"Play\" }, big, p, .Play)\n        }\n    }\n}\n\nfn on(mut s: State, move msg: Msg, move cmds: ui.Cmds<Msg>) -> ui.Cmds<Msg> {\n    match msg {\n        .Tab(i) => { s.tab = i }\n        .Clicked => { s.clicks += 1u64 }\n        .Play => {\n            s.playing = !s.playing\n            if s.playing { cmds.after(std.time.millis(16), .Tick) }\n        }\n        .Tick => {\n            if s.playing {\n                s.seconds += 0.016\n                cmds.after(std.time.millis(16), .Tick)\n            }\n        }\n    }\n    move cmds\n}\n\npub fn main() -> u8 {\n    provide { ui.WindowHost } { ui.run(\"My Blood app\", 720.0, 520.0, State {}, draw, on) }\n}")}
    <h2>Run it</h2>${code('blood run')}<p>Press Play and the gem turns.</p>
    <h2>Or copy single components</h2><p>This keeps the source in your own project. It needs Python 3.</p>${code('git clone https://github.com/swiftflint/reduikit\npython reduikit/registry/add.py --registry ./reduikit --out ./src button tabs gem_spin')}
    <h2>Pick a palette</h2><p>Click one to recolour this whole site, then pass its name to <code>reduikit.palette</code>.</p><div class="r-swatches">${Object.entries(S.packs).map(([k, p]) => `<button data-pack="${k}" aria-pressed="${k === pack}" style="background:${p.colors.surface};color:${p.colors.text}"><span>${['accent', 'accent-ink', 'selected', 'ok', 'warn'].map((c) => `<i style="background:${p.colors[c]}"></i>`).join('')}</span><b>${p.label}</b><small style="color:${p.colors.muted}">${p.note}</small></button>`).join('')}</div>
    <h2>For coding agents</h2><p>Point your agent at <a href="../llms-full.txt">llms-full.txt</a> for every exact signature, or at <a href="../registry.json">registry.json</a> for the full list.</p></article>`;
  }
  function copy(b, t) { navigator.clipboard.writeText(t).then(() => { b.textContent = 'Copied'; }, () => { b.textContent = 'Press Ctrl+C'; }); setTimeout(() => { b.textContent = 'Copy'; }, 1400); }

  function go() {
    off.forEach((f) => f && f()); off = [];
    const h = location.hash.replace(/^#\/?/, ''), m = /^components\/(\w+)/.exec(h), slug = m && S.components[m[1]] ? m[1] : null, v = $('#view');
    const kind = slug ? 'page' : /^components/.test(h) ? 'index' : /^(start|docs)/.test(h) ? 'start' : 'home'; document.body.className = 'r-' + kind;
    v.innerHTML = kind === 'page' ? page(slug) : kind === 'start' ? start() : kind === 'index' ? index() : home();
    document.title = (slug ? S.components[slug].title + ' | ' : kind === 'start' ? 'Get started | ' : kind === 'index' ? 'Components | ' : '') + (kind === 'home' ? 'Red UI Kit: UI components for the Blood programming language' : 'Red UI Kit');
    $$('.r-nav a').forEach((a) => a.toggleAttribute('data-on', a.dataset.k === kind || (a.dataset.k === 'page' && kind === 'index')));
    scrollTo(0, 0); if (kind === 'home') { bindHome(); runAnims(); } if (kind === 'index') bindIndex(); if (slug) bindPage(slug); paint(pack);
  }
  document.addEventListener('click', (e) => { const p = e.target.closest('[data-pack]'), c = e.target.closest('[data-copy]'); if (p) paint(p.dataset.pack); if (c && c.closest('#view .r-code')) copy(c, c.dataset.copy); });
  document.addEventListener('keydown', (e) => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable && $('#q')) { e.preventDefault(); $('#q').focus(); } });
  addEventListener('hashchange', go);
  $('.r-brand').insertAdjacentHTML('afterbegin', DROP); $('#packs').innerHTML = packs(); paint(pack); go();
})();
