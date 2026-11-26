// app.js — Interaction layer for Brazil in Numbers.
// Handles: active nav link, sortable tables, region filter, live search,
// tab switching on the economy page, and chart mounting on every page.
// All controls are wired with plain DOM events; nothing depends on the network.
"use strict";

(function () {
  const D = window.BRAZIL;

  function byId(id) { return document.getElementById(id); }

  function fmtNum(v, digits) {
    return Number(v).toLocaleString("en-US", {
      minimumFractionDigits: digits == null ? 0 : digits,
      maximumFractionDigits: digits == null ? 1 : digits,
    });
  }

  // ---- Navigation: mark the current page's link as active. ----
  function initNav() {
    const here = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".site-nav a").forEach((a) => {
      if (a.getAttribute("href") === here) a.classList.add("active");
    });
  }

  // ---- KPI cards: render from BRAZIL.kpis into #kpi-grid. ----
  function renderKpis(ids) {
    const grid = byId("kpi-grid");
    if (!grid || !D) return;
    const list = ids ? D.kpis.filter((k) => ids.includes(k.id)) : D.kpis;
    grid.innerHTML = list.map((k) => `
      <article class="kpi">
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-value">${fmtNum(k.value, k.id === "gdp" ? 2 : k.value % 1 ? 1 : 0)}<span class="kpi-unit"> ${k.unit}</span></div>
        <div class="kpi-meta">${k.year} · ${k.source}</div>
        <div class="kpi-note">${k.note}</div>
      </article>`).join("");
  }

  // ---- Sortable tables: click a <th data-sort> to sort that column. ----
  function makeSortable(table) {
    if (!table) return;
    const headers = table.querySelectorAll("th[data-sort]");
    headers.forEach((th) => {
      th.setAttribute("tabindex", "0");
      th.setAttribute("role", "button");
      th.title = "Click to sort";
      const sort = () => {
        const key = th.dataset.sort;
        const numeric = th.dataset.numeric === "1";
        const tbody = table.querySelector("tbody");
        const rows = Array.from(tbody.querySelectorAll("tr"));
        const dir = th.dataset.dir === "asc" ? -1 : 1;
        headers.forEach((h) => { h.dataset.dir = ""; h.classList.remove("sorted"); });
        th.dataset.dir = dir === 1 ? "asc" : "desc";
        th.classList.add("sorted");
        rows.sort((a, b) => {
          const av = a.dataset[key] || a.cells[th.cellIndex].textContent.trim();
          const bv = b.dataset[key] || b.cells[th.cellIndex].textContent.trim();
          const cmp = numeric ? Number(av) - Number(bv) : String(av).localeCompare(String(bv));
          return cmp * dir;
        });
        rows.forEach((r) => tbody.appendChild(r));
      };
      th.addEventListener("click", sort);
      th.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sort(); } });
    });
  }

  // ---- States table: build rows from data, with region filter + search. ----
  function renderStatesTable() {
    const tbody = byId("states-body");
    if (!tbody || !D) return;
    tbody.innerHTML = D.states.map((s) => `
      <tr data-region="${s.region}" data-name="${s.name.toLowerCase()}">
        <td>${s.name} <span class="abbr">${s.abbr}</span></td>
        <td>${s.region}</td>
        <td>${s.capital}</td>
        <td data-pop="${s.pop}">${fmtNum(s.pop, 1)}</td>
        <td data-area="${s.area}">${fmtNum(s.area)}</td>
        <td data-density="${s.density}">${fmtNum(s.density)}</td>
      </tr>`).join("");
    makeSortable(byId("states-table"));
  }

  function initStatesFilter() {
    const select = byId("region-filter");
    const search = byId("state-search");
    if (!select && !search) return;
    const apply = () => {
      const region = select ? select.value : "All";
      const q = search ? search.value.trim().toLowerCase() : "";
      document.querySelectorAll("#states-body tr").forEach((tr) => {
        const okRegion = region === "All" || tr.dataset.region === region;
        const okName = !q || tr.dataset.name.includes(q);
        tr.style.display = okRegion && okName ? "" : "none";
      });
      const visible = document.querySelectorAll("#states-body tr:not([style*='none'])").length;
      const count = byId("states-count");
      if (count) count.textContent = `${visible} of ${D.states.length} states shown`;
    };
    if (select) select.addEventListener("change", apply);
    if (search) search.addEventListener("input", apply);
  }

  // ---- Tabs (economy page): switch visible panel. ----
  function initTabs() {
    const tabs = document.querySelectorAll("[data-tab]");
    if (!tabs.length) return;
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        document.querySelectorAll("[data-panel]").forEach((p) => {
          p.hidden = p.dataset.panel !== btn.dataset.tab;
        });
      });
    });
  }

  // ---- Charts: mount every [data-chart] block on the page. ----
  function mountCharts() {
    if (!window.Chart || !D) return;
    document.querySelectorAll("[data-chart]").forEach((box) => {
      const kind = box.dataset.chart;
      try {
        if (kind === "population") {
          Chart.lineChart(box, D.populationSeries, {
            title: "Brazil population 2000–2024, millions",
            format: (v) => fmtNum(v, 0) + "M", showValues: false,
          });
        } else if (kind === "gdp") {
          Chart.lineChart(box, D.gdpSeries, {
            title: "Brazil GDP 2010–2024, trillion US dollars",
            format: (v) => "$" + fmtNum(v, 2) + "T", color: "#0f766e", showValues: false,
          });
        } else if (kind === "growth") {
          Chart.barChart(box, D.growthSeries.map((d) => ({
            label: String(d.year), value: d.value,
            color: d.value < 0 ? "#b3402e" : "#0e7a4d",
          })), { title: "Real GDP growth 2020–2024, percent", format: (v) => fmtNum(v, 1) + "%" });
        } else if (kind === "deforestation") {
          Chart.barChart(box, D.deforestationSeries.map((d) => ({
            label: String(d.year), value: d.value,
            color: d.year >= 2023 ? "#0e7a4d" : "#b3402e",
          })), { title: "Amazon deforestation 2019–2025, km²", format: (v) => fmtNum(v, 0) });
        } else if (kind === "energy") {
          Chart.donutChart(box, D.energyMix.map((d, i) => ({
            label: d.source, value: d.share,
            color: ["#0e7a4d", "#2fa36b", "#d9930d", "#8a6d1d", "#5a6b60", "#3d4a42", "#7a4a8a", "#b9c4bb"][i],
          })), { title: "Electricity mix 2024", center: "88.2%", centerSub: "renewable" });
        } else if (kind === "exports") {
          Chart.hbarChart(box, D.exports.map((d) => ({ label: d.product, value: d.value })),
            { title: "Top exports 2024, US$ billion", format: (v) => "$" + fmtNum(v, 1) + "bn" });
        } else if (kind === "destinations") {
          Chart.hbarChart(box, D.exportDestinations.map((d) => ({ label: d.country, value: d.value })),
            { title: "Export destinations 2024, US$ billion", format: (v) => "$" + fmtNum(v, 1) + "bn", color: "#0f766e" });
        } else if (kind === "regions") {
          Chart.hbarChart(box, D.regions.map((d) => ({ label: d.name, value: d.popShare })),
            { title: "Population share by region, %", format: (v) => fmtNum(v, 1) + "%", color: "#d9930d" });
        }
      } catch (err) {
        box.innerHTML = "<p class='chart-error'>Chart unavailable.</p>";
      }
    });
  }

  // ---- Energy legend (donut labels). ----
  function renderEnergyLegend() {
    const list = byId("energy-legend");
    if (!list || !D) return;
    const colors = ["#0e7a4d", "#2fa36b", "#d9930d", "#8a6d1d", "#5a6b60", "#3d4a42", "#7a4a8a", "#b9c4bb"];
    list.innerHTML = D.energyMix.map((d, i) => `
      <li><span class="swatch" style="background:${colors[i]}"></span>
      ${d.source} — <strong>${fmtNum(d.share, 1)}%</strong>${d.renewable ? " · renewable" : ""}</li>`).join("");
  }

  // ---- Sources list on the Data page. ----
  function renderSources() {
    const list = byId("sources-list");
    if (!list || !D) return;
    list.innerHTML = D.SOURCES.map((s) => `
      <li><strong>${s.org}</strong> (${s.year})<br>${s.what}<br>
      <a href="${s.url}" target="_blank" rel="noopener">${s.url}</a></li>`).join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    renderKpis();
    renderStatesTable();
    initStatesFilter();
    initTabs();
    mountCharts();
    renderEnergyLegend();
    renderSources();
    makeSortable(byId("crops-table"));
    makeSortable(byId("exports-table"));
  });
})();
