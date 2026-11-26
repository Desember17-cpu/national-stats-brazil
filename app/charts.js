// charts.js — Small dependency-free SVG chart builders for Brazil in Numbers.
// Every function takes a container element and plain data, and renders an
// inline <svg> with <title> for accessibility. No libraries, no network.
"use strict";

const Chart = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#14352a";
  const GREEN = "#0e7a4d";
  const AMBER = "#d9930d";
  const TEAL = "#0f766e";
  const LIGHT = "#dcefe4";
  const GRID = "#e3e8e2";

  function el(tag, attrs, text) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }

  function fmt(v) {
    return Number(v).toLocaleString("en-US", { maximumFractionDigits: 1 });
  }

  function svgRoot(viewW, viewH, title) {
    const s = el("svg", {
      viewBox: `0 0 ${viewW} ${viewH}`,
      role: "img",
      "aria-label": title,
      preserveAspectRatio: "xMidYMid meet",
    });
    s.appendChild(el("title", {}, title));
    return s;
  }

  function axes(svg, x0, y0, x1, y1, yTicks) {
    for (const t of yTicks) {
      svg.appendChild(el("line", { x1: x0, y1: t.y, x2: x1, y2: t.y, stroke: GRID, "stroke-width": 1 }));
      svg.appendChild(el("text", { x: x0 - 8, y: t.y + 4, "text-anchor": "end",
        "font-size": 11, fill: "#5a6b60" }, t.label));
    }
    svg.appendChild(el("line", { x1: x0, y1: y1, x2: x1, y2: y1, stroke: "#b9c4bb", "stroke-width": 1 }));
  }

  // Line chart: series = [{year, value}], valueLabel formats the y axis.
  function lineChart(container, series, opts) {
    const W = 640, H = 300, pad = { l: 56, r: 16, t: 18, b: 34 };
    const svg = svgRoot(W, H, opts.title || "Line chart");
    const vals = series.map((d) => d.value);
    const min = Math.min(...vals), max = Math.max(...vals);
    const lo = Math.min(0, min - (max - min) * 0.15);
    const hi = max + (max - min) * 0.1;
    const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
    const x = (i) => pad.l + (i / (series.length - 1)) * iw;
    const y = (v) => pad.t + (1 - (v - lo) / (hi - lo)) * ih;
    const ticks = [0, 0.5, 1].map((f) => {
      const v = lo + f * (hi - lo);
      return { y: y(v), label: opts.format ? opts.format(v) : fmt(v) };
    });
    axes(svg, pad.l, pad.t, W - pad.r, pad.t + ih, ticks);
    const area = series.map((d, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(" ");
    svg.appendChild(el("path", { d: `${area} L${x(series.length - 1).toFixed(1)},${(pad.t + ih).toFixed(1)} L${x(0).toFixed(1)},${(pad.t + ih).toFixed(1)} Z`,
      fill: (opts.fill || GREEN), opacity: 0.12, stroke: "none" }));
    svg.appendChild(el("path", { d: area, fill: "none", stroke: opts.color || GREEN,
      "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round" }));
    series.forEach((d, i) => {
      svg.appendChild(el("circle", { cx: x(i), cy: y(d.value), r: 4,
        fill: "#fff", stroke: opts.color || GREEN, "stroke-width": 2.5 }));
      svg.appendChild(el("text", { x: x(i), y: H - 12, "text-anchor": "middle",
        "font-size": 11, fill: "#5a6b60" }, String(d.year)));
      if (opts.showValues) {
        svg.appendChild(el("text", { x: x(i), y: y(d.value) - 10, "text-anchor": "middle",
          "font-size": 11, "font-weight": 700, fill: INK },
          opts.format ? opts.format(d.value) : fmt(d.value)));
      }
    });
    container.innerHTML = "";
    container.appendChild(svg);
  }

  // Vertical bar chart: series = [{label, value}].
  function barChart(container, series, opts) {
    const W = 640, H = 300, pad = { l: 56, r: 16, t: 18, b: 34 };
    const svg = svgRoot(W, H, opts.title || "Bar chart");
    const max = Math.max(...series.map((d) => d.value));
    const hi = max * 1.12;
    const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
    const slot = iw / series.length;
    const bw = Math.min(56, slot * 0.62);
    const y = (v) => pad.t + (1 - v / hi) * ih;
    const ticks = [0, 0.5, 1].map((f) => ({ y: y(hi * f), label: opts.format ? opts.format(hi * f) : fmt(hi * f) }));
    axes(svg, pad.l, pad.t, W - pad.r, pad.t + ih, ticks);
    series.forEach((d, i) => {
      const cx = pad.l + slot * i + slot / 2;
      const h = pad.t + ih - y(d.value);
      const color = d.color || (opts.color || GREEN);
      svg.appendChild(el("rect", { x: cx - bw / 2, y: y(d.value), width: bw, height: Math.max(h, 1),
        rx: 4, fill: color }));
      svg.appendChild(el("text", { x: cx, y: y(d.value) - 7, "text-anchor": "middle",
        "font-size": 12, "font-weight": 700, fill: INK },
        opts.format ? opts.format(d.value) : fmt(d.value)));
      svg.appendChild(el("text", { x: cx, y: H - 12, "text-anchor": "middle",
        "font-size": 11, fill: "#5a6b60" }, d.label));
    });
    container.innerHTML = "";
    container.appendChild(svg);
  }

  // Horizontal bar chart with labels on the left.
  function hbarChart(container, series, opts) {
    const rowH = 34, W = 640, H = rowH * series.length + 16;
    const svg = svgRoot(W, H, opts.title || "Horizontal bar chart");
    const max = Math.max(...series.map((d) => d.value));
    series.forEach((d, i) => {
      const y = 8 + i * rowH;
      const w = (d.value / max) * (W - 210);
      svg.appendChild(el("text", { x: 4, y: y + 15, "font-size": 12, fill: INK }, d.label));
      svg.appendChild(el("rect", { x: 150, y: y, width: Math.max(w, 2), height: 20,
        rx: 4, fill: d.color || (opts.color || GREEN) }));
      svg.appendChild(el("text", { x: 156 + Math.max(w, 2), y: y + 15,
        "font-size": 12, "font-weight": 700, fill: INK },
        opts.format ? opts.format(d.value) : fmt(d.value)));
    });
    container.innerHTML = "";
    container.appendChild(svg);
  }

  // Donut chart: series = [{label, value, color}]. Centre text shown in middle.
  function donutChart(container, series, opts) {
    const W = 300, H = 300, cx = 150, cy = 150, r = 105, thick = 42;
    const svg = svgRoot(W, H, opts.title || "Donut chart");
    const total = series.reduce((a, d) => a + d.value, 0);
    let angle = -Math.PI / 2;
    series.forEach((d) => {
      const frac = d.value / total;
      const a0 = angle, a1 = angle + frac * Math.PI * 2;
      angle = a1;
      const large = frac > 0.5 ? 1 : 0;
      const p = (a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
      const q = (a) => [cx + (r - thick) * Math.cos(a), cy + (r - thick) * Math.sin(a)];
      const [x0, y0] = p(a0), [x1, y1] = p(a1), [x2, y2] = q(a1), [x3, y3] = q(a0);
      svg.appendChild(el("path", {
        d: `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)} A${r - thick},${r - thick} 0 ${large} 0 ${x3.toFixed(1)},${y3.toFixed(1)} Z`,
        fill: d.color || GREEN, stroke: "#fff", "stroke-width": 1.5,
      }));
    });
    svg.appendChild(el("text", { x: cx, y: cy - 4, "text-anchor": "middle",
      "font-size": 26, "font-weight": 800, fill: INK }, opts.center || ""));
    svg.appendChild(el("text", { x: cx, y: cy + 20, "text-anchor": "middle",
      "font-size": 12, fill: "#5a6b60" }, opts.centerSub || ""));
    container.innerHTML = "";
    container.appendChild(svg);
  }

  return { lineChart, barChart, hbarChart, donutChart, fmt };
})();

if (typeof window !== "undefined") window.Chart = Chart;
