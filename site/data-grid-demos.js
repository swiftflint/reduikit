(function () {
  "use strict";

  var rows = [
    { id: "r1", name: "Aster", status: "Ready", count: 18, score: 92, active: true, team: "Field", updated: "2026-12-29" },
    { id: "r2", name: "Cedar", status: "Review", count: 7, score: 74, active: false, team: "Field", updated: "2026-12-18" },
    { id: "r3", name: "Morrow", status: "Ready", count: 24, score: 88, active: true, team: "Studio", updated: "2026-12-27" },
    { id: "r4", name: "Vela", status: "Blocked", count: 3, score: 61, active: true, team: "Studio", updated: "2026-11-30" },
    { id: "r5", name: "Oriel", status: "Review", count: 12, score: 83, active: false, team: "Field", updated: "2026-12-21" },
    { id: "r6", name: "Sable", status: "Ready", count: 31, score: 95, active: true, team: "Studio", updated: "2026-12-30" }
  ];

  var columns = [
    { id: "name", label: "Name", width: 148, editable: true },
    { id: "status", label: "Status", width: 112, editable: true },
    { id: "count", label: "Count", width: 88, editable: true },
    { id: "score", label: "Score", width: 88 },
    { id: "team", label: "Team", width: 106, responsive: true }
  ];

  var examples = [
    {
      id: "search",
      title: "Search",
      summary: "Search every visible value with one caller-owned query.",
      source: 'state.grid = data_grid_apply(state.grid,\n    .Query { text: query.clone() }, rows, columns)'
    },
    {
      id: "filters",
      title: "Column filters",
      summary: "Compose removable typed conditions with text, range, date, boolean, and multi-value set operators.",
      source: 'state.grid = data_grid_apply(state.grid,\n    .SetRangeFilter { column: 2u64, op: .InRange, from: "10", to: "25" }, rows, columns)'
    },
    {
      id: "sort",
      title: "Stable sorting",
      summary: "Cycle ascending, descending, and source order by header.",
      source: 'state.grid = data_grid_apply(state.grid,\n    .Sort { column: 2u64 }, rows, columns)'
    },
    {
      id: "paging",
      title: "Pagination",
      summary: "Keep page and page size in caller-owned state.",
      source: 'state.grid = data_grid_apply(state.grid,\n    .PageSize { size: 2u64 }, rows, columns)\nstate.grid = data_grid_apply(state.grid,\n    .Page { page: 1u64 }, rows, columns)'
    },
    {
      id: "selection",
      title: "Selection",
      summary: "Select rows by stable identity or toggle the current page.",
      source: 'state.grid.selection = .Multiple\nstate.grid = data_grid_apply(state.grid,\n    .Select { row_id: id.clone(), additive: true }, rows, columns)'
    },
    {
      id: "editing",
      title: "Cell editing",
      summary: "Edit a basic cell and validate the typed result before commit.",
      source: 'state.grid = data_grid_apply(state.grid,\n    .Edit { row_id: id.clone(), column: 0u64 }, rows, columns)\nlet value = data_grid_edit_value(column, previous, state.grid.edit_text)'
    },
    {
      id: "layout",
      title: "Column layout",
      summary: "Choose, reorder, pin, auto-size, resize, hide, and restore columns by stable source identity.",
      source: 'state.grid = data_grid_apply(state.grid,\n    .Pin { column: 0u64, pin: .Left }, rows, columns)\nstate.grid = data_grid_apply(state.grid,\n    .AutoSize { column: 1u64 }, rows, columns)\nstate.grid = data_grid_apply(state.grid,\n    .Move { column: 0u64, before: 2u64 }, rows, columns)'
    },
    {
      id: "export",
      title: "CSV export",
      summary: "Create safe quoted CSV for the current visible page.",
      source: 'let csv = data_grid_csv(rows, columns, state.grid)\n// The host writes or shares the returned text.'
    },
    {
      id: "responsive",
      title: "Responsive table",
      summary: "Keep the showcase left-aligned with compact density and horizontal scrolling.",
      source: 'state.grid.row_height = if compact { 32.0 } else { 36.0 }\n// The scroll container exposes every retained column on narrow screens.'
    }
  ];

  var docs = {
    search: [
      "DataGridAction.Query replaces one global query and resets pagination.",
      "Search reads the text representation of every typed value; the host owns case and locale policy."
    ],
    filters: [
      "SetFilter, SetRangeFilter, SetFilterValues, and ClearColumnFilter update typed caller-owned conditions.",
      "AddFilter and RemoveFilter compose any number of conditions; SetFilterJoin selects AND or OR, while ClearFilters also clears search."
    ],
    sort: [
      "DataGridAction.Sort cycles a single source column through None, Asc and Desc.",
      "Sorting never mutates source rows and keeps equal values in stable source order."
    ],
    paging: [
      "Page and PageSize remain caller-owned and zero size normalizes to 25.",
      "Changing filters, search, sort, or page size returns the user to the first page."
    ],
    selection: [
      "Selection stores stable row IDs and supports None, Single, and Multiple modes.",
      "SelectPage skips rows whose selectable flag is false."
    ],
    editing: [
      "Edit begins an edit, EditText updates its draft, and the host validates with data_grid_edit_value.",
      "The host applies a valid value to its source rows before dispatching CommitEdit."
    ],
    layout: [
      "Resize and ResizeRow update caller-owned widths by source column and stable row ID; Move updates source order.",
      "Pin, AutoSize, ToggleColumn, and ShowAllColumns flow through the same stable-ID state.",
      "The column chooser applies visibility, order, and left/right pinning as one draft."
    ],
    export: [
      "data_grid_csv quotes fields and neutralizes spreadsheet formula prefixes.",
      "CSV delivery through a download or clipboard remains a host responsibility."
    ],
    responsive: [
      "The native grid scrolls horizontally when columns cannot fit the available width.",
      "row_height is caller-owned so compact hosts can retain readable hit targets."
    ]
  };

  var reference = {
    search: [["query", "str = \"\"", "Global text query."], ["Query { text }", "DataGridAction", "Replace search and reset the page."]],
    filters: [["filter_specs", "Vec<DataGridFilterSpec> = []", "Typed condition, range, and set state per source column."], ["filter_join", "DataGridFilterJoin = All", "Combine active conditions with AND or OR."], ["SetFilter / SetRangeFilter / SetFilterValues", "DataGridAction", "Apply typed, range, or set filters."], ["AddFilter / RemoveFilter / ClearFilters", "DataGridAction", "Compose conditions and clear active filters."]],
    sort: [["sort_column / sort", "u64 / DataGridSort", "Source column and None, Asc, or Desc."], ["Sort { column }", "DataGridAction", "Cycle the selected column."]],
    paging: [["page / page_size", "u64 / u64 = 0 / 25", "Zero-based page and rows per page."], ["Page / PageSize", "DataGridAction", "Move or resize the page."]],
    selection: [["selected", "Vec<str> = []", "Stable selected row IDs."], ["Select / SelectPage", "DataGridAction", "Toggle a row or the visible page."]],
    editing: [["edit_row / edit_text", "str / str", "Caller-owned edit target and draft."], ["data_grid_edit_value", "Option<DataGridValue>", "Typed and option validation."]],
    layout: [["order / widths / pins / hidden", "Vec<u64> / Vec<f32> / Vec<DataGridPin> / Vec<bool>", "Caller-owned source order, width, pin, and visibility."], ["row_height / resized_rows / row_heights", "f32 / Vec<str> / Vec<f32>", "Default density and stable per-row height vectors."], ["Resize / ResizeRow / Move / Pin / AutoSize / ToggleColumn", "DataGridAction", "Update column layout and stable row density."]],
    export: [["data_grid_csv", "(rows, columns, state) -> str", "Serialize the current visible page."], ["Export", "DataGridAction", "Host export signal."]],
    responsive: [["row_height", "f32 = 36.0", "Host-controlled density."], ["scroll body", "native behavior", "Horizontal overflow preserves access to all columns."]]
  };

  var fullSignature = "pub fn data_grid<Msg>(mut v: ui.View<Msg>, key: str, columns: [DataGridColumn], rows: Vec<DataGridRow>, state: DataGridState, p: reduikit.Palette, on_action: |DataGridAction| -> Msg)";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function csvValue(value) {
    var text = String(value == null ? "" : value);
    if (/^[=+\-@]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  }

  function quickFilterRows(data, query) {
    var tokens = String(query || "").trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return data.slice();
    return data.filter(function (row) {
      var text = Object.keys(row).map(function (key) { return String(row[key]); }).join(" ").toLowerCase();
      return tokens.every(function (token) { return text.indexOf(token) >= 0; });
    });
  }

  function matchesFilter(row, condition) {
    var value = row[condition.column];
    var expected = condition.value;
    if (condition.operator === "is-empty") return value === null || value === undefined || String(value) === "";
    if (condition.operator === "in-set" || condition.operator === "not-in-set") {
      var selected = condition.values || [];
      var included = selected.map(String).indexOf(String(value)) >= 0;
      return condition.operator === "in-set" ? included : !included;
    }
    if (condition.operator === "is-true" || condition.operator === "is-false") {
      return Boolean(value) === (condition.operator === "is-true");
    }
    if (condition.operator === "gt" || condition.operator === "gte" || condition.operator === "lt" || condition.operator === "lte") {
      var numeric = Number(value);
      var target = Number(expected);
      if (!Number.isFinite(numeric) || !Number.isFinite(target)) return false;
      if (condition.operator === "gt") return numeric > target;
      if (condition.operator === "gte") return numeric >= target;
      if (condition.operator === "lt") return numeric < target;
      return numeric <= target;
    }
    if (condition.operator === "before" || condition.operator === "after") {
      var actualDate = Date.parse(String(value));
      var expectedDate = Date.parse(String(expected));
      if (!Number.isFinite(actualDate) || !Number.isFinite(expectedDate)) return false;
      return condition.operator === "before" ? actualDate < expectedDate : actualDate > expectedDate;
    }
    if (condition.operator === "between" || condition.operator === "not-between") {
      var actualRange = Number(value);
      var low = Number(expected);
      var high = Number(condition.value2);
      if (!Number.isFinite(actualRange) || !Number.isFinite(low) || !Number.isFinite(high)) return false;
      var inside = actualRange >= low && actualRange <= high;
      return condition.operator === "between" ? inside : !inside;
    }
    var actual = String(value == null ? "" : value).toLowerCase();
    var wanted = String(expected == null ? "" : expected).toLowerCase();
    if (condition.operator === "equals") return actual === wanted;
    if (condition.operator === "not-equals") return actual !== wanted;
    if (condition.operator === "starts") return actual.indexOf(wanted) === 0;
    if (condition.operator === "ends") return actual.slice(-wanted.length) === wanted;
    return actual.indexOf(wanted) >= 0;
  }

  function filterInputKind(type, operator) {
    if (operator === "is-empty" || operator === "is-true" || operator === "is-false") return "none";
    if (operator === "between" || operator === "not-between") return "range";
    if (type === "set") return "checklist";
    if (type === "boolean") return "select";
    if (type === "date") return "date";
    if (type === "number") return "number";
    return "text";
  }

  function filterOperators(type) {
    if (type === "number") return [["equals", "Equals"], ["not-equals", "Not equals"], ["gt", "Greater than"], ["gte", "At least"], ["lt", "Less than"], ["lte", "At most"], ["between", "Between"], ["not-between", "Not between"], ["is-empty", "Is empty"]];
    if (type === "date") return [["equals", "Equals"], ["before", "Before"], ["after", "After"], ["is-empty", "Is empty"]];
    if (type === "boolean") return [["is-true", "Is true"], ["is-false", "Is false"], ["is-empty", "Is empty"]];
    if (type === "set") return [["in-set", "Is any of"], ["not-in-set", "Is none of"], ["contains", "Contains value"], ["is-empty", "Is empty"]];
    return [["contains", "Contains"], ["not-equals", "Does not equal"], ["equals", "Equals"], ["starts", "Starts with"], ["ends", "Ends with"], ["is-empty", "Is empty"]];
  }

  function normalizeFilterDraft(draft) {
    return {
      logic: draft && draft.logic === "or" ? "or" : "and",
      conditions: ((draft && draft.conditions) || []).map(function (condition) {
        return {
          column: condition.column,
          operator: condition.operator,
          value: condition.value == null ? "" : condition.value,
          value2: condition.value2 == null ? "" : condition.value2,
          values: (condition.values || []).slice()
        };
      })
    };
  }

  function filterRows(data, filters, logic) {
    if (Array.isArray(filters)) {
      if (!filters.length) return data.slice();
      return data.filter(function (row) {
        var checks = filters.map(function (condition) { return matchesFilter(row, condition); });
        return logic === "or" ? checks.some(Boolean) : checks.every(Boolean);
      });
    }
    return data.filter(function (row) {
      return Object.keys(filters).every(function (column) {
        var wanted = String(filters[column] || "").toLowerCase();
        return !wanted || String(row[column] == null ? "" : row[column]).toLowerCase().indexOf(wanted) >= 0;
      });
    });
  }

  function sortRows(data, sort) {
    if (!sort) return data.slice();
    return data.map(function (row, index) { return { row: row, index: index }; }).sort(function (a, b) {
      var left = a.row[sort.column];
      var right = b.row[sort.column];
      var compared = typeof left === "number" && typeof right === "number"
        ? left - right
        : String(left).localeCompare(String(right));
      if (!compared) return a.index - b.index;
      return sort.direction === "asc" ? compared : -compared;
    }).map(function (entry) { return entry.row; });
  }

  function parseEdit(previous, text) {
    if (typeof previous === "number") {
      var number = Number(text);
      return Number.isFinite(number) ? number : null;
    }
    if (typeof previous === "boolean") {
      if (text === "true") return true;
      if (text === "false") return false;
      return null;
    }
    return text;
  }

  function referenceCells(row, section) {
    if (row.length >= 3) return row.slice(0, 3);
    return [row[0], section === "Public helpers" ? "Helper" : "Action", row[1] || ""];
  }

  function tableRows(section, rowsToRender) {
    return '<table class="api"><thead><tr><th>' +
      (section === "DataGridAction" ? "Action" : "Config, state or helper") +
      '</th><th>Type / shape</th><th>Behavior</th></tr></thead><tbody>' +
      rowsToRender.map(function (row) {
        var cells = referenceCells(row, section);
        return "<tr><td>" + escapeHtml(cells[0]) + "</td><td>" + escapeHtml(cells[1]) +
          "</td><td>" + escapeHtml(cells[2]) + "</td></tr>";
      }).join("") + "</tbody></table>";
  }

  function copyAiButton(id, title) {
    return '<button type="button" class="pv-ai-btn dgd-ai-copy" data-dgd-ai="' + escapeHtml(id) +
      '" aria-label="Copy ' + escapeHtml(title) + ' example for AI">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
      '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
      '<span data-dgd-ai-label>Copy for AI</span></button>' +
      '<span class="sr-only" data-dgd-ai-status role="status" aria-live="polite"></span>';
  }

  function toolbarHtml(id, title) {
    return '<div class="pv-toolbar dgd-example-toolbar" data-dgd-toolbar="' + escapeHtml(id) + '">' +
      '<div class="pv-seg" role="group" aria-label="' + escapeHtml(title) + ' view">' +
      '<button type="button" class="on" data-dgd-mode="preview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>Preview</button>' +
      '<button type="button" data-dgd-mode="code"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>Code</button></div>' +
      '<div class="pv-tools-right"><div class="pv-icon-group" data-dgd-preview-controls role="group" aria-label="' + escapeHtml(title) + ' viewport size">' +
      '<button type="button" class="pv-icon-btn on" data-dgd-vp="desktop" title="Desktop (full width)" aria-label="Desktop width"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg></button>' +
      '<button type="button" class="pv-icon-btn" data-dgd-vp="tablet" title="Tablet (768px)" aria-label="Tablet width"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="5" y="2.5" width="14" height="19" rx="2"/><circle cx="12" cy="18" r=".8" fill="currentColor"/></svg></button>' +
      '<button type="button" class="pv-icon-btn" data-dgd-vp="mobile" title="Mobile (390px)" aria-label="Mobile width"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="7" y="2.5" width="10" height="19" rx="2"/><circle cx="12" cy="18.2" r=".8" fill="currentColor"/></svg></button>' +
      '</div><div class="pv-icon-group" data-dgd-preview-controls>' +
      '<button type="button" class="pv-icon-btn" data-dgd-fullscreen title="Fullscreen preview (Esc to exit)" aria-label="Toggle fullscreen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg></button>' +
      "</div>" + copyAiButton(id, title) + "</div></div>";
  }

  function exampleShellHtml(id, title, source, number) {
    return '<section class="dgd-section" id="dgd-' + escapeHtml(id) + '">' +
      '<h2><span class="dgd-heading-number">' +
      escapeHtml(number || "02") + "</span> " + escapeHtml(title) + "</h2><p class=\"lead\">" +
      escapeHtml(exampleSpec(id).summary) + "</p>" +
      toolbarHtml(id, title) +
      '<div class="dgd-example-view"><div class="dgd-example-frame" data-dgd-frame="' +
      escapeHtml(id) + '" data-vp="desktop">' +
      '<button type="button" class="pv-fs-close" data-dgd-fullscreen-close aria-label="Exit fullscreen">Exit full screen</button>' +
      '<div class="r-view"><div class="r-demo">' +
      '<div class="dgd-stage" data-dgd-stage="' + escapeHtml(id) + '"></div>' +
      '</div></div><div class="dgd-example-code" data-dgd-code hidden>' +
      '<div class="code-wrap"><pre><code>' + escapeHtml(source) + "</code></pre></div></div></div></div>" +
      '<p class="dgd-live" role="status" aria-live="polite"></p></section>';
  }

  function fullCompositionCode() {
    return 'pub fn draw_grid<Msg>(\n    mut v: ui.View<Msg>, rows: Vec<DataGridRow>, state: DataGridState,\n    p: reduikit.Palette, on_action: |DataGridAction| -> Msg,\n) {\n    data_grid(mut v, "records", columns, rows, state, p, on_action)\n}';
  }

  function flagshipHtml() {
    return '<section class="dgd-section dgd-final" id="dgd-full-example">' +
      '<h2><span class="dgd-heading-number">01</span> Full example</h2>' +
      '<p class="lead">A left-aligned, responsive workspace showing the complete basic grid slice.</p>' +
      toolbarHtml("full-example", "Full example") +
      '<div class="dgd-example-view"><div class="dgd-example-frame" data-dgd-frame="full-example" data-vp="desktop">' +
      '<button type="button" class="pv-fs-close" data-dgd-fullscreen-close aria-label="Exit fullscreen">Exit full screen</button>' +
      '<div class="r-view"><div class="r-demo"><article class="dgd-flagship">' +
      '<header class="dgd-flagship-head"><div><span class="dgd-kicker">Workspace records</span>' +
      '<h3>Component health</h3><p>Typed records and controlled analysis in one compact surface.</p></div></header>' +
      '<div class="dgd-stage" data-dgd-stage="full-example"></div></article></div></div>' +
      '<div class="dgd-example-code" data-dgd-code hidden><div class="code-wrap"><pre><code>' +
      escapeHtml(fullCompositionCode()) + "</code></pre></div></div></div></div>" +
      '<p class="dgd-live" role="status" aria-live="polite"></p></section>';
  }

  function capabilityHtml(example, index) {
    var itemDocs = docs[example.id] || [];
    return exampleShellHtml(
      example.id,
      example.title,
      example.source,
      String(index + 2).padStart(2, "0")
    ) +
      '<section class="dgd-reference"><h3>How it works</h3><p>' + escapeHtml(itemDocs[0] || "") +
      "</p><p>" + escapeHtml(itemDocs[1] || "") + "</p>" +
      '<h3>Related config, state, actions &amp; helpers</h3>' +
      tableRows("Related", reference[example.id] || []) + "</section>";
  }

  function html() {
    return '<div class="dgd-showcase">' +
      flagshipHtml() + examples.map(capabilityHtml).join("") +
      '<section class="dgd-section" id="dgd-global-reference"><h2>Global reference</h2>' +
      '<div class="code-wrap"><pre><code>' + escapeHtml(fullSignature) + "</code></pre></div>" +
      tableRows("Configuration", [
        ["columns", "[DataGridColumn]", "Stable IDs, labels, width, format, editor, and capabilities."],
        ["rows", "Vec<DataGridRow>", "Typed cells with stable row IDs."],
        ["state", "DataGridState", "Caller-owned search, filters, sort, page, selection, editing, and layout."],
        ["on_action", "|DataGridAction| -> Msg", "Maps emitted actions into the host message type."]
      ]) +
      tableRows("Public helpers", [
        ["data_grid_state(columns)", "DataGridState", "Initialize order, widths, filters, and visibility."],
        ["data_grid_visible_rows", "Vec<DataGridRow>", "Apply search, filters, and stable sorting."],
        ["data_grid_page_rows", "Vec<DataGridRow>", "Return the current page."],
        ["data_grid_apply", "DataGridState", "Apply one controlled action."],
        ["data_grid_edit_value", "Option<DataGridValue>", "Parse and validate an edit."],
        ["data_grid_csv", "str", "Export safe CSV for the current page."]
      ]) + "</section></div>";
  }

  function exampleSpec(id) {
    if (id === "full-example") {
      return { id: id, title: "Full example", summary: "A realistic workspace using the complete basic grid slice." };
    }
    return examples.filter(function (example) { return example.id === id; })[0];
  }

  function exampleHtml(id) {
    var example = exampleSpec(id);
    if (!example) return "";
    if (id === "full-example") return flagshipHtml();
    var index = examples.indexOf(example);
    var shell = exampleShellHtml(id, example.title, example.source, String(index + 2).padStart(2, "0"));
    return shell + capabilityHtml(example, index).slice(shell.length);
  }

  function aiPrompt(id) {
    var example = exampleSpec(id);
    if (!example) return "";
    return [
      "Red UI Kit DataGrid example: " + example.title,
      "Purpose: " + example.summary,
      "Provide complete usage and state/event wiring for the shipped basic DataGrid surface.",
      "Exact relevant signature: " + fullSignature,
      "Parameters, types and defaults:",
      "- DataGridColumn: id, label, width=148, min_width=72, pin, sortable/filterable/filter_kind/editable/resizable/movable, format, editor, options.",
      "- DataGridState: sort, query, typed filter_specs/filter_join, legacy per-column filters, page, page_size=25, selected, order, widths, pins, hidden, selection, focus, edit state, row_height=36.",
      "Accessibility and edge cases: preserve stable IDs, row selectability, valid typed edits, page clamping, and keyboard focus.",
      "Use data_grid_apply for actions and data_grid_edit_value before committing source data."
    ].join("\n");
  }

  var fullWidths = { name: 110, status: 130, count: 104, score: 96, team: 197 };

  function makeState(full) {
    return {
      data: rows.map(function (row) { return Object.assign({}, row); }),
      query: "",
      filters: {},
      filterConditions: [],
      filterJoin: "and",
      sort: null,
      page: 0,
      pageSize: 3,
      selected: new Set(),
      pins: {},
      order: columns.map(function (column) { return column.id; }),
      widths: columns.reduce(function (out, column) {
        out[column.id] = full ? fullWidths[column.id] : Math.max(column.width, {
          name: 148, status: 124, count: 110, score: 100, team: 120
        }[column.id] || column.width);
        return out;
      }, {}),
      hidden: new Set(),
      editing: null,
      rowHeights: {},
      fixedColumnLayout: false,
      flexColumn: null
    };
  }

  function visibleRows(state) {
    var searched = quickFilterRows(state.data, state.query);
    var filtered = filterRows(filterRows(searched, state.filters), state.filterConditions, state.filterJoin);
    return sortRows(filtered, state.sort);
  }

  function pageRows(state) {
    var visible = visibleRows(state);
    var pages = Math.max(1, Math.ceil(visible.length / state.pageSize));
    state.page = Math.max(0, Math.min(state.page, pages - 1));
    return visible.slice(state.page * state.pageSize, (state.page + 1) * state.pageSize);
  }

  function node(tag, className, text) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
  }

  function button(text, className, onClick) {
    var visual = className && className.indexOf("is-primary") >= 0 ? "primary" : "secondary";
    var base = className && className.indexOf("dgd-icon-button") >= 0
      ? ""
      : "btn " + visual + " sm dgd-button ";
    var element = node("button", base + (className || "dgd-button"), text);
    element.type = "button";
    if (onClick) element.addEventListener("click", onClick);
    return element;
  }

  var activeFilterPopover = null;

  function selectField(labelText, values, selected) {
    var wrap = node("label", "dgd-field dgd-popover-field");
    wrap.appendChild(node("span", "", labelText));
    var control = node("select", "dgd-select");
    values.forEach(function (value) {
      var option = node("option", "", value[1] || value[0] || value);
      option.value = value[0] || value;
      if (String(option.value) === String(selected)) option.selected = true;
      control.appendChild(option);
    });
    wrap.appendChild(control);
    return { wrap: wrap, control: control };
  }

  function openPopover(anchor, content, options) {
    if (activeFilterPopover) activeFilterPopover(false);
    var popup = node("div", "dgd-popover " + ((options && options.className) || ""));
    popup.setAttribute("role", "dialog");
    popup.tabIndex = -1;
    popup.appendChild(content);
    document.body.appendChild(popup);
    var observer = typeof ResizeObserver === "function" ? new ResizeObserver(place) : null;
    if (observer) observer.observe(popup);
    anchor.setAttribute("aria-expanded", "true");
    anchor.classList.add("is-open");
    var closed = false;
    function place() {
      var edge = 8;
      var trigger = anchor.getBoundingClientRect();
      var box = popup.getBoundingClientRect();
      var left = Math.min(
        Math.max(edge, trigger.left),
        Math.max(edge, document.documentElement.clientWidth - box.width - edge)
      );
      var roomBelow = document.documentElement.clientHeight - trigger.bottom - edge;
      popup.style.left = left + "px";
      popup.style.top = (roomBelow >= box.height
        ? trigger.bottom + 6
        : Math.max(edge, trigger.top - box.height - 6)) + "px";
      popup.style.maxHeight = Math.max(120, document.documentElement.clientHeight - edge * 2) + "px";
      popup.classList.add("is-ready");
    }
    function close(returnFocus) {
      if (closed) return;
      closed = true;
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("keydown", keydown);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      if (observer) observer.disconnect();
      popup.remove();
      anchor.setAttribute("aria-expanded", "false");
      anchor.classList.remove("is-open");
      if (returnFocus && anchor.isConnected) anchor.focus();
      if (activeFilterPopover === close) activeFilterPopover = null;
    }
    function outside(event) {
      if (!popup.contains(event.target) && !anchor.contains(event.target)) close(false);
    }
    function keydown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
      } else if (event.key === "Tab") {
        var controls = Array.prototype.slice.call(popup.querySelectorAll("button:not(:disabled),input:not(:disabled),select:not(:disabled)"));
        if (!controls.length) return;
        var current = controls.indexOf(document.activeElement);
        var next = event.shiftKey
          ? current <= 0 ? controls.length - 1 : current - 1
          : (current + 1) % controls.length;
        event.preventDefault();
        controls[next].focus();
      }
    }
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("keydown", keydown);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    activeFilterPopover = close;
    place();
    window.requestAnimationFrame(function () {
      place();
      var first = popup.querySelector("input,select,button");
      if (first) first.focus();
    });
    return close;
  }

  function setFilterTriggerState(trigger, state, label) {
    var active = state.filterConditions.length > 0;
    trigger.classList.toggle("is-active", active);
    trigger.setAttribute("aria-pressed", active ? "true" : "false");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-label", (active ? "Edit active filters for " : "Filter ") + label);
  }

  function filterAppliedMessage(next) {
    if (next.conditions.length === 1) return "1 filter applied.";
    return next.conditions.length + " filters applied with " + next.logic.toUpperCase() + ".";
  }

  function openTypedFilterPopover(anchor, applied, onApply, say) {
    var definitions = [
      ["name", "Name", "text", []],
      ["status", "Status", "set", ["Ready", "Review", "Blocked"]],
      ["count", "Count", "number", []],
      ["score", "Score", "number", []],
      ["team", "Team", "set", ["Field", "Studio"]],
      ["active", "Active", "boolean", []],
      ["updated", "Updated", "date", []]
    ];
    var draft = normalizeFilterDraft(applied);
    var content = node("div", "dgd-filter-popover");
    var logic = selectField("Combine", [["and", "AND"], ["or", "OR"]], draft.logic);
    var list = node("div", "dgd-filter-conditions");
    function draw() {
      list.replaceChildren();
      draft.conditions.forEach(function (condition, index) {
        var definition = definitions.filter(function (item) { return item[0] === condition.column; })[0] || definitions[0];
        var line = node("fieldset", "dgd-filter-condition");
        line.appendChild(node("legend", "", "Condition " + (index + 1)));
        var column = selectField("Column", definitions.map(function (item) { return [item[0], item[1]]; }), condition.column);
        var operator = selectField("Operator", filterOperators(definition[2]), condition.operator);
        var inputs = node("div", "dgd-filter-inputs");
        var kind = filterInputKind(definition[2], condition.operator);
        if (kind === "none") {
          inputs.appendChild(node("span", "dgd-hint", "No value required"));
        } else if (kind === "checklist") {
          var checklist = node("div", "dgd-filter-checklist");
          var checklistSearch = node("input", "dgd-input");
          checklistSearch.type = "search";
          checklistSearch.placeholder = "Search values";
          checklistSearch.setAttribute("aria-label", "Search filter values for condition " + (index + 1));
          var choices = node("div", "dgd-filter-values");
          var selectedValues = condition.values && condition.values.length
            ? condition.values.slice()
            : [];
          function drawValues() {
            var term = checklistSearch.value.toLowerCase();
            choices.replaceChildren();
            definition[3].filter(function (choice) {
              return String(choice).toLowerCase().indexOf(term) >= 0;
            }).forEach(function (choice) {
              var label = node("label", "dgd-filter-value");
              var checkbox = node("input", "dgd-check");
              checkbox.type = "checkbox";
              checkbox.value = choice;
              checkbox.checked = selectedValues.indexOf(choice) >= 0;
              checkbox.addEventListener("change", function () {
                if (checkbox.checked && selectedValues.indexOf(choice) < 0) selectedValues.push(choice);
                if (!checkbox.checked) selectedValues = selectedValues.filter(function (item) { return item !== choice; });
                condition.values = selectedValues.slice();
              });
              label.append(checkbox, node("span", "", choice));
              choices.appendChild(label);
            });
          }
          var checklistActions = node("div", "dgd-filter-checklist-actions");
          checklistActions.append(
            button("Select all", "", function () {
              selectedValues = definition[3].slice();
              condition.values = selectedValues.slice();
              drawValues();
            }),
            button("None", "", function () {
              selectedValues = [];
              condition.values = [];
              drawValues();
            })
          );
          checklistSearch.addEventListener("input", drawValues);
          condition.values = selectedValues.slice();
          drawValues();
          checklist.append(checklistSearch, checklistActions, choices);
          inputs.appendChild(checklist);
        } else if (kind === "select") {
          var select = node("select", "dgd-select");
          var choices = definition[2] === "boolean" ? ["true", "false"] : definition[3];
          choices.forEach(function (choice) {
            var option = node("option", "", choice);
            option.value = choice;
            option.selected = String(condition.value) === choice;
            select.appendChild(option);
          });
          select.addEventListener("change", function () { condition.value = select.value; });
          inputs.appendChild(select);
        } else {
          var value = node("input", "dgd-input");
          value.type = kind;
          value.value = condition.value;
          value.setAttribute("aria-label", "Value for condition " + (index + 1));
          value.addEventListener("input", function () { condition.value = value.value; });
          inputs.appendChild(value);
          if (kind === "range") {
            value.type = "number";
            var upper = node("input", "dgd-input");
            upper.type = "number";
            upper.value = condition.value2 || "";
            upper.setAttribute("aria-label", "Upper value for condition " + (index + 1));
            upper.addEventListener("input", function () { condition.value2 = upper.value; });
            inputs.appendChild(upper);
          }
        }
        column.control.addEventListener("change", function () {
          condition.column = column.control.value;
          var next = definitions.filter(function (item) { return item[0] === condition.column; })[0];
          condition.operator = filterOperators(next[2])[0][0];
          condition.value = "";
          condition.value2 = "";
          condition.values = [];
          draw();
        });
        operator.control.addEventListener("change", function () {
          condition.operator = operator.control.value;
          draw();
        });
        var remove = button("Remove condition", "", function () {
          draft.conditions.splice(index, 1);
          draw();
        });
        line.append(column.wrap, operator.wrap, inputs, remove);
        list.appendChild(line);
      });
    }
    draw();
    var add = button("Add condition", "", function () {
      draft.conditions.push({ column: "count", operator: "gt", value: "0", value2: "", values: [] });
      draw();
    });
    var reset = button("Reset", "", function () {
      draft = normalizeFilterDraft(applied);
      logic.control.value = draft.logic;
      draw();
      say("Filter draft reset to applied state.");
    });
    var clear = button("Clear", "", function () {
      draft = { logic: "and", conditions: [] };
      logic.control.value = "and";
      draw();
      say("Filter draft cleared; Apply commits the clear.");
    });
    var cancel = button("Cancel", "", function () {
      close(true);
      say("Filter changes cancelled.");
    });
    var apply = button("Apply", "is-primary", function () {
      draft.logic = logic.control.value;
      onApply(normalizeFilterDraft(draft));
      close(true);
    });
    var actions = node("div", "dgd-popover-actions");
    actions.append(reset, clear, cancel, apply, add);
    content.append(node("div", "dgd-popover-title", "Typed compound filters"), logic.wrap, list, actions);
    content.addEventListener("keydown", function (event) {
      if (event.key === "Enter" && event.target.tagName !== "BUTTON") {
        event.preventDefault();
        apply.click();
      }
    });
    var close = openPopover(anchor, content, { className: "dgd-filter-layer dgd-wide-layer" });
  }

  function columnMinimumWidth(id, full) {
    return full
      ? { name: 110, status: 130, count: 104, score: 96, team: 132 }[id]
      : { name: 148, status: 124, count: 110, score: 100, team: 120 }[id];
  }

  function visibleColumnIds(state) {
    var visible = state.order.filter(function (id) { return !state.hidden.has(id); });
    var pins = ["left", "", "right"];
    var byPin = [];
    pins.forEach(function (pin) {
      visible.forEach(function (id) {
        if ((state.pins[id] || "") === pin) byPin.push(id);
      });
    });
    return byPin;
  }

  function applyColumnWidths(table, state) {
    var ids = visibleColumnIds(state);
    var total = ids.reduce(function (sum, id) { return sum + state.widths[id]; }, 0);
    var cols = table.querySelectorAll("col");
    table.style.minWidth = (36 + total) + "px";
    if (!ids.length) return;
    if (state.fixedColumnLayout) {
      var flexColumn = ids.indexOf(state.flexColumn) >= 0 ? state.flexColumn : ids[ids.length - 1];
      var fixedBeforeFlex = ids.reduce(function (sum, id) {
        return id === flexColumn ? sum : sum + state.widths[id];
      }, 0);
      ids.forEach(function (id, index) {
        var col = cols[index + 1];
        if (col) {
          col.style.width = id === flexColumn
            ? "calc(100% - " + (36 + fixedBeforeFlex) + "px)"
            : state.widths[id] + "px";
        }
        var th = table.querySelector('[data-dgd-column="' + id + '"]');
        if (th) th.style.minWidth = state.widths[id] + "px";
      });
      return;
    }
    ids.forEach(function (id, index) {
      var col = cols[index + 1];
      var share = total ? state.widths[id] / total : 0;
      if (col) col.style.width = "calc(" + (share * 100).toFixed(6) +
        "% - " + (36 * share).toFixed(6) + "px)";
      var th = table.querySelector('[data-dgd-column="' + id + '"]');
      if (th) th.style.minWidth = state.widths[id] + "px";
    });
  }

  function markPinnedCell(cell, state, id) {
    if (state.pins[id] === "left") cell.classList.add("is-pin-left");
    if (state.pins[id] === "right") cell.classList.add("is-pin-right");
  }

  function applyPinnedOffsets(table, state) {
    var left = 36;
    visibleColumnIds(state).forEach(function (id) {
      if (state.pins[id] !== "left") return;
      var head = table.querySelector('th[data-dgd-column="' + id + '"]');
      if (!head) return;
      table.querySelectorAll('th[data-dgd-column="' + id + '"],td[data-dgd-column="' + id + '"]').forEach(function (cell) {
        cell.style.left = left + "px";
      });
      left += head.getBoundingClientRect().width;
    });
    var right = 0;
    visibleColumnIds(state).slice().reverse().forEach(function (id) {
      if (state.pins[id] !== "right") return;
      var head = table.querySelector('th[data-dgd-column="' + id + '"]');
      if (!head) return;
      table.querySelectorAll('th[data-dgd-column="' + id + '"],td[data-dgd-column="' + id + '"]').forEach(function (cell) {
        cell.style.right = right + "px";
      });
      right += head.getBoundingClientRect().width;
    });
  }

  function applyRowHeight(row, height) {
    row.style.height = height + "px";
    Array.prototype.forEach.call(row.children, function (cell) {
      cell.style.height = height + "px";
    });
  }

  function freezeColumnWidths(table, state, resizingId) {
    var ids = visibleColumnIds(state);
    ids.forEach(function (id) {
      var th = table.querySelector('[data-dgd-column="' + id + '"]');
      if (th) state.widths[id] = th.getBoundingClientRect().width;
    });
    state.fixedColumnLayout = true;
    state.flexColumn = ids[ids.length - 1] === resizingId ? ids[0] : ids[ids.length - 1];
    applyColumnWidths(table, state);
  }

  function autoFitColumn(table, state, id, full) {
    var ids = visibleColumnIds(state);
    freezeColumnWidths(table, state, id);
    var at = ids.indexOf(id);
    var contentWidth = columnMinimumWidth(id, full);
    table.querySelectorAll("tbody tr").forEach(function (row) {
      var cell = row.children[at + 1];
      if (cell) {
        var badge = cell.querySelector(".dgd-badge");
        var width = badge
          ? badge.getBoundingClientRect().width + 20
          : cell.textContent.trim().length * 7 + 20;
        contentWidth = Math.max(contentWidth, width);
      }
    });
    state.widths[id] = Math.max(columnMinimumWidth(id, full), Math.min(360, contentWidth));
    applyColumnWidths(table, state);
  }

  function openColumnChooser(anchor, state, rerender, say) {
    var draft = {
      order: state.order.slice(),
      hidden: new Set(state.hidden),
      pins: Object.assign({}, state.pins)
    };
    var content = node("div", "dgd-filter-popover");
    content.appendChild(node("div", "dgd-popover-title", "Choose columns"));
    var list = node("div", "dgd-column-chooser");
    function draw() {
      list.replaceChildren();
      draft.order.forEach(function (id, index) {
        var column = columns.filter(function (item) { return item.id === id; })[0];
        var row = node("div", "dgd-column-choice");
        var visible = node("input", "dgd-check");
        visible.type = "checkbox";
        visible.checked = !draft.hidden.has(id);
        visible.setAttribute("aria-label", "Show " + column.label + " column");
        visible.addEventListener("change", function () {
          if (visible.checked) draft.hidden.delete(id);
          else draft.hidden.add(id);
        });
        var label = node("span", "", column.label);
        var left = button("←", "dgd-button", function () {
          if (index === 0) return;
          draft.order.splice(index, 1);
          draft.order.splice(index - 1, 0, id);
          draw();
        });
        left.disabled = index === 0;
        left.setAttribute("aria-label", "Move " + column.label + " left");
        var right = button("→", "dgd-button", function () {
          if (index + 1 >= draft.order.length) return;
          draft.order.splice(index, 1);
          draft.order.splice(index + 1, 0, id);
          draw();
        });
        right.disabled = index + 1 >= draft.order.length;
        right.setAttribute("aria-label", "Move " + column.label + " right");
        var pin = node("select", "dgd-select");
        [["", "None"], ["left", "Pin left"], ["right", "Pin right"]].forEach(function (item) {
          var option = node("option", "", item[1]);
          option.value = item[0];
          option.selected = (draft.pins[id] || "") === item[0];
          pin.appendChild(option);
        });
        pin.setAttribute("aria-label", "Pin " + column.label);
        pin.addEventListener("change", function () {
          if (pin.value) draft.pins[id] = pin.value;
          else delete draft.pins[id];
        });
        row.append(visible, label, left, right, pin);
        list.appendChild(row);
      });
    }
    draw();
    var showAll = button("Show all", "", function () {
      draft.hidden.clear();
      draw();
    });
    var cancel = button("Cancel", "", function () { close(true); });
    var apply = button("Apply", "is-primary", function () {
      state.order = draft.order.slice();
      state.hidden = new Set(draft.hidden);
      state.pins = Object.assign({}, draft.pins);
      close(true);
      rerender();
      say("Column order, visibility, and pinning updated.");
    });
    var actions = node("div", "dgd-popover-actions");
    actions.append(showAll, cancel, apply);
    content.append(list, actions);
    var close = openPopover(anchor, content, { className: "dgd-chooser-layer" });
  }

  function openColumnMenu(anchor, state, id, orderIndex, full, rerender, say) {
    document.querySelectorAll("[data-dgd-column-menu]").forEach(function (open) { open.remove(); });
    document.querySelectorAll('[aria-haspopup="menu"][aria-expanded="true"]').forEach(function (open) {
      open.setAttribute("aria-expanded", "false");
    });
    var menu = node("div", "dgd-popover dgd-menu");
    menu.setAttribute("data-dgd-column-menu", "");
    menu.setAttribute("role", "menu");
    var table = anchor.closest(".dgd-table");
    if (table && !state.fixedColumnLayout) freezeColumnWidths(table, state, id);

    function close() {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", keydown);
      anchor.setAttribute("aria-expanded", "false");
      menu.remove();
    }
    function outside(event) {
      if (event.target !== anchor && !menu.contains(event.target)) close();
    }
    function keydown(event) {
      if (event.key === "Escape") {
        close();
        anchor.focus();
      }
    }
    function item(label, action, disabled) {
      var control = button(label, "dgd-button", function () {
        close();
        action();
      });
      control.setAttribute("role", "menuitem");
      control.disabled = Boolean(disabled);
      menu.appendChild(control);
    }

    item("Sort ascending", function () {
      state.sort = { column: id, direction: "asc" };
      rerender();
      say("Sorted ascending");
    });
    item("Sort descending", function () {
      state.sort = { column: id, direction: "desc" };
      rerender();
      say("Sorted descending");
    });
    item("Clear sort", function () {
      state.sort = null;
      rerender();
      say("Sort cleared");
    }, !state.sort || state.sort.column !== id);
    item("Pin left", function () {
      state.pins[id] = "left";
      rerender();
      say(id + " column pinned left");
    }, state.pins[id] === "left");
    item("Pin right", function () {
      state.pins[id] = "right";
      rerender();
      say(id + " column pinned right");
    }, state.pins[id] === "right");
    item("Unpin", function () {
      delete state.pins[id];
      rerender();
      say(id + " column unpinned");
    }, !state.pins[id]);
    item("Move left", function () {
      state.order.splice(orderIndex, 1);
      state.order.splice(orderIndex - 1, 0, id);
      rerender();
    }, orderIndex === 0);
    item("Move right", function () {
      state.order.splice(orderIndex, 1);
      state.order.splice(orderIndex + 1, 0, id);
      rerender();
    }, orderIndex + 1 >= state.order.length);
    item("Increase width", function () {
      state.widths[id] = Math.min(360, state.widths[id] + 20);
      rerender();
    });
    item("Decrease width", function () {
      state.widths[id] = Math.max(columnMinimumWidth(id, full), state.widths[id] - 20);
      rerender();
    }, state.widths[id] <= columnMinimumWidth(id, full));
    item("Auto-size", function () {
      if (table) autoFitColumn(table, state, id, full);
      rerender();
      say(id + " column auto-fitted");
    });
    item("Hide column", function () {
      state.hidden.add(id);
      rerender();
      say(id + " column hidden");
    });

    document.body.appendChild(menu);
    anchor.setAttribute("aria-expanded", "true");
    var anchorRect = anchor.getBoundingClientRect();
    var menuRect = menu.getBoundingClientRect();
    menu.style.left = Math.max(8, Math.min(anchorRect.right - menuRect.width, window.innerWidth - menuRect.width - 8)) + "px";
    menu.style.top = Math.max(
      8,
      Math.min(anchorRect.bottom + 4, window.innerHeight - menuRect.height - 8)
    ) + "px";
    menu.classList.add("is-ready");
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", keydown);
    var first = menu.querySelector("button:not(:disabled)");
    if (first) first.focus();
  }

  function renderGrid(stage, state, mode, say) {
    stage.innerHTML = "";
    var visible = visibleRows(state);
    var current = pageRows(state);
    var pages = Math.max(1, Math.ceil(visible.length / state.pageSize));

    var full = mode === "full-example";
    var toolbar = node("div", "dgd-controls" + (full ? " dgd-flagship-tools" : ""));
    var toolbarLeft = full ? node("div", "dgd-flagship-tools-left") : toolbar;
    var toolbarRight = full ? node("div", "dgd-flagship-tools-right") : toolbar;
    var search = node("input", "dgd-input" + (full ? " dgd-flagship-search" : ""));
    search.placeholder = "Search all columns";
    search.value = state.query;
    search.setAttribute("aria-label", "Search all columns");
    search.addEventListener("input", function () {
      state.query = search.value;
      state.page = 0;
      renderGrid(stage, state, mode, say);
    });
    toolbarLeft.appendChild(search);
    if (full) {
      var statusFilter = node("select", "dgd-select");
      statusFilter.setAttribute("aria-label", "Filter by status");
      ["All", "Ready", "Review", "Blocked"].forEach(function (status) {
        var option = node("option", "", status);
        option.value = status === "All" ? "" : status;
        option.selected = (state.filters.status || "") === option.value;
        statusFilter.appendChild(option);
      });
      statusFilter.addEventListener("change", function () {
        state.filters.status = statusFilter.value;
        state.page = 0;
        renderGrid(stage, state, mode, say);
        say(statusFilter.value ? statusFilter.value + " status filter applied" : "All statuses shown");
      });
      toolbarLeft.appendChild(statusFilter);
    }
    var count = node("span", "dgd-count", visible.length + " rows, " + state.selected.size + " selected");
    if (!full) toolbar.appendChild(count);
    if (full || mode === "filters") {
      var compoundFilter = button(
        state.filterConditions.length ? "Filters (" + state.filterConditions.length + ")" : "Filters",
        "dgd-button",
        function () {
          openTypedFilterPopover(compoundFilter, {
            logic: state.filterJoin,
            conditions: state.filterConditions
          }, function (next) {
            state.filterConditions = next.conditions;
            state.filterJoin = next.logic;
            state.page = 0;
            renderGrid(stage, state, mode, say);
            say(filterAppliedMessage(next));
          }, say);
        }
      );
      setFilterTriggerState(compoundFilter, state, "columns");
      toolbarRight.appendChild(compoundFilter);
    }
    var chooseColumns = button("Columns", "dgd-button", function () {
      openColumnChooser(chooseColumns, state, function () {
        renderGrid(stage, state, mode, say);
      }, say);
    });
    chooseColumns.setAttribute("aria-haspopup", "dialog");
    toolbarRight.appendChild(chooseColumns);
    toolbarRight.appendChild(button("Clear filters", "dgd-button", function () {
      state.query = "";
      state.filters = {};
      state.filterConditions = [];
      state.filterJoin = "and";
      state.page = 0;
      renderGrid(stage, state, mode, say);
      say("Filters cleared");
    }));
    if (state.hidden.size) {
      toolbarRight.appendChild(button("Show all columns", "dgd-button", function () {
        state.hidden.clear();
        renderGrid(stage, state, mode, say);
        say("All columns restored");
      }));
    }
    toolbarRight.appendChild(button("Export CSV", "dgd-button", function () {
      var names = visibleColumnIds(state);
      var lines = [names.map(function (id) {
        return csvValue(columns.filter(function (column) { return column.id === id; })[0].label);
      }).join(",")];
      current.forEach(function (row) {
        lines.push(names.map(function (id) { return csvValue(row[id]); }).join(","));
      });
      var output = stage.querySelector("[data-dgd-output]");
      if (!output) {
        output = node("textarea", "dgd-output");
        output.setAttribute("data-dgd-output", "");
        output.readOnly = true;
        stage.appendChild(output);
      }
      output.value = lines.join("\n");
      output.hidden = false;
      say("CSV generated for " + current.length + " visible rows");
    }));
    if (full) {
      toolbar.appendChild(toolbarLeft);
      toolbar.appendChild(toolbarRight);
    }
    stage.appendChild(toolbar);

    var wrap = node("div", "dgd-table-wrap");
    var table = node("table", "dgd-table" + (mode === "full-example" ? " dgd-flagship-grid" : ""));
    var colgroup = node("colgroup");
    var selectCol = document.createElement("col");
    selectCol.style.width = "36px";
    colgroup.appendChild(selectCol);
    visibleColumnIds(state).forEach(function (id) {
      if (state.hidden.has(id)) return;
      var definition = columns.filter(function (column) { return column.id === id; })[0];
      var width = state.widths[id] || definition.width;
      var col = document.createElement("col");
      col.setAttribute("data-dgd-column-col", id);
      colgroup.appendChild(col);
    });
    table.appendChild(colgroup);
    var thead = node("thead");
    var header = node("tr");
    var selectHead = node("th", "dgd-select-col");
    var selectPage = node("input", "dgd-check");
    selectPage.type = "checkbox";
    var selectable = current.filter(function (row) { return row.id !== "r4"; });
    selectPage.checked = selectable.length > 0 && selectable.every(function (row) { return state.selected.has(row.id); });
    selectPage.setAttribute("aria-label", "Select page");
    selectPage.addEventListener("change", function () {
      selectable.forEach(function (row) {
        if (selectPage.checked) state.selected.add(row.id);
        else state.selected.delete(row.id);
      });
      renderGrid(stage, state, mode, say);
    });
    selectHead.appendChild(selectPage);
    header.appendChild(selectHead);

    visibleColumnIds(state).forEach(function (id) {
      if (state.hidden.has(id)) return;
      var column = columns.filter(function (item) { return item.id === id; })[0];
      var th = node("th");
      th.setAttribute("data-dgd-column", id);
      markPinnedCell(th, state, id);
      var head = node("div", "dgd-column-head");
      var sortLabel = column.label + (
        state.sort && state.sort.column === id
          ? state.sort.direction === "asc" ? " ↑" : " ↓"
          : " ↕"
      );
      var sortButton = button(sortLabel, "dgd-th-button", function () {
        state.sort = !state.sort || state.sort.column !== id
          ? { column: id, direction: "asc" }
          : state.sort.direction === "asc"
            ? { column: id, direction: "desc" }
            : null;
        state.page = 0;
        renderGrid(stage, state, mode, say);
        say(column.label + " sort updated");
      });
      head.appendChild(sortButton);
      var menuButton = button("···", "dgd-icon-button", function () {
        openColumnMenu(menuButton, state, id, state.order.indexOf(id), full, function () {
          renderGrid(stage, state, mode, say);
        }, say);
      });
      menuButton.setAttribute("aria-label", column.label + " column menu");
      menuButton.setAttribute("aria-haspopup", "menu");
      menuButton.setAttribute("aria-expanded", "false");
      head.appendChild(menuButton);
      if (full && id === "status") {
        var filterButton = button("", "dgd-icon-button", function () {
          openTypedFilterPopover(filterButton, {
            logic: state.filterJoin,
            conditions: state.filterConditions
          }, function (next) {
            state.filterConditions = next.conditions;
            state.filterJoin = next.logic;
            state.page = 0;
            renderGrid(stage, state, mode, say);
            say(filterAppliedMessage(next));
          }, say);
        });
        filterButton.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 5h16l-6.5 7v5l-3 2v-7Z"/></svg>';
        setFilterTriggerState(filterButton, state, "Status");
        head.appendChild(filterButton);
      }
      th.appendChild(head);
      if (mode !== "full-example") {
        var filter = node("input", "dgd-input dgd-column-filter");
        filter.placeholder = column.label;
        filter.value = state.filters[id] || "";
        filter.setAttribute("aria-label", "Filter " + column.label);
        filter.addEventListener("input", function () {
          state.filters[id] = filter.value;
          state.page = 0;
          renderGrid(stage, state, mode, say);
        });
        th.appendChild(filter);
      }
      var resize = node("button", "dgd-column-resize-handle");
      resize.type = "button";
      resize.setAttribute("aria-label", "Resize " + column.label + " column");
      resize.title = "Drag or use Left and Right Arrow";
      resize.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        var direction = event.key === "ArrowLeft" ? -1 : 1;
        state.widths[id] = Math.max(
          columnMinimumWidth(id, full),
          Math.min(360, state.widths[id] + direction * 8)
        );
        renderGrid(stage, state, mode, say);
        say(column.label + " column width " + state.widths[id] + " pixels");
        var replacement = stage.querySelector(
          '[data-dgd-column="' + id + '"] .dgd-column-resize-handle'
        );
        if (replacement) replacement.focus();
      });
      resize.addEventListener("pointerdown", function (event) {
        if (event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();
        resize.setPointerCapture(event.pointerId);
        document.documentElement.classList.add("dgd-is-resizing-column");
        freezeColumnWidths(table, state, id);
        var startX = event.clientX;
        var startWidth = state.widths[id];
        var changed = false;
        resize.classList.add("is-resizing");
        function move(moveEvent) {
          var nextWidth = Math.max(
            columnMinimumWidth(id, full),
            Math.min(360, startWidth + moveEvent.clientX - startX)
          );
          changed = changed || Math.abs(nextWidth - startWidth) > 0.5;
          state.widths[id] = nextWidth;
          applyColumnWidths(table, state);
        }
        function end() {
          document.removeEventListener("pointermove", move);
          document.removeEventListener("pointerup", end);
          document.removeEventListener("pointercancel", end);
          document.documentElement.classList.remove("dgd-is-resizing-column");
          resize.classList.remove("is-resizing");
          if (changed) {
            renderGrid(stage, state, mode, say);
            say(column.label + " column width " + Math.round(state.widths[id]) + " pixels");
          }
        }
        document.addEventListener("pointermove", move);
        document.addEventListener("pointerup", end);
        document.addEventListener("pointercancel", end);
      });
      resize.addEventListener("dblclick", function (event) {
        event.preventDefault();
        event.stopPropagation();
        autoFitColumn(table, state, id, full);
        renderGrid(stage, state, mode, say);
        say(column.label + " column auto-fitted");
      });
      th.appendChild(resize);
      header.appendChild(th);
    });
    thead.appendChild(header);
    table.appendChild(thead);

    var tbody = node("tbody");
    current.forEach(function (row) {
      var tr = node("tr", state.selected.has(row.id) ? "is-selected" : "");
      var rowHeight = state.rowHeights[row.id] || (full ? 38 : 34);
      var checkCell = node("td", "dgd-select-col");
      var check = node("input", "dgd-check");
      check.type = "checkbox";
      check.checked = state.selected.has(row.id);
      check.disabled = row.id === "r4";
      check.setAttribute("aria-label", "Select " + row.name);
      check.addEventListener("change", function () {
        if (check.checked) state.selected.add(row.id);
        else state.selected.delete(row.id);
        renderGrid(stage, state, mode, say);
      });
      checkCell.appendChild(check);
      var rowResize = node("button", "dgd-row-resize-handle");
      rowResize.type = "button";
      rowResize.setAttribute("aria-label", "Resize " + row.name + " row");
      rowResize.title = "Drag or use Up and Down Arrow";
      rowResize.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
        event.preventDefault();
        var direction = event.key === "ArrowUp" ? -1 : 1;
        state.rowHeights[row.id] = Math.max(32, Math.min(96, (
          state.rowHeights[row.id] || rowHeight
        ) + direction * 4));
        renderGrid(stage, state, mode, say);
        say(row.name + " row height " + state.rowHeights[row.id] + " pixels");
        var replacement = stage.querySelector(
          '[data-dgd-row="' + row.id + '"] .dgd-row-resize-handle'
        );
        if (replacement) replacement.focus();
      });
      rowResize.addEventListener("pointerdown", function (event) {
        if (event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();
        rowResize.setPointerCapture(event.pointerId);
        document.documentElement.classList.add("dgd-is-resizing-row");
        var startY = event.clientY;
        var startHeight = state.rowHeights[row.id] || rowHeight;
        rowResize.classList.add("is-resizing");
        function move(moveEvent) {
          state.rowHeights[row.id] = Math.max(
            32,
            Math.min(96, startHeight + moveEvent.clientY - startY)
          );
          applyRowHeight(tr, state.rowHeights[row.id]);
        }
        function end() {
          document.removeEventListener("pointermove", move);
          document.removeEventListener("pointerup", end);
          document.removeEventListener("pointercancel", end);
          document.documentElement.classList.remove("dgd-is-resizing-row");
          renderGrid(stage, state, mode, say);
          say(row.name + " row height " + Math.round(state.rowHeights[row.id]) + " pixels");
        }
        document.addEventListener("pointermove", move);
        document.addEventListener("pointerup", end);
        document.addEventListener("pointercancel", end);
      });
      checkCell.appendChild(rowResize);
      tr.setAttribute("data-dgd-row", row.id);
      tr.appendChild(checkCell);
      visibleColumnIds(state).forEach(function (id) {
        if (state.hidden.has(id)) return;
        var column = columns.filter(function (item) { return item.id === id; })[0];
        var td = node("td");
        td.setAttribute("data-dgd-column", id);
        markPinnedCell(td, state, id);
        if (state.editing && state.editing.id === row.id && state.editing.column === id) {
          var input = node("input", "dgd-input dgd-key-editor");
          input.value = state.editing.text;
          input.setAttribute("aria-label", "Edit " + column.label);
          input.addEventListener("input", function () { state.editing.text = input.value; });
          input.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
              var parsed = parseEdit(row[id], state.editing.text);
              if (parsed == null) {
                input.setAttribute("aria-invalid", "true");
                say("Enter a valid " + column.label + " value");
                return;
              }
              row[id] = parsed;
              state.editing = null;
              renderGrid(stage, state, mode, say);
              say(column.label + " updated");
            }
            if (event.key === "Escape") {
              state.editing = null;
              renderGrid(stage, state, mode, say);
            }
          });
          td.appendChild(input);
        } else {
          if (id === "status") {
            td.appendChild(node("span", "dgd-badge is-" + String(row[id]).toLowerCase(), String(row[id])));
          } else {
            td.textContent = String(row[id]);
          }
          if (column.editable) {
            td.tabIndex = 0;
            td.classList.add("dgd-editable");
            td.setAttribute("title", "Press Enter to edit");
            td.addEventListener("keydown", function (event) {
              if (event.key === "Enter") {
                state.editing = { id: row.id, column: id, text: String(row[id]) };
                renderGrid(stage, state, mode, say);
                var editor = stage.querySelector(".dgd-key-editor");
                if (editor) editor.focus();
              }
            });
            td.addEventListener("dblclick", function () {
              state.editing = { id: row.id, column: id, text: String(row[id]) };
              renderGrid(stage, state, mode, say);
            });
          }
        }
        tr.appendChild(td);
      });
      applyRowHeight(tr, rowHeight);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    applyColumnWidths(table, state);
    wrap.appendChild(table);
    stage.appendChild(wrap);
    applyPinnedOffsets(table, state);

    var footer = node("div", "dgd-pager" + (full ? " dgd-flagship-footer" : ""));
    footer.appendChild(node(
      "span",
      "dgd-count",
      full
        ? visible.length + " records, " + state.selected.size + " selected"
        : "Page " + (state.page + 1) + " / " + pages
    ));
    if (full) {
      footer.appendChild(node("span", "dgd-count", "Page " + (state.page + 1) + " / " + pages));
    }
    var size = node("select", "dgd-select");
    [2, 3, 5].forEach(function (value) {
      var option = node("option", "", value + " / page");
      option.value = String(value);
      option.selected = value === state.pageSize;
      size.appendChild(option);
    });
    size.addEventListener("change", function () {
      state.pageSize = Number(size.value);
      state.page = 0;
      renderGrid(stage, state, mode, say);
    });
    footer.appendChild(size);
    footer.appendChild(button("Previous", "dgd-button", function () {
      state.page -= 1;
      renderGrid(stage, state, mode, say);
    }));
    footer.lastChild.disabled = state.page === 0;
    footer.appendChild(button("Next", "dgd-button", function () {
      state.page += 1;
      renderGrid(stage, state, mode, say);
    }));
    footer.lastChild.disabled = state.page + 1 >= pages;
    stage.appendChild(footer);
  }

  function bindExample(root, id) {
    var stage = root.querySelector('[data-dgd-stage="' + id + '"]');
    if (!stage) return function () {};
    var state = makeState(id === "full-example");
    if (id === "filters") {
      state.filterConditions = [{
        column: "status", operator: "in-set", value: "", value2: "", values: ["Ready"]
      }];
    }
    var section = stage.closest(".dgd-section") || root;
    var live = section.querySelector(".dgd-live");
    function say(message) { if (live) live.textContent = message; }
    renderGrid(stage, state, id, say);
    return function () {};
  }

  function bindShellControls(root, cleanups) {
    root.querySelectorAll("[data-dgd-toolbar]").forEach(function (toolbar) {
      var id = toolbar.getAttribute("data-dgd-toolbar");
      var frame = root.querySelector('[data-dgd-frame="' + id + '"]');
      if (!frame) return;
      toolbar.querySelectorAll("[data-dgd-mode]").forEach(function (control) {
        var handler = function () {
          toolbar.querySelectorAll("[data-dgd-mode]").forEach(function (item) {
            item.classList.toggle("on", item === control);
          });
          var code = control.getAttribute("data-dgd-mode") === "code";
          var stage = frame.querySelector("[data-dgd-stage]");
          var codePanel = frame.querySelector("[data-dgd-code]");
          stage.hidden = code;
          codePanel.hidden = !code;
          toolbar.querySelectorAll("[data-dgd-preview-controls]").forEach(function (group) {
            group.hidden = code;
          });
          frame.classList.remove("is-fullscreen");
        };
        control.addEventListener("click", handler);
        cleanups.push(function () { control.removeEventListener("click", handler); });
      });
      toolbar.querySelectorAll("[data-dgd-vp]").forEach(function (control) {
        var handler = function () {
          toolbar.querySelectorAll("[data-dgd-vp]").forEach(function (item) {
            item.classList.toggle("on", item === control);
          });
          frame.setAttribute("data-vp", control.getAttribute("data-dgd-vp"));
        };
        control.addEventListener("click", handler);
        cleanups.push(function () { control.removeEventListener("click", handler); });
      });
      var fullscreen = toolbar.querySelector("[data-dgd-fullscreen]");
      var fullscreenClose = frame.querySelector("[data-dgd-fullscreen-close]");
      function setFullscreen(on) {
        frame.classList.toggle("is-fullscreen", on);
        if (fullscreen) fullscreen.setAttribute("aria-pressed", on ? "true" : "false");
      }
      if (fullscreen) {
        var fullscreenHandler = function () { setFullscreen(!frame.classList.contains("is-fullscreen")); };
        fullscreen.addEventListener("click", fullscreenHandler);
        cleanups.push(function () { fullscreen.removeEventListener("click", fullscreenHandler); });
      }
      if (fullscreenClose) {
        var closeHandler = function () { setFullscreen(false); };
        fullscreenClose.addEventListener("click", closeHandler);
        cleanups.push(function () { fullscreenClose.removeEventListener("click", closeHandler); });
      }
      var escapeHandler = function (event) {
        if (event.key === "Escape" && frame.classList.contains("is-fullscreen")) setFullscreen(false);
      };
      document.addEventListener("keydown", escapeHandler);
      cleanups.push(function () { document.removeEventListener("keydown", escapeHandler); });
      var copy = toolbar.querySelector("[data-dgd-ai]");
      if (copy) {
        var copyHandler = function () {
          var payload = aiPrompt(id);
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(payload).catch(() => {});
          }
          var label = copy.querySelector("span");
          if (label) label.textContent = "Copied";
        };
        copy.addEventListener("click", copyHandler);
        cleanups.push(function () { copy.removeEventListener("click", copyHandler); });
      }
    });
  }

  function bind(root, exampleId) {
    var cleanups = [];
    bindShellControls(root, cleanups);
    if (exampleId) {
      cleanups.push(bindExample(root, exampleId));
    } else {
      cleanups.push(bindExample(root, "full-example"));
      examples.forEach(function (example) { cleanups.push(bindExample(root, example.id)); });
    }
    return function () { cleanups.forEach(function (cleanup) { cleanup(); }); };
  }

  window.DATA_GRID_DEMOS = {
    html: html,
    bind: bind,
    examples: examples,
    exampleHtml: exampleHtml,
    aiPrompt: aiPrompt,
    copyAiButton: copyAiButton,
    referenceCells: referenceCells,
    behavior: {
      rows: rows,
      csvValue: csvValue,
      quickFilterRows: quickFilterRows,
      filterRows: filterRows,
      matchesFilter: matchesFilter,
      filterOperators: filterOperators,
      filterInputKind: filterInputKind,
      normalizeFilterDraft: normalizeFilterDraft,
      filterAppliedMessage: filterAppliedMessage,
      sortRows: sortRows,
      parseEdit: parseEdit,
      visibleColumnIds: visibleColumnIds
    }
  };
}());
