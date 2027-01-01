/* Writes site/red/lazy.js: which preview files each component page needs.

     node scripts/build-lazy.js

   Each preview script is run against a stub page to see which previews it registers. A script that
   uses window.X also gets the script that defines window.X. Run this after adding a preview file. */
const fs = require('fs'), path = require('path');
const site = path.join(__dirname, '..', 'site');
const SHARED = ['V4K', 'RedArt', 'RED_ART', 'V09'];

Object.assign(global, {
  window: global, addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }),
  MutationObserver: class { observe() {} },
  document: { addEventListener() {}, documentElement: {}, readyState: 'complete', querySelector: () => null, querySelectorAll: () => [], createElement: () => ({ getContext: () => null, style: {} }) },
});

const read = (f) => fs.readFileSync(path.join(site, f), 'utf8');
const list = (ext) => fs.readdirSync(site).filter((d) => /^v0\d$/.test(d)).flatMap((d) => fs.readdirSync(path.join(site, d)).filter((f) => f.endsWith(ext)).sort().map((f) => `${d}/${f}`));
const src = Object.fromEntries(list('.js').map((f) => [f, read(f)])), css = list('.css');
const owner = Object.fromEntries(SHARED.map((n) => [n, Object.keys(src).find((f) => src[f].includes(`window.${n} = `))]));
const withShared = (f) => [...new Set([...SHARED.filter((n) => owner[n] !== f && new RegExp(`window\\.${n}\\b`).test(src[f])).flatMap((n) => withShared(owner[n])), f])];

const need = {}, ran = new Set();
window.V04_DEMOS = {};
function run(f) {
  if (ran.has(f)) return;
  ran.add(f);
  const before = { ...window.V04_DEMOS };
  (0, eval)(src[f]);
  const scripts = withShared(f), folders = new Set(scripts.map((s) => s.split('/')[0]));
  for (const slug in window.V04_DEMOS) if (window.V04_DEMOS[slug] !== before[slug]) need[slug] = [...scripts, ...css.filter((c) => folders.has(c.split('/')[0])), 'responsive.css'];
}
for (const f in src) withShared(f).forEach(run);
for (const slug of ['plain_grid', 'data_grid']) need[slug] = ['data-grid-demos.js', 'data-grid-demos.css', 'responsive.css'];

const version = read('index.html').match(/red\/app\.js\?v=(\d+)/)[1];
const files = [...new Set(Object.values(need).flat())].sort();
const table = { files: files.map((f) => `${f}?v=${version}`), need: Object.fromEntries(Object.entries(need).map(([s, v]) => [s, v.map((f) => files.indexOf(f))])) };
fs.writeFileSync(path.join(site, 'red/lazy.js'), '/* Which preview files each component page needs. Written by scripts/build-lazy.js. */\nwindow.RED_LAZY = ' + JSON.stringify(table) + ';\n');
console.log(`${Object.keys(need).length} components, ${files.length} files`);
