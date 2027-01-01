/* Red UI Kit: browser previews for the core components. Styles are in styles.css under "Core previews". */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const unit = (x) => Math.max(0, Math.min(1, x));
  const OUT = (t) => `<p class="k-out" data-out role="status">${t || ''}</p>`;
  const wrap = (max, inner) => `<div class="k-w" style="max-width:${max}px">${inner}</div>`;
  const range = (id, label, v, max) => `<label class="k-range"><span>${label}</span><input type="range" id="${id}" min="0" max="${max || 100}" value="${v}"></label>`;
  const drops = (n, cls) => Array.from({ length: n }, () => `<i class="${cls || ''}"></i>`).join('');

  const TYPES = /\b(u64|u32|f32|bool|str|ui|reduikit|Msg|Palette|Style|Box|View|Color)\b/g, WORDS = /\b(pub|fn|let|match|if|else|struct|enum|return|move|mut|true|false|namespace)\b/g;
  function highlight(code) {
    return esc(code).split('\n').map((line) => {
      // Strings and comments are set aside first so keywords inside them stay plain.
      const kept = []; const keep = (cls) => (m) => { kept.push(`<span class="${cls}">${m}</span>`); return `\u0001${kept.length - 1}\u0002`; };
      let s = line.replace(/&quot;.*?&quot;/g, keep('tok-str')).replace(/\/\/.*$/, keep('tok-cmt'));
      s = s.replace(WORDS, '<b class="tok-kw">$1</b>').replace(TYPES, '<span class="tok-ty">$1</span>');
      return `<span class="ln">${s.replace(/\u0001(\d+)\u0002/g, (_, i) => kept[+i]) || ' '}</span>`;
    }).join('');
  }

  /* Each demo is { html, bind(d, tools) }. tools: out(text), every(ms, fn), off(fn). */
  const D = {};
  const acts = (d, { out }) => $$('[data-a]', d).forEach((b) => b.addEventListener('click', () => out(`Sent ${b.dataset.a}`)));

  /* ---------- buttons ---------- */
  D.button = {
    html: () => `<div class="k-row"><button class="btn primary lg" data-a=".Save">Save changes</button><button class="btn secondary lg" data-a=".Copy">Make a copy</button></div><div class="k-row"><button class="btn primary" data-a=".Invite">Invite</button><button class="btn soft" data-a=".Preview">Preview</button><button class="btn secondary" data-a=".Share">Share</button><button class="btn ghost" data-a=".Skip">Skip</button><button class="btn danger" data-a=".Remove">Remove</button></div><div class="k-row"><button class="btn primary sm" data-a=".Small">Small</button><button class="btn secondary sm" data-a=".Small">Small</button><button class="btn secondary" disabled>Not available</button></div>${OUT('Press one to see the message it sends')}`,
    bind: acts
  };
  D.shimmer_button = {
    html: () => `<button class="k-shim" data-a=".Book" data-on><span>Book a visit</span><i></i><i></i><i></i></button><button class="btn secondary" id="flip" aria-pressed="true">Close the facets</button>${OUT()}`,
    bind(d, t) { acts(d, t); const b = $('.k-shim', d); $('#flip', d).addEventListener('click', (e) => { const on = b.toggleAttribute('data-on'); e.target.setAttribute('aria-pressed', on); e.target.textContent = on ? 'Close the facets' : 'Open the facets'; }); }
  };
  D.confirm_button = {
    html: () => `<button class="k-conf" id="go"><span>Delete album</span><i></i><i></i></button>${OUT('Press once to arm it, again to delete')}`,
    bind(d, { out, off }) {
      const b = $('#go', d); let armed = false, wait = 0;
      const set = (on) => { armed = on; b.toggleAttribute('data-armed', on); $('span', b).textContent = on ? 'Confirm Delete album' : 'Delete album'; };
      b.addEventListener('click', () => { clearTimeout(wait); if (armed) { set(false); out('Album deleted'); } else { set(true); out('Armed. Press again to delete'); wait = setTimeout(() => { set(false); out('Left alone, so it stood down'); }, 4000); } });
      off(() => clearTimeout(wait));
    }
  };
  const ICON = { add: 'M12 5v14M5 12h14', find: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 20 20', play: 'M8 5.5v13l10-6.5z', bell: 'M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 21h4' };
  const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
  D.icon_button = {
    html: () => `<div class="k-row k-gap"><button class="k-ib lg primary" data-a=".Play" aria-label="Play">${icon('play')}</button><button class="k-ib lg" data-a=".Add" aria-label="Add">${icon('add')}</button><button class="k-ib" data-a=".Find" aria-label="Find">${icon('find')}</button><button class="k-ib soft" data-a=".Alerts" aria-label="Alerts">${icon('bell')}</button><button class="k-ib small" data-a=".AddSmall" aria-label="Add, small">${icon('add')}</button></div>${OUT('Every button is one whole drop')}`,
    bind: acts
  };
  D.magnetic_button = {
    html: () => `<button class="k-mag" data-a=".Join"><span>Join the list</span><i><b></b></i></button>${OUT('Move the pointer near it')}`,
    bind(d, t) {
      acts(d, t); const b = $('.k-mag', d);
      d.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, near = Math.abs(x) < r.width / 2 + 60 && Math.abs(y) < 90; b.toggleAttribute('data-near', near); if (!calm()) { b.style.setProperty('--x', near ? (x * .12).toFixed(1) + 'px' : '0px'); b.style.setProperty('--y', near ? (y * .18).toFixed(1) + 'px' : '0px'); } });
      d.addEventListener('pointerleave', () => { b.removeAttribute('data-near'); b.style.setProperty('--x', '0px'); b.style.setProperty('--y', '0px'); });
    }
  };
  const WAVE = 'M0 14 Q 15 0 30 14 T 60 14 T 90 14 T 120 14 T 150 14 T 180 14 T 210 14 T 240 14 T 270 14 T 300 14 T 330 14 T 360 14 T 390 14 T 420 14 T 450 14 T 480 14 V120 H0Z';
  const tide = (c) => `<svg class="${c}" viewBox="0 0 480 120" preserveAspectRatio="none" aria-hidden="true"><path d="${WAVE}"/></svg>`;
  D.liquid_button = {
    html: () => `<button class="k-liq" data-a=".Fill">${tide('a')}${tide('b')}<span>Top up my balance</span></button>${OUT('Press and hold to push the liquid down')}`, bind: acts
  };

  /* ---------- display ---------- */
  D.badge = { html: () => `<div class="k-row k-big"><span class="badge">New</span><span class="badge neutral">Draft</span><span class="badge ok">Paid</span><span class="badge warn">Due soon</span><span class="badge danger">Overdue</span><span class="badge link">Shared</span></div>` };
  D.status_dot = {
    html: () => `<div class="k-status">${[['ok', 'Open now'], ['accent', 'Calling a donor'], ['warn', 'Running late'], ['danger', 'Closed today'], ['link', 'Moved to room 4'], ['neutral', 'Not started']].map(([t, l]) => `<span data-tone="${t}"><i></i>${l}</span>`).join('')}</div>`
  };
  D.kbd = { html: () => `<dl class="k-keys">${[['Find anything', ['Ctrl', 'K']], ['Undo the last change', ['Ctrl', 'Z']], ['Save a copy', ['Ctrl', 'Shift', 'S']], ['Close this panel', ['Esc']]].map(([l, k]) => `<div><dt>${l}</dt><dd>${k.map((x) => `<kbd>${x}</kbd>`).join('')}</dd></div>`).join('')}</dl>` };
  D.ruler = {
    html: () => wrap(520, `<output class="k-read" id="v">64%</output><div class="k-ruler" id="r" aria-hidden="true"></div>${range('p', 'Progress', 64)}`),
    bind(d) {
      const n = 41, r = $('#r', d); r.innerHTML = drops(n); const ticks = $$('i', r);
      const set = (t) => { $('#v', d).textContent = Math.round(t * 100) + '%'; const mark = Math.round(t * (n - 1)); ticks.forEach((x, i) => { const k = unit(1 - Math.abs(i / (n - 1) - t) * 7); x.style.height = 14 + k * k * (3 - 2 * k) * 50 + 'px'; x.className = i === mark ? 'here' : i < mark ? 'done' : ''; }); };
      $('#p', d).addEventListener('input', (e) => set(e.target.value / 100)); set(.64);
    }
  };
  D.equaliser = {
    html: () => `<div class="k-eq" id="e" aria-hidden="true">${Array.from({ length: 5 }, () => `<span>${drops(5)}</span>`).join('')}</div><button class="btn secondary" id="t">Pause</button>`,
    bind(d, { every }) {
      let k = 0, play = true; const cols = $$('#e span', d);
      const draw = () => { k++; cols.forEach((c, i) => { const v = Math.round(5 * unit(.55 + .45 * Math.sin(k * .9 + i * 1.7) * Math.cos(k * .37 + i))); $$('i', c).forEach((b, r) => { const at = 5 - r; b.className = at > v ? '' : at === v ? 'top' : 'lit'; }); }); };
      draw(); every(240, () => play && draw()); $('#t', d).addEventListener('click', (e) => { play = !play; e.target.textContent = play ? 'Pause' : 'Play'; });
    }
  };
  D.progress_bar = {
    html: () => wrap(400, `<div class="k-prog"><div><b>Copying photos</b><output id="v">64%</output></div><div class="k-track"><i id="f" style="width:64%"></i></div></div>${range('p', 'Progress', 64)}`),
    bind(d) { $('#p', d).addEventListener('input', (e) => { $('#f', d).style.width = e.target.value + '%'; $('#v', d).textContent = e.target.value + '%'; }); }
  };
  D.skeleton = {
    html: () => wrap(400, `<div class="k-skel" id="s" aria-busy="true"><span class="sk" style="width:64px;height:64px"></span><div><span class="sk" style="width:60%;height:20px"></span><span class="sk" style="width:95%;height:14px"></span><span class="sk" style="width:74%;height:14px"></span></div></div><div class="k-skel" id="r" hidden><span class="k-face">MO</span><div><b>Mina Okafor</b><p>Gives every ten weeks at the Hill Street centre.</p></div></div>`) + '<button class="btn secondary" id="t">Show the content</button>',
    bind(d) { $('#t', d).addEventListener('click', (e) => { const s = $('#s', d), r = $('#r', d); s.hidden = !s.hidden; r.hidden = !s.hidden; e.target.textContent = s.hidden ? 'Show the placeholder' : 'Show the content'; }); }
  };
  D.marquee = {
    html: () => { const x = ['Open until nine', 'Walk in any day', 'Free parking', 'Juice and biscuits', 'Bring a friend'].map((w) => `<span>${w}</span><i></i>`).join(''); return wrap(680, `<div class="k-marq"><div>${x}<span class="k-dup" aria-hidden="true">${x}</span></div></div>`); }
  };
  D.number_ticker = {
    html: () => `<div class="k-tick"><div id="n" role="img"></div><p>Litres stored this year</p></div><div class="k-row"><button class="btn secondary" data-add="-740">Take some out</button><button class="btn primary" data-add="1385">Add a delivery</button></div>`,
    bind(d) {
      let v = 18429; const box = $('#n', d);
      const draw = () => {
        const s = String(v), have = $$('.dg', box);
        if (have.length !== s.length) box.innerHTML = [...s].map((_, i) => { const left = s.length - 1 - i; return `<span class="dg" data-g="${Math.floor(left / 3) % 3}"${left && left % 3 === 0 ? ' data-gap' : ''}><b></b><i></i></span>`; }).join('');
        $$('.dg', box).forEach((c, i) => { const b = $('b', c), x = +s[i]; if (b.textContent !== s[i]) { b.textContent = s[i]; if (!calm()) b.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, delay: i * 30, easing: 'cubic-bezier(.2,1.5,.4,1)', fill: 'backwards' }); } requestAnimationFrame(() => { $('i', c).style.height = 10 + x * 9 + 'px'; }); });
        box.setAttribute('aria-label', v.toLocaleString('en'));
      };
      $$('[data-add]', d).forEach((b) => b.addEventListener('click', () => { v = Math.max(0, v + +b.dataset.add); draw(); })); draw();
    }
  };
  const pips = (n, on) => Array.from({ length: n }, (_, i) => `<i${i === on ? ' class="on"' : ''}></i>`).join('');
  D.flip_words = {
    html: () => `<div class="k-flip"><p><span>Made for</span> <b id="w">nurses</b></p><div class="k-pips" id="p" aria-hidden="true">${pips(4, 0)}</div></div>`,
    bind(d, { every }) { const words = ['nurses', 'drivers', 'labs', 'donors'], w = $('#w', d); let i = 0; every(1700, () => { i = (i + 1) % 4; w.textContent = words[i]; w.toggleAttribute('data-odd', i % 2); w.animate([{ transform: `rotate(${i % 2 ? -5 : 5}deg) scale(.86)` }, {}], { duration: 420, easing: 'cubic-bezier(.2,1.6,.4,1)' }); $$('#p i', d).forEach((x, k) => x.classList.toggle('on', k === i)); }); }
  };
  const SAMPLE = '// One card on the morning board\nlet p = reduikit.palette(ui.tokens.Theme.Light, .Paper)\nreduikit.components.card(mut v, "today", "Today",\n    "Six visits booked", p) { mut v =>\n    v.label("First one at half past eight")\n}';
  D.code_block = {
    html: () => wrap(620, `<div class="k-code"><div><ol aria-hidden="true">${SAMPLE.split('\n').map((_, i) => `<li>${i + 1}</li>`).join('')}</ol><pre tabindex="0" aria-label="Code sample"><code>${highlight(SAMPLE)}</code></pre></div><footer><span>Blood</span><button class="btn secondary" id="c">Copy code</button></footer></div>`),
    bind(d, { off }) { let w = 0; $('#c', d).addEventListener('click', (e) => { const b = e.currentTarget, say = (t) => { b.textContent = t; clearTimeout(w); w = setTimeout(() => { b.textContent = 'Copy code'; }, 1500); }; (navigator.clipboard ? navigator.clipboard.writeText(SAMPLE) : Promise.reject()).then(() => say('Copied'), () => say('Copy failed')); }); off(() => clearTimeout(w)); }
  };
  D.ascii_glitch_ripple = {
    html: () => `<div class="k-glitch" id="g" role="img" aria-label="Signal found">${[...'Signal found'].map((c) => `<span aria-hidden="true">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</div>`,
    bind(d, { every }) { const text = 'Signal found', g = '#%&@*=+:?!', s = $$('#g span', d); let k = 4; const draw = () => { const w = k % (text.length + 6); s.forEach((x, i) => { const far = Math.abs(i - w); x.dataset.d = far < 3 ? far : ''; x.textContent = far < 3 ? g[(k * 3 + i * 7) % g.length] : text[i] === ' ' ? '\u00a0' : text[i]; }); k++; }; draw(); every(110, draw); }
  };
  D.animated_beam = {
    html: () => `<div class="k-beam" id="b"><span>Donor van</span><div aria-hidden="true">${drops(9)}</div><span id="to">Lab fridge</span></div>${OUT('In transit')}`,
    bind(d, { every, out }) {
      let t = .55; const pipe = $('#b div', d), beads = $$('i', pipe), end = $('#to', d);
      const draw = () => { const w = pipe.clientWidth; beads.forEach((b, i) => { const back = 8 - i, r = 9 - back * .7, x = t * (w + 60) - 6 - back * 7; b.style.cssText = `width:${r * 2}px;height:${r * 2}px;transform:translate(${x - r}px,-50%);opacity:${x > r && x < w - r ? 1 : 0}`; }); const full = t > .9; if (end.hasAttribute('data-full') !== full) { end.toggleAttribute('data-full', full); out(full ? 'Delivered' : 'In transit'); } };
      draw(); every(30, () => { t = (t + .009) % 1.12; draw(); });
    }
  };
  D.typing_animation = {
    html: () => `<div class="k-type" id="t"><span></span><i></i></div><button class="btn secondary" id="again">Type it again</button>`,
    bind(d, { every }) { const text = 'Your results are ready to read.', box = $('#t', d), s = $('span', box); let n = calm() ? text.length : 0; const draw = () => { s.textContent = text.slice(0, n); box.toggleAttribute('data-done', n >= text.length); }; draw(); every(60, () => { if (n < text.length) { n++; draw(); } }); $('#again', d).addEventListener('click', () => { n = calm() ? text.length : 0; draw(); }); }
  };
  D.animated_list = {
    html: () => wrap(440, '<div class="k-casc" id="l" aria-live="polite"></div>') + '<button class="btn secondary" id="add">Add the next one</button>',
    bind(d) { const all = ['Van left the depot', 'Six boxes loaded', 'Traffic on the bridge', 'Arrived at the clinic', 'Fridge door closed', 'Delivery signed for']; let n = 4; const draw = () => { $('#l', d).innerHTML = all.slice(0, n).map((x, i) => `<div style="--age:${Math.min(4, n - 1 - i)}"${i === n - 1 ? ' class="new"' : ''}><i></i>${x}</div>`).join(''); }; draw(); $('#add', d).addEventListener('click', () => { n = n < all.length ? n + 1 : 1; draw(); }); }
  };
  const STAR = '<svg viewBox="-10 -10 20 20" aria-hidden="true"><path d="M0-10 2.4-2.4 10 0 2.4 2.4 0 10-2.4 2.4-10 0-2.4-2.4Z"/></svg>';
  D.sparkles_text = { html: () => `<p class="k-star">Thank you, all of you<span>${STAR}${STAR}${STAR}</span></p>` };

  /* ---------- surfaces ---------- */
  D.card = { html: () => wrap(400, `<div class="k-card"><h3>Hill Street centre</h3><p>Six visits booked, two chairs free</p><div class="k-well"><b>08:30</b><span>First visit tomorrow</span></div><button class="btn primary">Open the diary</button></div>`) };
  D.spotlight_card = {
    html: () => wrap(440, `<div class="k-sun" id="c" tabindex="0"><h3>Lighter evenings</h3><p>From March the centre stays open until nine on weekdays.</p><span class="badge neutral">Starts 3 March</span></div>`) + OUT('Point at the card to raise the sun')
  };
  D.glow_border = { html: () => wrap(440, `<div class="k-frame"><div><h3>Chair three is yours</h3><p>Come in by the side door. Someone will meet you there at four.</p><button class="btn primary">I’m on my way</button></div></div>`) };
  D.bento_grid = {
    html: () => wrap(640, `<div class="k-bento">${[['Visits', 'Every booking on one page', 1], ['Stock', 'What is left, by type'], ['People', 'Who is on shift today'], ['Letters', 'Thank-you notes that send themselves'], ['Routes', 'Where each van is now'], ['Reports', 'One sheet, every Monday', 1]].map(([t, s, hot], i) => `<button data-i="${i % 3}"${hot ? ' class="hot"' : ''} data-t="${t}"><b>${t}</b><span>${s}</span><i></i></button>`).join('')}</div>`) + OUT(),
    bind(d, { out }) { $$('.k-bento button', d).forEach((b) => b.addEventListener('click', () => out(`Opened ${b.dataset.t}`))); }
  };

  /* ---------- navigation ---------- */
  const pickOne = (list, attr, fn) => list.forEach((b, i) => b.addEventListener('click', () => { list.forEach((x, k) => x.setAttribute(attr, k === i)); fn(i, b); }));
  const arrows = (list) => list.forEach((b, i) => b.addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (k) { e.preventDefault(); const n = list[(i + k + list.length) % list.length]; n.focus(); n.click(); } }));
  D.tabs = {
    html: () => wrap(440, `<div class="k-tabs" id="t" role="tablist" style="--n:3"><i aria-hidden="true"></i>${['Today', 'This week', 'Later'].map((x, i) => `<button role="tab" aria-selected="${!i}">${x}</button>`).join('')}</div><div class="k-tabp" id="p" role="tabpanel"></div>`),
    bind(d) { const says = [['6', 'visits, the first at half past eight'], ['31', 'visits, Thursday is the busiest'], ['84', 'visits booked up to April']], t = $('#t', d), list = $$('button', t), show = (i) => { t.style.setProperty('--i', i); $('#p', d).innerHTML = `<b>${says[i][0]}</b><span>${says[i][1]}</span>`; }; pickOne(list, 'aria-selected', show); arrows(list); show(0); }
  };
  D.stepper = {
    html: () => wrap(560, '<ol class="k-steps" id="s"></ol>') + '<div class="k-row"><button class="btn secondary" id="b">Back</button><button class="btn primary" id="n">Next step</button></div>',
    bind(d) { const l = ['Details', 'Health check', 'Pick a time', 'Done']; let c = 1; $('#s', d).innerHTML = l.map((x, i) => `<li><b>${i + 1}</b><span>${x}</span></li>`).join(''); const draw = () => { $$('#s li', d).forEach((x, i) => { x.toggleAttribute('data-on', i <= c); i === c ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current'); }); $('#b', d).disabled = c === 0; $('#n', d).disabled = c === l.length - 1; }; $('#b', d).addEventListener('click', () => { c = Math.max(0, c - 1); draw(); }); $('#n', d).addEventListener('click', () => { c = Math.min(l.length - 1, c + 1); draw(); }); draw(); }
  };
  D.command_palette = {
    html: () => wrap(540, `<div class="k-cmd"><input id="q" placeholder="Find a command" aria-label="Find a command" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="cmds"><div id="cmds" role="listbox" aria-label="Commands"></div><footer><span><kbd>Arrows</kbd> move</span><span><kbd>Enter</kbd> choose</span><span><kbd>Esc</kbd> clear</span></footer></div>`) + OUT(),
    bind(d, { out }) {
      const all = ['Book a visit', 'Call the next donor', 'Print the day sheet', 'Move a booking', 'Invite a colleague'], q = $('#q', d), l = $('#cmds', d); let sel = 0, hits = all;
      const draw = () => { hits = all.filter((x) => x.toLowerCase().includes(q.value.trim().toLowerCase())); sel = Math.min(sel, Math.max(0, hits.length - 1)); l.innerHTML = hits.map((x, i) => `<div role="option" id="cmd${i}" aria-selected="${i === sel}"><i></i>${x}</div>`).join('') || '<p><b>Nothing matches that</b>Try a shorter word.</p>'; hits.length ? q.setAttribute('aria-activedescendant', 'cmd' + sel) : q.removeAttribute('aria-activedescendant'); };
      const pick = (i) => { if (!hits[i]) return; out(`Chose ${hits[i]}`); q.value = ''; sel = 0; draw(); };
      q.addEventListener('input', () => { sel = 0; draw(); }); l.addEventListener('click', (e) => { const o = e.target.closest('[role=option]'); if (o) { pick([...l.children].indexOf(o)); q.focus({ preventScroll: true }); } });
      q.addEventListener('keydown', (e) => { const k = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (k && hits.length) { e.preventDefault(); sel = (sel + k + hits.length) % hits.length; draw(); } else if (e.key === 'Enter') pick(sel); else if (e.key === 'Escape') { q.value = ''; draw(); } }); draw();
    }
  };
  D.floating_dock = {
    html: () => `<div class="k-dock" id="k" role="group" aria-label="Sections">${['Diary', 'Donors', 'Stock', 'Vans', 'More'].map((x, i) => `<button aria-pressed="${i === 1}">${x}</button>`).join('')}</div>${OUT('Donors is open')}`,
    bind(d, { out }) { pickOne($$('#k button', d), 'aria-pressed', (i, b) => out(`${b.textContent} is open`)); }
  };
  D.spotlight_navbar = {
    html: () => wrap(680, `<div class="k-bar"><nav><b>Hill Street</b><div id="n" style="--n:4;--i:1"><i aria-hidden="true"></i>${['Home', 'Visits', 'Team', 'Help'].map((x, i) => `<button${i === 1 ? ' aria-current="page"' : ''}>${x}</button>`).join('')}</div></nav><section id="p"></section></div>`),
    bind(d) { const l = $$('#n button', d), say = ['Good morning. Nothing needs you yet.', 'Six visits today, two chairs free.', 'Four people on shift until three.', 'Ring the desk on extension 12.']; const show = (i) => { $('#n', d).style.setProperty('--i', i); l.forEach((x, k) => k === i ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')); $('#p', d).innerHTML = `<h3>${l[i].textContent}</h3><p>${say[i]}</p>`; }; l.forEach((b, i) => b.addEventListener('click', () => show(i))); show(1); }
  };
  D.animated_accordion = {
    html: () => wrap(560, `<div class="k-acc">${[['Can I eat beforehand?', 'Yes, and you should. Have a proper meal and two glasses of water in the three hours before you come in.'], ['How long does it take?', 'About an hour from door to door. The part in the chair is usually under ten minutes.'], ['What should I bring?', 'Any photo card with your name on it. If you have a donor card, bring that too.']].map(([q, a], i) => `<section${i ? '' : ' data-open'}><button aria-expanded="${!i}" aria-controls="ac${i}"><span>${q}</span><i></i></button><div id="ac${i}"><p>${a}</p></div></section>`).join('')}</div>`),
    bind(d) { const s = $$('.k-acc section', d); const open = (i) => s.forEach((x, k) => { x.toggleAttribute('data-open', k === i); $('button', x).setAttribute('aria-expanded', k === i); $('div', x).inert = k !== i; }); s.forEach((x, i) => $('button', x).addEventListener('click', () => open(i))); open(0); }
  };
  D.file_tree = {
    html: () => wrap(380, `<div class="k-tree" id="t">${[['site', 0, 1], ['pages', 1, 1], ['home.blood', 2], ['visits.blood', 2], ['parts', 1, 1], ['chair_card.blood', 2], ['readme.md', 0]].map(([n, at, dir], i) => `<button style="--at:${at}"${dir ? ' data-dir' : ''} aria-pressed="${i === 3}"><i></i>${n}</button>`).join('')}</div>`) + OUT(),
    bind(d, { out }) { pickOne($$('#t button', d), 'aria-pressed', (i, b) => out(`Opened ${b.textContent}`)); }
  };
  D.highlight_grid = {
    html: () => `<div class="k-board" id="g" style="--i:1;--r:0" role="group" aria-label="Blood type"><i aria-hidden="true"></i>${['Whole', 'Plasma', 'Platelets', 'Red cells', 'Cord', 'Not sure'].map((x, i) => `<button aria-pressed="${i === 1}">${x}</button>`).join('')}</div>${OUT('Plasma chosen')}`,
    bind(d, { out }) { const g = $('#g', d); pickOne($$('button', g), 'aria-pressed', (i, b) => { g.style.setProperty('--i', i % 3); g.style.setProperty('--r', Math.floor(i / 3)); out(`${b.textContent} chosen`); }); }
  };
  D.hover_reveal_list = {
    html: () => wrap(700, `<div class="k-post"><div id="l">${['Harbour', 'Hill Street', 'Old Market', 'Station'].map((x, i) => `<button aria-pressed="${!i}">${x}</button>`).join('')}</div><div class="poster" id="p" aria-live="polite"><i></i><b></b><span></span></div></div>`),
    bind(d) { const l = $$('#l button', d), say = ['Open until six', 'Open until nine', 'Saturdays only', 'Closed this week'], p = $('#p', d); let cur = -1; const show = (i) => { if (i === cur) return; cur = i; l.forEach((x, k) => x.setAttribute('aria-pressed', k === i)); p.style.setProperty('--u', i / 3); $('b', p).textContent = l[i].textContent; $('span', p).textContent = say[i]; }; l.forEach((b, i) => ['pointerenter', 'focus', 'click'].forEach((e) => b.addEventListener(e, () => show(i)))); show(0); }
  };

  /* ---------- feedback ---------- */
  D.toast = {
    html: () => wrap(440, '<div class="k-slot" id="s"></div>') + '<button class="btn secondary" id="b">Move another booking</button>' + OUT(),
    bind(d, { out }) { const s = $('#s', d), show = () => { s.innerHTML = '<div class="k-toast" role="status"><i></i><div><b>Booking moved</b><span>Mina Okafor, now Thursday at ten</span></div><button>Undo</button></div>'; $('button', s).addEventListener('click', () => { s.innerHTML = ''; out('Back to Tuesday at two'); }); out(''); }; $('#b', d).addEventListener('click', show); show(); }
  };
  D.sheet = {
    html: () => wrap(640, `<div class="k-room" id="r"><div class="k-room-in"><h3>Thursday</h3><p>Six visits, two chairs free.</p><button class="btn primary" id="o">Add a visit</button></div><button class="k-scrim" id="x" aria-label="Close the sheet" tabindex="-1"></button><div class="k-sheet" role="dialog" aria-label="Add a visit" inert><header><h3>Add a visit</h3><button id="c" aria-label="Close">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'}</button></header><p>Pick a free chair and we will text them the time.</p><div class="k-row k-left"><button class="btn secondary">Chair two</button><button class="btn secondary">Chair five</button></div></div></div>`),
    bind(d) { const r = $('#r', d), p = $('.k-sheet', r), set = (on) => { r.toggleAttribute('data-open', on); p.inert = !on; $('.k-room-in', r).inert = on; (on ? $('#c', d) : $('#o', d)).focus({ preventScroll: true }); }; $('#o', d).addEventListener('click', () => set(true)); $('#c', d).addEventListener('click', () => set(false)); $('#x', d).addEventListener('click', () => set(false)); r.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); }); r.setAttribute('data-open', ''); p.inert = false; $('.k-room-in', r).inert = true; }
  };
  D.kinetic_loader = { html: () => `<div class="k-hop" role="status"><div aria-hidden="true">${drops(3)}</div><b>Packing your order</b></div>` };
  D.toast_stack = {
    html: () => wrap(420, '<div class="k-pile" id="p"></div>') + '<button class="btn secondary" id="n">Clear the front one</button>' + OUT(),
    bind(d, { out }) {
      const all = ['Fridge two is warm', 'Van four has arrived', 'New booking for Friday']; let q = all.slice(); const p = $('#p', d), b = $('#n', d);
      const draw = () => { p.innerHTML = q.length ? q.slice(0, 3).map((t, i) => `<div style="--k:${i}"${i ? ' aria-hidden="true"' : ' role="status"'}>${i ? '' : `<i>${q.length}</i><span><b>${t}</b>${q.length > 1 ? `${q.length - 1} more waiting` : 'Nothing else waiting'}</span>`}</div>`).join('') : '<p>All clear</p>'; b.textContent = q.length ? 'Clear the front one' : 'Bring them back'; };
      b.addEventListener('click', () => { if (q.length) { out(`Cleared: ${q.shift()}`); } else { q = all.slice(); out(''); } draw(); }); draw();
    }
  };
  D.pulse_rings = { html: () => `<div class="k-pond" role="img" aria-label="Listening">${drops(3)}<b></b></div>` };

  /* ---------- data ---------- */
  D.plain_grid = {
    html: () => wrap(640, '<div class="k-table"><table><thead><tr><th>Centre</th><th>Opens</th><th>Free chairs</th></tr></thead><tbody id="b"></tbody></table></div>') + OUT('Harbour selected'),
    bind(d, { out }) {
      const rows = [['Harbour', '08:00', '4'], ['Hill Street', '08:30', '2'], ['Old Market', 'Saturday', '9'], ['Station', '07:15', '1'], ['Northside', '10:00', '6']];
      $('#b', d).innerHTML = rows.map((r, i) => `<tr tabindex="0" aria-selected="${!i}">${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join(''); const l = $$('#b tr', d);
      const pick = (i) => { l.forEach((x, k) => x.setAttribute('aria-selected', k === i)); out(`${rows[i][0]} selected`); };
      l.forEach((r, i) => { r.addEventListener('click', () => pick(i)); r.addEventListener('keydown', (e) => { const k = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } else if (k && l[i + k]) { e.preventDefault(); l[i + k].focus(); } }); });
    }
  };
  D.data_table = {
    html: () => wrap(640, '<div class="k-ledger"><table><thead><tr><th>Type</th><th>Bags in stock</th><th>Lasts until</th></tr></thead><tbody id="b"></tbody></table></div>') + OUT('O negative selected'),
    bind(d, { out }) {
      const rows = [['O negative', '18', 'Thursday'], ['O positive', '74', '14 March'], ['A positive', '61', '11 March'], ['B negative', '9', 'Friday'], ['AB positive', '33', '20 March']];
      $('#b', d).innerHTML = rows.map((r, i) => `<tr tabindex="0" aria-selected="${!i}">${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('');
      const l = $$('#b tr', d), pick = (i) => { l.forEach((x, k) => x.setAttribute('aria-selected', k === i)); out(`${rows[i][0]} selected`); };
      l.forEach((r, i) => { r.addEventListener('click', () => pick(i)); r.addEventListener('keydown', (e) => { const k = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } else if (k && l[i + k]) { e.preventDefault(); l[i + k].focus(); } }); });
    }
  };
  D.data_grid = {
    html: () => window.DATA_GRID_DEMOS ? window.DATA_GRID_DEMOS.html() : '<p class="k-out">The data grid examples did not load.</p>',
    bind(d, { off }) { if (window.DATA_GRID_DEMOS) { const stop = window.DATA_GRID_DEMOS.bind(d); if (stop) off(stop); } }
  };
  D.stat_card = { html: () => wrap(720, `<div class="k-stats">${[['184', 'Visits this week', '12% more than last', 1], ['9 min', 'Average time in the chair', '40 seconds quicker', 1], ['2 days', 'O negative in stock', '3 days less than usual', 0]].map(([v, l, c, ok]) => `<div><b>${v}</b><span>${l}</span><em class="badge ${ok ? 'ok' : 'danger'}">${c}</em></div>`).join('')}</div>`) };
  D.sparkline = {
    html: () => wrap(480, '<div class="k-spark"><div><b id="v"></b><span>visits today</span></div><svg viewBox="0 0 440 130" id="s" role="img"></svg></div>') + '<button class="btn secondary" id="n">Next day</button>',
    bind(d) {
      let seed = 3; const draw = () => { const v = Array.from({ length: 16 }, (_, i) => 24 + 14 * Math.sin(i * .7 + seed) + 9 * Math.sin(i * 1.9 + seed * 2) + i * .9), lo = Math.min(...v), hi = Math.max(...v), P = v.map((x, i) => [i * 28, 20 + (1 - (x - lo) / (hi - lo)) * 88]), path = P.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L'), e = P[15]; $('#s', d).innerHTML = `<path class="f" d="M${path}L420 130L0 130Z"/><path class="l" d="M${path}"/><circle cx="${e[0]}" cy="${e[1]}" r="12"/><circle class="c" cx="${e[0]}" cy="${e[1]}" r="5"/>`; $('#v', d).textContent = Math.round(v[15]); $('#s', d).setAttribute('aria-label', `Visits over 16 hours, ending at ${Math.round(v[15])}`); };
      $('#n', d).addEventListener('click', () => { seed++; draw(); }); draw();
    }
  };

  /* ---------- inputs ---------- */
  D.switch_toggle = {
    html: () => wrap(400, `<div class="k-sets">${[['Text me the day before', 1], ['Share my visits with my doctor', 0], ['Call me when stock is low', 1]].map(([l, on]) => `<button role="switch" aria-checked="${!!on}"><span>${l}</span><i></i></button>`).join('')}</div>`),
    bind(d) { $$('[role=switch]', d).forEach((b) => b.addEventListener('click', () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'))); }
  };
  D.ai_composer = {
    html: () => wrap(600, `<form class="k-ask" id="f"><textarea id="q" rows="2" aria-label="Your question" placeholder="Ask about today’s visits"></textarea><footer><i></i><span>Fast answers</span><button disabled>Send</button></footer></form>`) + OUT('Type something and the send corner fills in'),
    bind(d, { out }) { const q = $('#q', d), b = $('#f button', d), sync = () => { b.disabled = !q.value.trim(); }; q.addEventListener('input', sync); q.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!b.disabled) $('#f', d).requestSubmit(); } }); $('#f', d).addEventListener('submit', (e) => { e.preventDefault(); const t = q.value.trim(); if (!t) return; out(`Sent: ${t}`); q.value = ''; sync(); }); }
  };
  D.slide_to_confirm = {
    html: () => `<div class="k-slide" id="s"><i class="sock"></i><i class="fill"></i><span>Slide to send the van</span><button role="slider" aria-label="Slide to send the van" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><b></b><b></b></button></div>${OUT()}`,
    bind(d, { out, off }) {
      const s = $('#s', d), k = $('button', s); let t = 0, from = null, wait = 0;
      const set = (v) => { t = unit(v); s.style.setProperty('--t', t); s.toggleAttribute('data-go', t > 0); s.toggleAttribute('data-end', t > .89); k.setAttribute('aria-valuenow', Math.round(t * 100)); };
      const done = () => { if (t > .89) { set(1); out('The van is on its way'); clearTimeout(wait); wait = setTimeout(() => set(0), 1600); } else set(0); };
      k.addEventListener('pointerdown', (e) => { clearTimeout(wait); from = e.clientX - t * (s.clientWidth - 64); k.setPointerCapture(e.pointerId); s.toggleAttribute('data-drag', true); out(''); });
      k.addEventListener('pointermove', (e) => { if (from !== null) set((e.clientX - from) / (s.clientWidth - 64)); });
      const up = () => { if (from === null) return; from = null; s.removeAttribute('data-drag'); done(); }; k.addEventListener('pointerup', up); k.addEventListener('pointercancel', up);
      k.addEventListener('keydown', (e) => { const g = { ArrowRight: .1, ArrowUp: .1, ArrowLeft: -.1, ArrowDown: -.1, End: 1, Home: -1 }[e.key]; if (g) { e.preventDefault(); set(t + g); if (t > .89) done(); } }); off(() => clearTimeout(wait));
    }
  };
  const seg = (id, l, on) => `<div class="k-seg" id="${id}" role="group">${l.map((x) => `<button aria-pressed="${x === on}">${x}</button>`).join('')}</div>`;
  D.text_editor = {
    html: () => wrap(640, `<div class="k-desk" id="k"><header><i></i><b>Handover notes</b>${seg('m', ['Prose', 'Code', 'Read only'], 'Prose')}</header><textarea id="t" rows="7" aria-label="Handover notes">Chair two squeaks. It still works.\n\nMina is coming at ten and likes the window seat.\nThe spare blankets moved to the blue cupboard.</textarea><footer><span id="l"></span><span id="c"></span></footer></div>`),
    bind(d) { const t = $('#t', d), say = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, sync = () => { $('#l', d).textContent = say(t.value.split('\n').length, 'line'); $('#c', d).textContent = say([...t.value].length, 'character'); }; t.addEventListener('input', sync); pickOne($$('#m button', d), 'aria-pressed', (i) => { t.readOnly = i === 2; $('#k', d).dataset.mode = i; }); sync(); }
  };
  function md(text) {
    const f = '```'; let code = false;
    return text.split('\n').slice(0, 64).map((r) => {
      if (r.startsWith(f)) { code = !code; return ''; } if (code) return `<code>${esc(r) || ' '}</code>`; if (!r.trim()) return '';
      const h = /^(#{1,3}) (.*)/.exec(r); if (h) return `<h${h[1].length + 2}>${esc(h[2])}</h${h[1].length + 2}>`;
      if (r.startsWith('> ')) return `<blockquote>${esc(r.slice(2))}</blockquote>`; if (/^[-*] /.test(r)) return `<div class="li"><i></i>${esc(r.slice(2))}</div>`; if (r.startsWith('---')) return '<hr>'; return `<p>${esc(r)}</p>`;
    }).join('') || '<p class="muted">Start writing and it shows up here.</p>';
  }
  D.markdown_editor = {
    html: () => wrap(840, `<div class="k-desk k-md" id="k" data-view="Split"><header><b>Welcome letter</b>${seg('m', ['Write', 'Split', 'Preview'], 'Split')}</header><main><textarea id="t" aria-label="Markdown"></textarea><article id="p"></article></main><footer><div id="w">${[['Heading', 'H', '## ', ''], ['Bold', 'B', '**', '**'], ['Italic', 'I', '*', '*'], ['Code', '&lt;&gt;', '`', '`'], ['Quote', '“', '> ', ''], ['List', 'List', '- ', ''], ['Link', 'Link', '[', '](https://)']].map(([l, t, a, b]) => `<button aria-label="${l}" data-l="${a}" data-r="${b}">${t}</button>`).join('')}</div><span id="l"></span></footer></div>`),
    bind(d) {
      const t = $('#t', d); t.value = '# Thank you, Mina\n\nYour first visit went well.\n\n> It reached three people.\n\n## Before next time\n- Drink plenty of water\n- Bring your donor card\n---\nSee you in the spring.';
      const draw = () => { $('#p', d).innerHTML = md(t.value); const n = t.value.split('\n').length; $('#l', d).textContent = `${n} line${n === 1 ? '' : 's'}`; }; t.addEventListener('input', draw);
      pickOne($$('#m button', d), 'aria-pressed', (i, b) => { $('#k', d).dataset.view = b.textContent; });
      $$('#w button', d).forEach((b) => b.addEventListener('click', () => { const s = t.selectionStart, e = t.selectionEnd, mid = t.value.slice(s, e) || 'text'; t.setRangeText(b.dataset.l + mid + b.dataset.r, s, e, 'end'); t.focus(); t.setSelectionRange(s + b.dataset.l.length, s + b.dataset.l.length + mid.length); draw(); })); draw();
    }
  };

  function demoHTML(slug) { return `<div class="stage-inner k" id="d">${D[slug] ? D[slug].html() : '<p class="k-out">No preview for this component yet.</p>'}</div>`; }
  function bindDemo(slug) {
    const d = $('#d'); if (!d || !D[slug] || !D[slug].bind) return;
    const offs = [], o = $('[data-out]', d);
    D[slug].bind(d, { out: (t) => { if (o) o.textContent = t; }, off: (f) => offs.push(f), every: (ms, f) => { if (!calm()) { const id = setInterval(f, ms); offs.push(() => clearInterval(id)); } } });
    d._cleanup = () => offs.forEach((f) => f());
  }
  window.RED_CORE = { html: demoHTML, bind: bindDemo, highlight };
})();
