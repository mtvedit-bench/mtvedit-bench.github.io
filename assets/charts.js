(() => {
  "use strict";

  const root = document.getElementById("results-viz");
  const data = window.MTV_RESULTS;
  if (!root || !data) return;

  const models = ["MiniMax-H3", "H3–Pika", "MTVEdit"];
  const dashes = ["2 4", "7 4", "none"];
  const benches = ["MTVEdit-Bench", "MTVEdit-Bench-H3"];
  const modes = ["5 turns", "10 turns", "Keep"];
  const metrics = {
    success: ["Editing success", 1, [40, 60, 80, 100]],
    tq: ["Technical quality (TQ)", 2, [10, 14, 18, 22], [16, 17.5, 19, 20.5]],
    vqr: ["Frame quality (VQR)", 3, [3, 3.6, 4.2, 4.8], [3.75, 4, 4.25, 4.5, 4.75]],
    pq: ["Audio quality (PQ)", 2, [4, 5, 6, 7, 7.5]],
    ssim: ["Visual fidelity · ΔMS-SSIM", 3, [-0.8, -0.6, -0.4, -0.2, 0]],
    mel: ["Audio drift · log-Mel L1", 3, [0, 0.5, 1, 1.5, 2]],
  };
  const $ = (selector) => root.querySelector(selector);
  const fmt = (value, digits, signed = false) =>
    value.toLocaleString("en-US", {
      minimumFractionDigits: digits, maximumFractionDigits: digits,
      signDisplay: signed ? "exceptZero" : "auto",
    }).replace("-", "−");
  const score = (key, value) =>
    value == null ? "—" : fmt(value, metrics[key][1]) + (key === "success" ? "%" : "");
  const lowerIsBetter = key => key === "mel";
  const direction = key => lowerIsBetter(key) ? "↓" : "↑";
  const control = (field, label, labels) =>
    '<div class="rv-switch" role="group" aria-label="' + label + '">' +
    labels.map((name, i) => '<button type="button" aria-controls="rv-plots key-findings summary-statistics joint-success" data-rv-field="' + field +
      '" data-rv-index="' + i + '">' + name + '</button>').join("") + '</div>';
  const swatch = i =>
    '<svg class="rv-swatch rv-m' + i + '" viewBox="0 0 28 8" aria-hidden="true">' +
    '<path d="M1 4 H27" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="' +
    dashes[i] + '"/></svg>';
  const selection = { bench: 1, mode: 1 };
  const editMetrics = ["success", "tq", "vqr", "pq"];
  const quality = editMetrics.slice(1);
  const keepMetrics = ["ssim", "mel"];
  const shortLabels = { success: "Success", tq: "TQ", vqr: "VQR", pq: "PQ", ssim: "ΔMS-SSIM", mel: "log-Mel L1" };
  const activeMetric = { normal: "success", keep: "ssim" };
  const protocol = () => selection.mode === 2 ? "keep" : "normal";
  let group, keys, charts = [];

  // Format once for both orientations. Ties are based on the displayed precision.
  function scoreCells(key, values, signed = false) {
    const format = x => signed ? fmt(x, metrics[key][1], true) : score(key, x);
    const best = format(lowerIsBetter(key) ? Math.min(...values) : Math.max(...values));
    return values.map(format).map(value =>
      "<td>" + (value === best ? "<strong>" + value + "</strong>" : value) + "</td>");
  }

  function metricHeader(label, scope = "col", key = "success") {
    const preference = lowerIsBetter(key) ? "lower is better" : "higher is better";
    return '<th scope="' + scope + '" aria-label="' + label + ', ' + preference + '">' +
      label + '&nbsp;' + direction(key) + '</th>';
  }

  const modelHeader = name => '<th scope="row"' + (name === "MTVEdit" ? ' class="rv-ours"' : '') + '>' + name + '</th>';
  const modelHeads = models.map(name => '<th scope="col">' + name + '</th>').join("");
  const performance = ["Avg. success", "Final success", "ATSR"];
  const changes = quality.map(key => "Δ" + shortLabels[key]);
  const averageSuccess = series => series.reduce((a, b) => a + b, 0) / series.length;
  const qualityChange = series => series[series.length - 1] - series[1];

  function summaryScores(g) {
    const last = g.turns;
    return [
      scoreCells("success", g.success.map(averageSuccess)),
      scoreCells("success", g.success.map(series => series[last - 1])),
      scoreCells("success", g.atsr),
      ...quality.map(key => scoreCells(key, g[key].map(series => series[last]))),
      ...quality.map(key => scoreCells(key, g[key].map(qualityChange), true)),
    ];
  }

  // Findings describe the entire selected group, independent of the plot cursor.
  function keyFindings(g, keep) {
    const pika = models.indexOf("H3–Pika");
    const mtv = models.indexOf("MTVEdit");
    if (keep) {
      const atTen = (key, model) => score(key, g[key][model][10]);
      const endpoint = g.bench === "MTVEdit-Bench-H3"
        ? `At turn 10, mean audio drift (log-Mel L1) is ${atTen("mel", mtv)} for MTVEdit and ${atTen("mel", pika)} for H3–Pika.`
        : `At turn 10, visual similarity to the source drops less for MTVEdit (mean ΔMS-SSIM ${atTen("ssim", mtv)}) than for H3–Pika (${atTen("ssim", pika)}).`;
      return `${endpoint} Across these ${g.n} clips, MTVEdit shows less drift on both measures after ten turns than H3–Pika does after five.`;
    }

    const delta = (key, model) => fmt(qualityChange(g[key][model]), metrics[key][1], true);
    const drop = (key, model) => score(key, -qualityChange(g[key][model]));
    const avg = model => score("success", averageSuccess(g.success[model]));
    const h3 = g.bench === "MTVEdit-Bench-H3";
    if (h3 && g.turns === 10) {
      return `From turn 1 to turn 10, technical quality drops by ${drop("tq", mtv)} points for MTVEdit and ${drop("tq", pika)} for H3–Pika. ` +
        `Although all ${g.n * g.turns} edits target visual content, audio quality also drops by ${drop("pq", mtv)} and ${drop("pq", pika)} points, respectively.`;
    }
    if (!h3 && g.turns === 5) {
      return `From turn 1 to turn 5, all three mean quality scores rise for MTVEdit and fall for H3–Pika. ` +
        `Across these ${g.n} chains, the two models have the same final-turn editing success rate (${score("success", g.success[mtv][g.turns - 1])}).`;
    }
    const qualityFinding = h3
      ? `From turn 1 to turn 5, MTVEdit keeps frame quality nearly unchanged (ΔVQR ${delta("vqr", mtv)} vs. ${delta("vqr", pika)} for H3–Pika).`
      : `Across these ${g.n} chains, audio quality declines less for MTVEdit from turn 1 to turn 10 (ΔPQ ${delta("pq", mtv)} vs. ${delta("pq", pika)} for H3–Pika).`;
    return `${qualityFinding} Average editing success is lower for MTVEdit (${avg(mtv)} vs. ${avg(pika)}).`;
  }

  function normalTables(compact, bench) {
    const summaryRows = [], jointRows = [];
    const deltaHeads = changes.map(label => metricHeader(label)).join("");
    const jointModels = models.slice(1);
    const metricsByRow = [...performance, ...quality.map(key => "Final " + shortLabels[key]), ...changes];

    // Keep both chain lengths and the original indices used by the chart marker.
    data.normal.forEach((g, index) => {
      if (g.bench !== bench) return;
      const id = ' data-cohort="' + index + '"';
      const label = g.bench + ' · ' + g.turns + ' turns · ';
      const scores = summaryScores(g);
      const pairs = quality.map(key => scoreCells(key, g.joint[key], true));
      const cells = (columns, i) => columns.map(column => column[i]).join("");
      const chains = g.joint.n + ' / ' + g.n;

      if (compact) {
        // On phones each chain length gets its own table.
        summaryRows.push('<table class="paper-table rv-mobile rv-transposed"' + id + '>' +
          '<caption>' + label + g.n + ' chains</caption>' +
          '<thead><tr><th scope="col">Metric</th>' + modelHeads + '</tr></thead><tbody>' +
          metricsByRow.map((metric, i) => '<tr>' + metricHeader(metric, "row") +
            scores[i].join("") + '</tr>').join("") + '</tbody></table>');
        jointRows.push('<table class="paper-table joint-table rv-mobile"' + id + '>' +
          '<caption>' + label + chains + ' chains</caption>' +
          '<thead><tr><th scope="col">Model</th>' + deltaHeads + '</tr></thead><tbody>' +
          jointModels.map((model, i) => '<tr>' + modelHeader(model) + cells(pairs, i) +
            '</tr>').join("") + '</tbody></table>');
        return;
      }

      summaryRows.push('<tbody' + id + '><tr class="table-group"><th scope="rowgroup" colspan="10">' +
        label + g.n + ' chains</th></tr>' + models.map((model, i) =>
          '<tr>' + modelHeader(model) + cells(scores, i) + '</tr>').join("") + '</tbody>');
      jointRows.push('<tr' + id + '><th scope="row">' + g.bench + '</th><th scope="row">' +
        g.turns + '</th><td>' + chains + '</td>' + cells(pairs, 0) + cells(pairs, 1) + '</tr>');
    });

    if (compact) return { summary: summaryRows.join(""), joint: jointRows.join("") };

    const headings = cols => cols.map(label => '<th colspan="3" scope="colgroup">' + label + '</th>').join("");
    const summary = '<table class="paper-table rv-wide rv-main-table" aria-labelledby="summary-title">' +
      '<thead><tr><th scope="col" rowspan="2">Model</th>' +
      headings(["Editing performance", "Final-turn quality", "Change from turn 1"]) +
      '</tr><tr>' + performance.map(label => metricHeader(label)).join("") +
      quality.map(key => metricHeader(shortLabels[key])).join("") + deltaHeads + '</tr></thead>' +
      summaryRows.join("") + '</table>';
    const joint = '<table class="paper-table rv-wide joint-table" aria-labelledby="joint-title" aria-describedby="joint-context">' +
      '<thead><tr><th scope="col" rowspan="2">Benchmark</th><th scope="col" rowspan="2">Turns</th>' +
      '<th scope="col" rowspan="2">Chains</th>' + headings(jointModels) + '</tr><tr>' +
      deltaHeads + deltaHeads + '</tr></thead><tbody>' + jointRows.join("") + '</tbody></table>';
    return { summary, joint };
  }

  // Keep the controls, charts, and both tables inside one sticky boundary.
  root.insertAdjacentHTML("afterbegin", [
    '<div class="rv-controls">',
    control("bench", "Evaluation set", benches),
    control("mode", "Editing protocol", modes),
    '</div><div class="rv-surface">',
    '<div class="rv-info"><div class="rv-sample" aria-live="polite"></div>',
    '<div class="rv-legend">' + models.map((name, i) =>
      '<span>' + swatch(i) + name + '</span>').join("") + '</div></div>',
    '<div class="rv-metric-picker" role="group" aria-label="Chart metric">',
    [...editMetrics, ...keepMetrics].map(key => '<button type="button" data-metric="' + key +
      '" aria-controls="rv-plots" title="' + metrics[key][0] + '">' + shortLabels[key] + '</button>').join(""),
    '</div><div id="rv-plots" class="rv-plots"></div>',
    '<div class="rv-reader"><label for="rv-turn">Turn <span class="rv-current"></span></label>',
    '<input type="range" min="0" step="1" id="rv-turn" aria-label="Inspect edit turn">',
    '<span class="rv-limit"></span></div>',
    '<p class="rv-note"></p>',
    '<section id="key-findings" aria-labelledby="findings-title">',
    '<h3 id="findings-title">Key findings</h3>',
    '<p id="findings-text" aria-live="polite" aria-atomic="true"></p></section>',
    '<section class="table-section" id="summary-statistics" aria-labelledby="summary-title">',
    '<h3 id="summary-title">Summary statistics</h3>',
    '<p class="table-context" id="summary-context" aria-live="polite"></p>',
    '<div class="rv-summary"></div><p class="table-note" id="summary-note"></p></section></div>',
  ].join(""));
  const plots = $(".rv-plots");
  const range = $("#rv-turn");
  const picker = $(".rv-metric-picker");

  let tableLayout;
  function updateTables() {
    const keep = protocol() === "keep";
    const compact = root.clientWidth < 800;
    const layout = keep ? "keep" : group.bench + (compact ? "-stacked" : "-wide");
    $("#joint-success").hidden = keep;
    $("#summary-title").textContent = keep ? "Keep fidelity" : "Summary statistics";
    if (keep) {
      $("#summary-context").textContent = group.bench + " · " + group.turns +
        " Keep turns · " + group.n + " source clips";
      $(".rv-summary").innerHTML = '<table class="paper-table rv-transposed" aria-labelledby="summary-title summary-context">' +
        '<thead><tr><th scope="col">Metric</th>' + modelHeads + '</tr></thead><tbody>' +
        keepMetrics.map(key => '<tr>' + metricHeader(shortLabels[key], "row", key) +
          scoreCells(key, group[key].map(series => series[group.turns])).join("") + '</tr>').join("") +
        '</tbody></table>';
      $("#summary-note").textContent =
        "Turn 10 relative to turn 0. Higher ΔMS-SSIM and lower log-Mel L1 indicate better preservation.";
    } else {
      if (layout !== tableLayout) {
        const tables = normalTables(compact, group.bench);
        $(".rv-summary").innerHTML = tables.summary;
        $(".rv-joint").innerHTML = tables.joint;
        const isH3 = group.bench === "MTVEdit-Bench-H3";
        $("#summary-context").textContent = isH3
          ? "All 200 local visual editing chains from MTVEdit-Bench-H3, grouped by chain length."
          : "The 20 five-second local visual editing chains from MTVEdit-Bench, grouped by chain length.";
        $("#joint-finding").textContent = isH3
          ? "MTVEdit outperforms H3–Pika on all 29 ten-turn chains in ΔVQR and ΔPQ, and on 23 of them in ΔTQ."
          : "The small sample sizes (5 chains at five turns and 3 at ten turns) limit this comparison to descriptive results.";
        $("#summary-note").textContent =
          "Average success covers all scheduled edits. Final success covers the last turn. ATSR is the share of chains that pass every edit. Each Δ is the mean change from turn 1 to the final turn. Bold marks the highest scores, including ties.";
      }
      const selected = data.normal.indexOf(group);
      root.querySelectorAll("[data-cohort]").forEach(el => {
        el.classList.toggle("rv-current-group", Number(el.dataset.cohort) === selected);
      });
    }
    tableLayout = layout;
  }

  // Use the same y limits as the paper for both chain lengths within each benchmark.
  function draw(panel, key) {
    const [title, , primary, companion] = metrics[key];
    const ticks = selection.bench && companion ? companion : primary;
    const width = panel.clientWidth;
    const height = Math.round(Math.max(158, Math.min(228, width * 0.65)));
    const left = Math.max(...ticks.map(t => String(t).length)) * 6.5 + 10;
    const right = width - 10, top = 11, bottom = height - 25;
    const start = key === "success" ? 1 : 0;
    const x = t => left + (t - start) * (right - left) / (group.turns - start);
    const y = value => bottom - (value - ticks[0]) * (bottom - top) / (ticks[ticks.length - 1] - ticks[0]);
    const grid = ticks.map(t =>
      '<path d="M' + left + ' ' + y(t) + 'H' + right + '" stroke="#e5e8ef"/>' +
      '<text x="' + (left - 8) + '" y="' + (y(t) + 4) + '" text-anchor="end">' +
      String(t).replace("-", "−") + (key === "success" ? "%" : "") + '</text>').join("");
    const labels = group[key][0].map((_, i) =>
      '<text class="rv-x" x="' + x(start + i) + '" y="' + (height - 5) +
      '" text-anchor="middle">' + (start + i) + '</text>').join("");
    const lines = group[key].map((series, i) =>
      '<polyline class="rv-m' + i + '" points="' +
      series.map((v, j) => x(start + j) + ',' + y(v)).join(" ") +
      '" stroke="currentColor" stroke-width="' + (i === 2 ? 2.6 : 2.1) +
      '" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-dasharray="' + dashes[i] + '"/>').join("");
    const dots = models.map((_, i) =>
      '<circle class="rv-m' + i + '" r="3.7" stroke="white" stroke-width="1.4" fill="currentColor"/>').join("");
    const values = models.map((name, i) =>
      '<span class="rv-m' + i + '" title="' + name + '"></span>').join("");
    panel.innerHTML = '<div class="rv-label">' + title + ' ' + direction(key) + '</div>' +
      '<svg class="rv-plot" width="' + width + '" height="' + height + '" aria-hidden="true">' +
      grid + labels + lines + '<g class="rv-marks"><path d="M0 ' + top + 'V' + bottom +
      '" stroke="#8f9ab3" stroke-dasharray="3 3"/>' + dots + '</g></svg>' +
      '<div class="rv-values" aria-hidden="true">' + values + '</div>';
    const svg = panel.querySelector(".rv-plot");
    function inspect(event) {
      const offset = event.clientX - svg.getBoundingClientRect().left;
      const progress = Math.min(1, Math.max(0, (offset - left) / (right - left)));
      read(start + Math.round(progress * (group.turns - start)));
    }
    svg.addEventListener("pointerdown", inspect);
    svg.addEventListener("pointermove", inspect);
    const marks = svg.querySelector(".rv-marks");
    const circles = svg.querySelectorAll("circle");
    const ticksX = svg.querySelectorAll(".rv-x");
    const outputs = panel.querySelectorAll(".rv-values span");
    return turn => {
      const idx = turn - start;
      marks.style.display = idx < 0 ? "none" : "";
      marks.setAttribute("transform", "translate(" + x(turn) + ",0)");
      ticksX.forEach((el, i) => el.classList.toggle("rv-selected", i === idx));
      const text = models.map((name, i) => {
        const value = group[key][i][idx];
        circles[i].setAttribute("cy", y(value ?? 0));
        outputs[i].textContent = score(key, value);
        return name + " " + outputs[i].textContent;
      });
      return title + " " + (idx < 0 ? "not applicable" : text.join(", "));
    };
  }

  function read(t) {
    range.value = t;
    range.style.setProperty("--rv-pos", (100 * t / group.turns) + "%");
    $(".rv-current").textContent = t;
    const readings = charts.map(update => update(t));
    range.setAttribute("aria-valuetext", "Turn " + t + ". " + readings.join(". "));
  }

  function drawAll() {
    const selected = activeMetric[protocol()];
    for (const button of picker.children) {
      button.hidden = !keys.includes(button.dataset.metric);
      button.setAttribute("aria-pressed", button.dataset.metric === selected);
    }
    const visible = picker.offsetWidth ? [selected] : keys;
    plots.innerHTML = visible.map(() => '<div class="rv-chart"></div>').join("");
    charts = visible.map((key, i) => draw(plots.children[i], key));
    read(Number(range.value));
  }

  function render() {
    const keep = selection.mode === 2;
    const bench = benches[selection.bench];
    const turns = selection.mode === 0 ? 5 : 10;
    group = (keep ? data.keep : data.normal).find(g => g.bench === bench && g.turns === turns);
    keys = keep ? keepMetrics : editMetrics;
    document.getElementById("edit-lead").hidden = keep;
    document.getElementById("keep-lead").hidden = !keep;
    $("#findings-text").textContent = keyFindings(group, keep);
    root.querySelectorAll("[data-rv-field]").forEach(button => {
      button.setAttribute("aria-pressed", selection[button.dataset.rvField] === Number(button.dataset.rvIndex));
    });
    const total = data.normal.filter(g => g.bench === bench).reduce((sum, g) => sum + g.n, 0);
    $(".rv-sample").textContent = keep ?
      group.n + " source clips · 10 Keep turns each" :
      group.n + " of " + total + " local chains" + (selection.bench ? "" : " (5 s)") +
      " · " + group.n * turns + " edits per model";
    $(".rv-note").textContent = keep ?
      "Both metrics compare each output with the decoded turn-0 reference before MP4 export. Values closer to zero indicate less drift." :
      "Turn 0 is the source. Editing success starts at turn 1. Blue markers in both tables indicate the plotted chain length.";
    plots.classList.toggle("rv-keep", keep);
    range.max = turns;
    range.value = turns;
    $(".rv-limit").textContent = turns;
    drawAll();
    updateTables();
  }

  picker.addEventListener("click", event => {
    const key = event.target.dataset.metric;
    if (!keys.includes(key) || key === activeMetric[protocol()]) return;
    activeMetric[protocol()] = key;
    drawAll();
  });
  root.querySelectorAll("[data-rv-field]").forEach(button => {
    button.addEventListener("click", () => {
      selection[button.dataset.rvField] = Number(button.dataset.rvIndex);
      render();
    });
  });
  range.addEventListener("input", () => read(Number(range.value)));
  render();
  let lastWidth = plots.clientWidth;
  new ResizeObserver(() => {
    if (plots.clientWidth === lastWidth) return;
    lastWidth = plots.clientWidth;
    drawAll();
    updateTables();
  }).observe(plots);
})();
