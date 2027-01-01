const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "data-grid-demos.js"), "utf8");
const styles = fs.readFileSync(path.join(__dirname, "data-grid-demos.css"), "utf8");
const context = vm.createContext({ window: {} });
vm.runInContext(source, context, { filename: "data-grid-demos.js" });
const demos = context.window.DATA_GRID_DEMOS;

test("renders the full example and a focused basic demo set", () => {
  const html = demos.html();
  const ids = ["full-example", ...demos.examples.map((example) => example.id)];
  const buttons = [...html.matchAll(/data-dgd-ai="([^"]+)"/g)].map((match) => match[1]);

  assert.equal(demos.examples.length, 9);
  assert.equal(buttons.length, 10);
  assert.deepEqual(buttons, ids);
  assert.equal(new Set(buttons).size, ids.length);
  assert.equal((html.match(/data-dgd-mode="preview"/g) || []).length, 10);
  assert.equal((html.match(/data-dgd-mode="code"/g) || []).length, 10);
  assert.doesNotMatch(html, /virtual|pinning|grouping|aggregate|context menu|column chooser|history|transaction|row number/i);
  assert.doesNotMatch(html, />undefined</);
});

test("preserves the standard Red UI Kit preview chrome", () => {
  const html = demos.html();

  assert.doesNotMatch(html, /<h1/);
  assert.doesNotMatch(html, /dgd-flagship-head"><div><h2/);
  assert.doesNotMatch(html, /dgd-flagship stage-inner/);
  assert.match(html, /<h2><span class="dgd-heading-number">01<\/span> Full example/);
  assert.equal((html.match(/dgd-heading-number/g) || []).length, 10);
  assert.equal((html.match(/data-dgd-fullscreen(?:\s|>)/g) || []).length, 10);
  assert.equal((html.match(/data-dgd-vp="desktop"/g) || []).length, 10);
  assert.equal((html.match(/data-dgd-vp="tablet"/g) || []).length, 10);
  assert.equal((html.match(/data-dgd-vp="mobile"/g) || []).length, 10);
  assert.match(html, /aria-label="Desktop width"><svg/);
  assert.match(html, /data-dgd-mode="preview"><svg/);
  assert.match(source, /openColumnMenu/);
  assert.match(source, /dgd-badge is-/);
  assert.match(source, /selectCol\.style\.width = "36px"/);
  assert.match(source, /colgroup/);
  assert.match(styles, /dgd-flagship > \.dgd-stage/);
  assert.match(styles, /\.dgd-table \{[\s\S]*table-layout: fixed/);
  assert.match(source, /name: 110, status: 130, count: 104, score: 96, team: 197/);
  assert.match(source, /column\.label \+ \([\s\S]*: " ↕"/);
  assert.match(styles, /\.dgd-column-head \{[\s\S]*flex-wrap: nowrap/);
  assert.match(styles, /\.dgd-column-head \.dgd-icon-button svg \{[\s\S]*width: 14px/);
  assert.match(styles, /@container dgd-preview \(min-width: 481px\) and \(max-width: 680px\)[\s\S]*min-width: 100% !important[\s\S]*data-dgd-column-col="status"/);
  assert.match(source, /dgd-column-resize-handle/);
  assert.match(source, /dgd-row-resize-handle/);
  assert.match(source, /openColumnChooser/);
  assert.match(source, /AutoSize|autoFitColumn/);
  assert.match(source, /is-pin-left/);
  assert.match(source, /menu\.classList\.add\("is-ready"\)/);
  assert.match(styles, /body\.is-component \.dgd-example-frame \.r-demo/);
  assert.match(styles, /\.dgd-table td \+ td[\s\S]*border-left: 1px solid/);
});

test("builds complete prompts for every basic example", () => {
  const ids = ["full-example", ...demos.examples.map((example) => example.id)];
  const prompts = ids.map((id) => demos.aiPrompt(id));

  assert.equal(new Set(prompts).size, ids.length);
  for (const id of ids) {
    const prompt = demos.aiPrompt(id);
    assert.match(prompt, /Red UI Kit DataGrid example:/);
    assert.match(prompt, /Purpose:/);
    assert.match(prompt, /complete usage and state\/event wiring/);
    assert.match(prompt, /Exact relevant signature/);
    assert.match(prompt, /Parameters, types and defaults/);
    assert.match(prompt, /Accessibility and edge cases/);
    assert.match(prompt, /data_grid_apply/);
  }
  assert.equal(demos.aiPrompt("not-a-grid-example"), "");
});

test("escapes Copy for AI identifiers", () => {
  const html = demos.copyAiButton('search" data-extra="bad', '<script>alert("x")</script>');
  assert.match(html, /search&quot; data-extra=&quot;bad/);
  assert.match(html, /&lt;script&gt;alert\(&quot;x&quot;\)&lt;\/script&gt;/);
  assert.doesNotMatch(html, /<script>/);
});

test("preserves standalone example actions and references", () => {
  for (const example of demos.examples) {
    const html = demos.exampleHtml(example.id);
    assert.match(html, new RegExp('data-dgd-ai="' + example.id + '"'));
    assert.equal((html.match(/data-dgd-ai=/g) || []).length, 1);
    assert.match(html, /How it works/);
    assert.match(html, /Related config, state, actions &amp; helpers/);
  }
});

test("normalizes two-column reference rows", () => {
  assert.deepEqual([...demos.referenceCells(["Sort", "Cycle sort."], "DataGridAction")], [
    "Sort", "Action", "Cycle sort."
  ]);
  assert.deepEqual([...demos.referenceCells(["data_grid_csv(...)", "Serialize values."], "Public helpers")], [
    "data_grid_csv(...)", "Helper", "Serialize values."
  ]);
});

test("documents the reduced native signature and defaults", () => {
  const native = fs.readFileSync(path.join(__dirname, "..", "src", "components", "data_grid.blood"), "utf8");
  const catalog = fs.readFileSync(path.join(__dirname, "catalog.js"), "utf8");

  [
    "pub width: f32 = 148.0",
    "pub min_width: f32 = 72.0",
    "pub sortable: bool = true",
    "pub filter_kind: DataGridFilterKind = .Text",
    "pub editable: bool = false",
    "pub format: DataGridFormat = .Auto",
    "pub page_size: u64 = 25u64",
    "pub selection: DataGridSelection = .Multiple",
    "pub row_height: f32 = 36.0"
  ].forEach((declaration) => assert.ok(native.includes(declaration), declaration));
  assert.match(catalog, /Controlled typed data grid with responsive wide\/narrow layout/);
  assert.doesNotMatch(native, /virtual|parent_id|DataGridMenuItem|scroll_y|expanded|aggregate/i);
  const dataGridCatalog = catalog.slice(
    catalog.indexOf("    data_grid: {"),
    catalog.indexOf("    stat_card: {")
  );
  assert.doesNotMatch(dataGridCatalog, /virtual|tree|aggregate/i);
});

test("filters, sorts, and searches without mutating source rows", () => {
  const behavior = demos.behavior;
  const sourceIds = Array.from(behavior.rows, (row) => row.id);
  const searched = behavior.quickFilterRows(behavior.rows, "READY STUDIO");
  const filtered = behavior.filterRows(behavior.rows, { status: "Ready", team: "Studio" });
  const sorted = behavior.sortRows(behavior.rows, { column: "count", direction: "desc" });

  assert.deepEqual(Array.from(searched, (row) => row.id), ["r3", "r6"]);
  assert.deepEqual(Array.from(filtered, (row) => row.id), ["r3", "r6"]);
  assert.deepEqual(Array.from(sorted, (row) => row.id), ["r6", "r3", "r1", "r5", "r2", "r4"]);
  assert.deepEqual(Array.from(behavior.rows, (row) => row.id), sourceIds);
});

test("composes typed filter operators, ranges, and joins", () => {
  const behavior = demos.behavior;
  const readyAndHigh = behavior.filterRows(behavior.rows, [
    { column: "status", operator: "equals", value: "Ready", value2: "" },
    { column: "score", operator: "gte", value: "90", value2: "" }
  ], "and");
  const readyOrLow = behavior.filterRows(behavior.rows, [
    { column: "status", operator: "equals", value: "Ready", value2: "" },
    { column: "count", operator: "lt", value: "10", value2: "" }
  ], "or");
  const between = behavior.filterRows(behavior.rows, [
    { column: "count", operator: "between", value: "10", value2: "20" }
  ], "and");
  const inSet = behavior.filterRows(behavior.rows, [
    { column: "status", operator: "in-set", value: "", value2: "", values: ["Review", "Blocked"] }
  ], "and");

  assert.deepEqual(Array.from(readyAndHigh, (row) => row.id), ["r1", "r6"]);
  assert.deepEqual(Array.from(readyOrLow, (row) => row.id), ["r1", "r2", "r3", "r4", "r6"]);
  assert.deepEqual(Array.from(between, (row) => row.id), ["r1", "r5"]);
  assert.deepEqual(Array.from(inSet, (row) => row.id), ["r2", "r4", "r5"]);
  assert.equal(behavior.filterInputKind("number", "between"), "range");
  assert.equal(behavior.filterInputKind("set", "in-set"), "checklist");
  assert.equal(behavior.filterAppliedMessage({ logic: "and", conditions: [{ column: "status" }] }), "1 filter applied.");
  assert.equal(behavior.filterAppliedMessage({ logic: "or", conditions: [{}, {}] }), "2 filters applied with OR.");
  assert.deepEqual(behavior.normalizeFilterDraft({ logic: "or", conditions: [
    { column: "count", operator: "gt", value: 12 },
    { column: "score", operator: "lt", value: 90 },
    { column: "name", operator: "equals", value: "ignored" }
  ] }).conditions.length, 3);
  assert.match(demos.exampleHtml("filters"), /Typed compound filters|data-dgd-stage="filters"/);
});

test("neutralizes formulas and quotes CSV values", () => {
  assert.equal(demos.behavior.csvValue('=HYPERLINK("x")'), "\"'=HYPERLINK(\"\"x\"\")\"");
  assert.equal(demos.behavior.csvValue("plain"), '"plain"');
});

test("validates basic typed edits", () => {
  assert.equal(demos.behavior.parseEdit(2, "42"), 42);
  assert.equal(demos.behavior.parseEdit(2, "4.2"), 4.2);
  assert.equal(demos.behavior.parseEdit(true, "false"), false);
  assert.equal(demos.behavior.parseEdit(true, "yes"), null);
});

test("renders pinned columns at their physical edges without changing source order", () => {
  const state = {
    order: ["name", "status", "count", "score", "team"],
    hidden: new Set(["score"]),
    pins: { team: "left", count: "right" }
  };

  assert.deepEqual([...demos.behavior.visibleColumnIds(state)], [
    "team", "name", "status", "count"
  ]);
  assert.deepEqual([...state.order], ["name", "status", "count", "score", "team"]);
  assert.doesNotMatch(
    styles.slice(styles.indexOf("@container dgd-preview (max-width: 560px)")),
    /\.is-pin-(?:left|right)\s*\{[\s\S]*position: static !important/
  );
});

test("keeps responsive and reduced-motion showcase behavior", () => {
  assert.match(styles, /container-name: dgd-preview/);
  assert.match(styles, /@container dgd-preview \(max-width: 560px\)/);
  assert.match(styles, /prefers-reduced-motion/);
  assert.match(styles, /text-align: left/);
});
