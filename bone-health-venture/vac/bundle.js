/* @ds-bundle: {"format": 4, "namespace": "VAC", "components": [{"name": "Badge"}, {"name": "PipMeter"}, {"name": "FilterChips"}, {"name": "Legend"}, {"name": "Tooltip"}, {"name": "ProgressRing"}, {"name": "AppShell"}, {"name": "Pager"}, {"name": "PageHero"}, {"name": "SectionHeader"}, {"name": "Takeaway"}, {"name": "KpiStrip"}, {"name": "KpiStripVisual"}, {"name": "MetricCard"}, {"name": "StatTiles"}, {"name": "CategoryTiles"}, {"name": "BarChartH"}, {"name": "PairedBars"}, {"name": "ColumnChart"}, {"name": "DivergingBars"}, {"name": "BulletThreshold"}, {"name": "DotRangePlot"}, {"name": "FunnelBars"}, {"name": "Waffle"}, {"name": "ProportionBar"}, {"name": "ComboBarLine"}, {"name": "ProjectionColumns"}, {"name": "TrendLine"}, {"name": "SlopeCard"}, {"name": "RankShift"}, {"name": "Quadrant"}, {"name": "BubbleTimeline"}, {"name": "Butterfly"}, {"name": "Staircase"}, {"name": "HeatMatrix"}, {"name": "DotMatrix"}, {"name": "JourneyGrid"}, {"name": "MeasureLanes"}, {"name": "FlowSteps"}, {"name": "StepCards"}, {"name": "StageChevrons"}, {"name": "BranchFlow"}, {"name": "SystemMap"}, {"name": "FanFlow"}, {"name": "HubSpoke"}, {"name": "DetailPanel"}, {"name": "MilestoneTimeline"}, {"name": "TimelineCards"}, {"name": "RoadmapGrid"}, {"name": "GanttLanes"}, {"name": "HorizonPlan"}, {"name": "InsightCard"}, {"name": "ColumnCard"}, {"name": "ProfileCard"}, {"name": "PersonaCard"}, {"name": "PersonCard"}, {"name": "RankedScorecard"}, {"name": "CriteriaCard"}, {"name": "ComparatorPanel"}, {"name": "ConceptCard"}, {"name": "SignalPanels"}, {"name": "QuoteCard"}, {"name": "DashedCallout"}, {"name": "DataTable"}, {"name": "QuestionAccordion"}, {"name": "AskCard"}, {"name": "ScriptList"}, {"name": "Checklist"}, {"name": "WorksCited"}, {"name": "ProportionalTiles"}, {"name": "MetricTree"}, {"name": "ScenarioCalculator"}, {"name": "WeightedScorer"}, {"name": "PhoneMockup"}, {"name": "RadarChart"}, {"name": "Sankey"}, {"name": "Waterfall"}, {"name": "Donut"}, {"name": "LineChart"}, {"name": "EventLanes"}, {"name": "CompareGrid"}, {"name": "Cycle"}, {"name": "BodyMap"}, {"name": "Venn"}, {"name": "ScatterPlot"}, {"name": "PricingTiers"}, {"name": "DraftCard"}, {"name": "ActivityFeed"}, {"name": "CodePanel"}, {"name": "NoticeBanner"}, {"name": "AgentSpec"}, {"name": "FindingCard"}, {"name": "GuidedIntake"}, {"name": "DotGrid"}, {"name": "FlyerSheet"}, {"name": "OfferPanel"}, {"name": "CtaBand"}, {"name": "FormField"}, {"name": "ChoiceGroup"}, {"name": "ButtonSet"}, {"name": "Tabs"}, {"name": "EmptyState"}, {"name": "Skeleton"}, {"name": "Toast"}, {"name": "Distribution"}, {"name": "TileMap"}, {"name": "TierList"}, {"name": "Treemap"}, {"name": "TreeDiagram"}, {"name": "NetworkGraph"}, {"name": "Swimlane"}, {"name": "KanbanBoard"}, {"name": "Footnotes"}, {"name": "Contents"}, {"name": "KeyResults"}, {"name": "ConfirmDialog"}, {"name": "ChartCard"}, {"name": "AssetCard"}, {"name": "RecordList"}, {"name": "Glossary"}, {"name": "SmallMultiples"}, {"name": "Mosaic"}, {"name": "WeekView"}, {"name": "BeforeAfter"}, {"name": "ScreenFrame"}, {"name": "DivergingStacked"}, {"name": "SequenceDiagram"}, {"name": "ValueStreamMap"}, {"name": "StateFlow"}, {"name": "Fishbone"}, {"name": "CapabilityMap"}, {"name": "MarketMap"}]} */
/* Visual Asset Catalogue (VAC) — one classic script, no dependencies.
   Every renderer: VAC.Name(target, props) → mounts into target (an Element or a CSS selector) and returns the root element.
   Layout: CORE (shared helpers, also on VAC._) first, then one section per asset in catalogue order. Each section is headed with
   the asset's ID, version and layers, and ends in exactly one VAC.<Asset>. An asset with several modes is built with layers():
   the default renderer plus {when, render} entries. To upgrade an asset, add a layer in its own section; never wrap it from elsewhere.
   Colours: pass a token name ('accent', 'series-3', 'warn') or any CSS colour. Text fields accept simple inline HTML (<b>, <i>, <small>). */
(function () {
  'use strict';

  /* =====================================================================
     CORE: shared helpers. Every asset section below uses these.
     ===================================================================== */

  var V = {};
  var SVGNS = 'http://www.w3.org/2000/svg';
  /* ---------- core helpers ---------- */
  function c(x) { if (!x) return 'var(--accent)'; return /^(#|rgb|hsl|var\(|oklch|color)/.test(x) ? x : 'var(--' + x + ')'; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function el(t) { return typeof t === 'string' ? document.querySelector(t) : t; }
  function mount(target, html, cls) {
    var t = el(target); t.classList.add('vac'); if (cls) cls.split(' ').forEach(function (k) { t.classList.add(k); });
    t.innerHTML = html; return t;
  }
  function fmt(v, o) {
    o = o || {}; var p = o.prefix || '', s = o.suffix || '', d = o.decimals;
    if (o.compact) { var a = Math.abs(v); if (a >= 1e9) return p + (v / 1e9).toFixed(d == null ? 1 : d).replace(/\.0$/, '') + 'bn' + s; if (a >= 1e6) return p + (v / 1e6).toFixed(d == null ? 1 : d).replace(/\.0$/, '') + 'm' + s; if (a >= 1e3) return p + (v / 1e3).toFixed(d == null ? 1 : d).replace(/\.0$/, '') + 'k' + s; }
    if (v < 0 && p) return '−' + fmt(-v, o);
    var n = d == null ? v : Number(v).toFixed(d); return p + Number(n).toLocaleString('en-US', { maximumFractionDigits: d == null ? 2 : d, minimumFractionDigits: d == null ? 0 : d }) + s;
  }
  function niceMax(m) { if (m <= 0) return 1; var e = Math.pow(10, Math.floor(Math.log10(m))), f = m / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e; }
  /* niceAxis(m): the smallest round axis top that covers m, with 3 to 6 equal steps of 1, 2, 2.5 or 5 x 10^k. Returns {max, n}. */
  function niceAxis(m) { if (m <= 0) return { max: 1, n: 4 }; var e = Math.pow(10, Math.floor(Math.log10(m)) - 1), best = null; [1, 2, 2.5, 5, 10, 20, 25, 50].forEach(function (k) { var st = k * e, n = Math.ceil(m / st - 1e-9); if (n >= 3 && n <= 6 && (!best || st * n < best.max || (st * n === best.max && n < best.n))) best = { max: st * n, n: n }; }); return best || { max: niceMax(m), n: 4 }; }
  function ticks(max, n) { var out = [], st = max / (n || 4); for (var i = 0; i <= (n || 4); i++) out.push(+(st * i).toFixed(6)); return out; }
  var _probe;
  function rgbOf(col) { if (!_probe) { _probe = document.createElement('i'); _probe.style.display = 'none'; document.body.appendChild(_probe); } _probe.style.color = ''; _probe.style.color = c(col); var m = getComputedStyle(_probe).color.match(/[\d.]+/g); return m ? m.slice(0, 3).map(Number) : [0, 0, 0]; }
  function lum(rgb) { return rgb.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (a, v, i) { return a + v * [0.2126, 0.7152, 0.0722][i]; }, 0); }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  /* Text colour for a label sitting on a solid fill: white if it reaches 4.5:1, else whichever of white and ink reads better. */
  function onFill(col) { var rgb = rgbOf(col), w = contrast(rgb, [255, 255, 255]), k = contrast(rgb, [20, 40, 58]); return w >= 4.5 || w >= k ? '#ffffff' : '#14283A'; }
  /* Text colour for a label on a tint (col mixed pct% into paper): whichever of paper and ink reads better on that mix in the current theme. */
  function onMix(col, pct) { var a = rgbOf(col), pp = rgbOf('paper'), k = rgbOf('ink'), m = a.map(function (v, i) { return v * pct / 100 + pp[i] * (1 - pct / 100); }); return contrast(m, pp) >= contrast(m, k) ? 'var(--paper)' : 'var(--ink)'; }
  /* A tint that can carry text: if neither paper nor ink reaches 4.5:1 on col mixed pct% into paper, deepen the tint (or lighten it, for pale colours) until one does. Returns [pct, text colour]. */
  function tint(col, pct) {
    var a = rgbOf(col), pp = rgbOf('paper'), k = rgbOf('ink');
    function best(q) { var m = a.map(function (v, i) { return v * q / 100 + pp[i] * (1 - q / 100); }), cp = contrast(m, pp), ck = contrast(m, k); return cp >= ck ? [cp, 'var(--paper)'] : [ck, 'var(--ink)']; }
    var b = best(pct); if (b[0] >= 4.5) return [pct, b[1]];
    for (var q = pct + 2; q <= 100; q += 2) { b = best(q); if (b[0] >= 4.5) return [q, b[1]]; }
    for (q = pct - 2; q >= 0; q -= 2) { b = best(q); if (b[0] >= 4.5) return [q, b[1]]; }
    return [pct, best(pct)[1]];
  }
  function svgText(inner) { return String(inner).replace(/<title[\s\S]*?<\/title>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim(); }
  /* A chart is one image with a text alternative: the label prop if given, else the chart's own words. */
  function svg(w, h, inner, label, extra) { var alt = label || (function () { var t = svgText(inner); return t ? 'Chart: ' + (t.length > 300 ? t.slice(0, 297).replace(/\s+\S*$/, '') + '…' : t) : 'Chart'; })(); return '<svg class="vac-svg" style="max-width:' + w + 'px" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(alt) + '"' + (extra || '') + '>' + inner + '</svg>'; }
  function txt(x, y, s, cls, a) { return '<text x="' + x + '" y="' + y + '" class="' + (cls || 'ax') + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; }
  function rect(x, y, w, h, fill, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + Math.max(0, w) + '" height="' + Math.max(0, h) + '" style="fill:' + c(fill) + '"' + (extra || '') + '/>'; }
  function wrapLines(s, max) { var w = String(s).split(' '), out = [], cur = ''; w.forEach(function (x) { if ((cur + ' ' + x).trim().length > max && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) out.push(cur); return out; }
  function hatchDef(id, col) { return '<defs><pattern id="' + id + '" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" style="fill:' + c(col) + ';opacity:.18"/><rect width="3" height="6" style="fill:' + c(col) + ';opacity:.7"/></pattern></defs>'; }
  var uid = 0;
  function nid(p) { uid += 1; return (p || 'v') + uid; }
  /* ---------- shared tooltip ---------- */
  var tipEl;
  function tip(e, html) {
    if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'vac-tip'; tipEl.setAttribute('role', 'tooltip'); document.body.appendChild(tipEl); }
    if (!html) { tipEl.classList.remove('on'); return; }
    tipEl.innerHTML = html; tipEl.classList.add('on');
    var r = tipEl.getBoundingClientRect(), x = e.clientX + 14, y = e.clientY + 14;
    if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 14; if (y + r.height > innerHeight - 8) y = e.clientY - r.height - 14;
    tipEl.style.left = x + 'px'; tipEl.style.top = y + 'px';
  }
  /* Wire every [data-tip] inside root to the shared tooltip (hover and keyboard focus). */
  function wireTips(root) {
    root.querySelectorAll('[data-tip]').forEach(function (n) {
      if (!n.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT)$/.test(n.tagName)) n.setAttribute('tabindex', '0');
      n.addEventListener('mousemove', function (e) { tip(e, n.getAttribute('data-tip')); });
      n.addEventListener('mouseleave', function () { tip(null); });
      n.addEventListener('focus', function () { var r = n.getBoundingClientRect(); tip({ clientX: r.right, clientY: r.top }, n.getAttribute('data-tip')); });
      n.addEventListener('blur', function () { tip(null); });
    });
  }
  V.util = { c: c, esc: esc, fmt: fmt, niceMax: niceMax, ticks: ticks, onFill: onFill, contrast: contrast, rgbOf: rgbOf, tip: tip, wireTips: wireTips, mount: mount };
  V.onFill = onFill;
  var BADGE = { live: 'ok', 'peer-reviewed': 'ok', reuse: 'ok', reported: 'ok', building: 'warn', 'company-reported': 'warn', replace: 'warn', estimate: 'warn', risk: 'warn', partial: 'accent', adapt: 'accent', 'third-party': 'accent', 'conference': 'model', model: 'model', new: 'model', open: 'open', gap: 'gap' };
  function badge(kind, text) { var k = BADGE[kind] || kind || ''; return '<span class="vac-badge ' + esc(k) + '">' + (text == null ? esc(kind) : text) + '</span>'; }
  V.badge = badge;
  function pips(n, of, opt) { opt = opt || {}; var s = '<span class="vac-pips' + (opt.shape ? ' ' + opt.shape : '') + '"' + (opt.color ? ' style="--pc:' + c(opt.color) + '"' : '') + ' role="img" aria-label="' + n + ' of ' + of + '">'; for (var i = 0; i < of; i++) s += '<i' + (i < n ? ' class="on"' : '') + '></i>'; return s + '</span>'; }
  V.pips = pips;
  function legend(items) { return '<div class="vac-legend">' + items.map(function (i) { return '<span><i class="' + (i.shape || '') + '" style="--sw:' + c(i.color) + '"></i>' + i.text + '</span>'; }).join('') + '</div>'; }
  V.legend = legend;
  function ring(pct, o) {
    o = o || {}; var s = o.size || 64, w = o.stroke || Math.max(5, s / 9), r = (s - w) / 2, C = 2 * Math.PI * r, col = c(o.color || 'accent');
    return '<span class="vac-ring" style="width:' + s + 'px;height:' + s + 'px;--rs:' + (o.fs || Math.round(s / 3.4)) + 'px"><svg width="' + s + '" height="' + s + '" viewBox="0 0 ' + s + ' ' + s + '" aria-hidden="true"><circle cx="' + s / 2 + '" cy="' + s / 2 + '" r="' + r + '" fill="none" style="stroke:var(--line)" stroke-width="' + w + '"/><circle cx="' + s / 2 + '" cy="' + s / 2 + '" r="' + r + '" fill="none" style="stroke:' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-dasharray="' + (C * Math.min(1, pct / 100)).toFixed(2) + ' ' + C.toFixed(2) + '" transform="rotate(-90 ' + s / 2 + ' ' + s / 2 + ')"/></svg>' + (o.label ? '<span class="lbl"><span><b>' + o.label + '</b>' + (o.sub ? '<small>' + o.sub + '</small>' : '') + '</span></span>' : '') + '</span>';
  }
  V.ring = ring;
  V._ = { c: c, esc: esc, el: el, mount: mount, fmt: fmt, niceMax: niceMax, ticks: ticks, onFill: onFill, svg: svg, txt: txt, rect: rect, wrapLines: wrapLines, hatchDef: hatchDef, nid: nid, tip: tip, wireTips: wireTips, badge: badge, pips: pips, legend: legend, ring: ring, SVGNS: SVGNS };
  var I = V._;
  I.onMix = onMix;
  I.tint = tint;
  /* layers(list): one public renderer built from the asset's modes. list[0] is the default renderer.
     Each later entry is {when: function (p), render: function (t, p, older)}, checked newest first;
     the first whose `when` matches renders, and `older` runs the entries below it (some modes build on the default). */
  function layers(list) {
    function run(i, t, p) {
      for (; i > 0; i--) if (list[i].when(p)) return list[i].render(t, p, olderThan(i));
      return list[0](t, p);
    }
    function olderThan(i) { return function (t, p) { return run(i - 1, t, p); }; }
    return function (t, p) { return run(list.length - 1, t, p); };
  }
  V._.layers = layers;

  /* ---------- shared helpers first added in Twin Health Prep Guide ---------- */
  /* Micro-visuals: small SVG/HTML shapes that sit at the foot of a KPI or metric card. */
  function micro(m, col) {
    col = c(col); var k = m.kind;
    if (k === 'compare') { var mx = Math.max.apply(null, m.values.map(function (v) { return v.v; })); return '<div class="vac-cmp" style="--c:' + col + '">' + m.values.map(function (v, i) { return '<span class="' + (i === 0 ? 'me' : '') + '">' + v.l + '</span><i><b style="width:' + (100 * v.v / mx) + '%;' + (i ? 'background:var(--series-7);opacity:.55' : '') + '"></b></i><em>' + (v.t || v.v) + '</em>'; }).join('') + '</div>'; }
    if (k === 'bars') { var mx2 = Math.max.apply(null, m.values.map(function (v) { return v.v; })); return '<div style="display:grid;gap:4px">' + m.values.map(function (v, i) { return '<i style="display:block;height:7px;border-radius:4px;width:' + (100 * v.v / mx2) + '%;background:' + col + ';opacity:' + (i ? .35 : 1) + '"></i>'; }).join('') + '</div>'; }
    if (k === 'rings') return '<div style="display:flex;gap:16px">' + m.values.map(function (v) { return '<span style="display:flex;gap:6px;align-items:center;font-size:var(--fs-xs, 11px);color:var(--muted)">' + ring(v.v, { size: 26, stroke: 5, color: col }) + '<span><b style="color:var(--ink)">' + v.v + '%</b><br>' + v.l + '</span></span>'; }).join('') + '</div>';
    if (k === 'split') { var tot = m.values.reduce(function (a, v) { return a + v.v; }, 0); return '<div class="vac-segbar" style="--c:' + col + '">' + m.values.map(function (v, i) { return '<i class="' + (i % 2 ? 'alt' : '') + '" style="flex:' + v.v / tot + (i % 2 ? ';--alt:' + I.tint(col, 70)[0] + '%;color:' + I.tint(col, 70)[1] : ';color:' + I.onFill(col)) + '">' + (v.l || '') + '</i>'; }).join('') + (m.range ? '<em style="flex:' + m.range + '"></em>' : '') + '</div>' + (m.caption ? '<div class="vac-mcap" style="margin-top:4px">' + m.caption + '</div>' : ''); }
    if (k === 'units') { var s = '<div class="vac-unit" style="--c:' + col + ';--u:' + (m.size || 8) + 'px;--ur:' + (m.round ? '50%' : '2px') + '" role="img" aria-label="' + esc(m.caption || '') + '">'; for (var i = 0; i < m.n; i++) s += '<i' + (m.on != null && i >= m.on ? ' class="off"' : '') + '></i>'; return s + '</div>' + (m.caption ? '<div class="vac-mcap" style="margin-top:4px">' + m.caption + '</div>' : ''); }
    if (k === 'icons') { var sh = '<svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M9 1 L17 4 V10 C17 15 13 18 9 19 C5 18 1 15 1 10 V4 Z" style="fill:' + col + '"/><path d="M9 6 V14 M5 10 H13" stroke-width="2" stroke-linecap="round" style="stroke:' + I.onFill(col) + '"/></svg>'; return '<div style="display:flex;gap:6px">' + Array(m.n + 1).join(sh) + '</div>' + (m.caption ? '<div class="vac-mcap" style="margin-top:4px">' + m.caption + '</div>' : ''); }
    if (k === 'seal') return '<div style="display:flex;gap:12px;align-items:center"><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><path d="M17 2 l4 3.5 5-.8 1.7 4.8 4.6 2.2-1 5 2.7 4.3-3.9 3.3.1 5.1-5 .9-2.7 4.3-4.5-2.3-4.6 2.2-2.6-4.4-5-1 .2-5.1-3.8-3.4 2.8-4.3-.9-5 4.6-2.1 1.8-4.8 5 .9z" style="fill:' + col + '"/><path d="M11 17.5l4 4 8-8" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="stroke:' + I.onFill(col) + '"/></svg><ul class="vac-ticks" style="--c:' + col + '">' + m.values.map(function (v) { return '<li>' + v + '</li>'; }).join('') + '</ul></div>';
    if (k === 'timeline') return '<div class="vac-minitl" style="--n:' + m.points.length + ';--c:' + col + '">' + m.points.map(function (pt) { return '<span class="' + (pt.state || '') + '">' + pt.l + (pt.tag ? '<em>' + pt.tag + '</em>' : '') + '</span>'; }).join('') + '</div>';
    if (k === 'spark') { var w = 180, h = 34, vs = m.values, lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs), pts = vs.map(function (v, i) { return (i * (w - 8) / (vs.length - 1) + 4).toFixed(1) + ',' + (h - 4 - (v - lo) / ((hi - lo) || 1) * (h - 8)).toFixed(1); }); return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" height="' + h + '" aria-hidden="true"><polyline points="' + pts.join(' ') + '" fill="none" stroke-width="2.5" stroke-linejoin="round" style="stroke:' + col + '"/><circle cx="' + pts[pts.length - 1].split(',')[0] + '" cy="' + pts[pts.length - 1].split(',')[1] + '" r="3.5" style="fill:' + col + '"/></svg>'; }
    return '';
  }
  V.micro = micro;
  function metricCard(m) {
    var col = c(m.color);
    return '<article class="vac-mcard" style="--c:' + col + '"><div class="hd"><div class="v">' + m.value + (m.unit ? '<small>' + m.unit + '</small>' : '') + '</div>' + (m.ring != null ? ring(m.ring, { size: 30, stroke: 5, color: col }) : '') + '</div><p class="d">' + m.label + '</p>' + (m.micro ? micro(m.micro, m.color) : '') + '<div class="src">' + (m.evidence ? badge(m.evidence, m.evidenceText) : '') + (m.source ? '<span>' + m.source + '</span>' : '') + '</div></article>';
  }
  V.metricCard = metricCard;
  function F(p) { return function (v) { return fmt(v, p.format || {}); }; }
  function labelBlock(x, y, label, sub, maxc) {
    var L = I.wrapLines(label, maxc || 30), s = '';
    L.forEach(function (l, i) { s += txt(x, y + i * 15, l, 'lbl'); });
    if (sub) s += txt(x, y + L.length * 15, sub, 'lbl2');
    return s;
  }
  function chartWrap(t, html, extra) { var r = mount(t, '<div class="vac-chart">' + html + '</div>' + (extra || '')); I.wireTips(r); return r; }
  function box(x, y, w, h, o) {
    var col = c(o.color || 'accent'), fill = o.solid ? col : o.tint ? 'color-mix(in srgb,' + col + ' 14%,var(--paper))' : 'var(--paper)', tc = o.solid ? I.onFill(o.color || 'accent') : 'var(--ink)', mc = o.solid ? tc : 'var(--muted)', s = '';
    s += '<rect class="bx" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" stroke-width="' + (o.thick ? 3 : 2) + '" style="fill:' + fill + ';stroke:' + (o.muted ? 'var(--line)' : col) + '"/>';
    if (o.bar) s += '<rect x="' + x + '" y="' + y + '" width="6" height="' + h + '" rx="3" style="fill:' + col + '"/>';
    s += '<text x="' + (x + (o.bar ? 16 : 12)) + '" y="' + (y + 20) + '" style="font-size:var(--fs-md-plus, 13.5px);font-weight:800;fill:' + tc + '">' + o.title + '</text>';
    I.wrapLines(o.text || '', Math.floor((w - 24) / 6.1)).slice(0, 3).forEach(function (l, k) { s += '<text x="' + (x + (o.bar ? 16 : 12)) + '" y="' + (y + 37 + k * 14) + '" style="font-size:var(--fs-xs-plus, 11.5px);fill:' + mc + '">' + l + '</text>'; });
    if (o.badge) s += '<rect x="' + (x + w - 62) + '" y="' + (y + h - 24) + '" width="52" height="17" rx="8.5" style="fill:var(--panel)"/><text x="' + (x + w - 36) + '" y="' + (y + h - 12) + '" text-anchor="middle" style="font-size:var(--fs-2xs, 10.5px);font-weight:800;letter-spacing:.05em;fill:var(--ink)">' + o.badge + '</text>';
    return s;
  }
  function arrowDefs(id) { return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--muted)"/></marker></defs>'; }
  /* ---------- DetailPanel ----------
     props: {title, badge:{kind,text}, meta, color, cols:[{h, p}], foot} */
  function panel(p) { return '<div class="vac-panel" style="--c:' + c(p.color || 'accent') + '"><div class="hd"><h4>' + p.title + '</h4>' + (p.badge ? badge(p.badge.kind, p.badge.text) : '') + (p.meta ? '<span>' + p.meta + '</span>' : '') + '</div><div class="cols" style="--n:' + p.cols.length + '">' + p.cols.map(function (k) { return '<div><h6>' + k.h + '</h6><p>' + k.p + '</p></div>'; }).join('') + '</div>' + (p.foot ? '<p class="foot">' + p.foot + '</p>' : '') + '</div>'; }
  V.panel = panel;
  function grid(n, inner, g) { return '<div class="vac-grid" style="--n:' + n + (g ? ';--g:' + g : '') + '">' + inner + '</div>'; }
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }

  /* ---------- shared helpers first added in build 2–3 (Physitrack Prep Guide, OrthoPath prototype) ---------- */
  function F_b5(p, k) { return function (v) { return fmt(v, (k ? p[k] : p.format) || {}); }; }
  function halo(x, y, s, st, a) { return '<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round;' + (st || '') + '">' + s + '</text>'; }
  function arrowDef(id, col) { return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:' + (col || 'var(--muted)') + '"/></marker></defs>'; }
  /* "View data": every chart can hand its numbers over as a plain table. */
  function viewData(head, rows, summary) { return '<details class="vac-vd"><summary>' + (summary || 'View data') + '</summary><table><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></details>'; }
  function wrap(t, html, extra) { var r = mount(t, '<div class="vac-chart">' + html + '</div>' + (extra || '')); I.wireTips(r); return r; }
  V._.viewData = viewData; V._.niceAxis = niceAxis;

  /* ---------- shared helpers first added in build 4 (Utilization Intelligence prototype) ---------- */
  var SEV = { critical: { t: 'Critical', k: 'crit' }, high: { t: 'High', k: 'high' }, moderate: { t: 'Moderate', k: 'mod' }, low: { t: 'Low', k: 'low' } };
  function sevPill(s) { var o = SEV[s] || SEV.low; return '<span class="vac-sev ' + o.k + '">' + o.t + '</span>'; }
  V._.sevPill = sevPill;

  /* ---------- shared helpers first added in build 5 (Job Lead Tracker) ---------- */
  function chipRow(items, sel, label) { return '<div class="vac-chiprow" role="group" aria-label="' + esc(label || 'Filter') + '">' + items.map(function (k) { return '<button type="button" class="vac-chip" data-f="' + esc(k.id) + '" aria-pressed="' + (k.id === sel) + '">' + (k.color ? '<i style="background:' + c(k.color) + '" aria-hidden="true"></i>' : '') + k.text + (k.count != null ? '<em>' + k.count + '</em>' : '') + '</button>'; }).join('') + '</div>'; }
  function wireChips(root, cb) { root.addEventListener('click', function (e) { var b = e.target.closest('.vac-chip'); if (!b || !root.contains(b)) return; b.parentNode.querySelectorAll('.vac-chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); cb(b.dataset.f); }); }
  V._.chipRow = chipRow;
  V._.wireChips = wireChips;

  /* ---------- shared helpers first added in build 8 (gap fills, round 1) ---------- */
  function uid_b10(p) { return p + Math.random().toString(36).slice(2, 8); }

  /* ---------- shared helpers first added in build 9 (gap fills, round 2) ---------- */
  function strip_b11(h) { return String(h == null ? '' : h).replace(/<[^>]+>/g, ''); }
  function vd(h, r) { return I.viewData ? I.viewData(h, r) : ''; }
  function head_b11(p) { return p.title ? '<h3 class="vac-h3">' + p.title + '</h3>' : ''; }

  /* ---------- shared helpers first added in build 10 (Growth Planning Asset Library) ---------- */
  function head_b12(p) { return p.title ? '<h3 class="vac-h3">' + p.title + '</h3>' : ''; }
  function strip_b12(h) { return String(h == null ? '' : h).replace(/<[^>]+>/g, ''); }

  /* ---------- shared helpers first added in build 11 (ST Product Marketing Hub) ---------- */
  function strip_b13(h) { return String(h == null ? '' : h).replace(/<[^>]+>/g, ''); }
  function uid_b13(p) { return (I.nid ? I.nid(p) : p + Math.random().toString(36).slice(2, 7)); }
  /* shared line icons (24px, stroke = currentColor) */
  var ICON = {
    bars: '<path d="M5 20V11M12 20V5M19 20v-7"/>', grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>', book: '<path d="M5 5.5A2.5 2.5 0 017.5 3H19v16H7.5A2.5 2.5 0 005 21.5z"/><path d="M5 19.5V5.5"/>',
    link: '<path d="M10 14a4 4 0 005.66 0l3-3a4 4 0 00-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 00-5.66 0l-3 3a4 4 0 005.66 5.66l1-1"/>', doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0112 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.5A5 5 0 0121 20"/>', news: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h6M7 13h10M7 16h7"/>',
    compare: '<rect x="3" y="5" width="7" height="14" rx="1.5"/><rect x="14" y="5" width="7" height="14" rx="1.5"/>', dot: '<circle cx="7" cy="12" r="3"/><path d="M12 12h9"/>',
    pin: '<path d="M12 21s-6-5.6-6-11a6 6 0 0112 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>', chart: '<path d="M4 19h16"/><path d="M6 15l4-4 3 3 5-6"/>'
  };
  function icon(n, cls) { return '<svg class="' + (cls || 'vac-ic') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICON[n] || ICON.doc) + '</svg>'; }
  I.icon = icon;
  I.ICONS = Object.keys(ICON);

  /* ---------- shared helpers first added in build 13 (gap fills, round 4) ---------- */
  /* Chart grammar pieces: a title that states the finding with a serif caption under it, and a note line carrying the source. */
  function head_g4(p) { return p.title ? '<h3 class="vac-h3">' + p.title + (p.caption ? '<small>' + p.caption + '</small>' : '') + '</h3>' : ''; }
  function foot_g4(p, extra) { var s = ((extra || '') + (p.note ? ' ' + p.note : '') + (p.source ? ' Source: ' + p.source : '')).trim(); return s ? '<p class="vac-note">' + s + '</p>' : ''; }
  function cell_g5(h) { return esc(strip_g4(h)); }
  function strip_g4(h) { return String(h == null ? '' : h).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&'); }
  /* A fill that can carry text: solid (text by onFill) or a tint of col into paper, deepened by I.tint until paper or ink reaches 4.5:1. */
  function fill_g4(col, pct) { if (pct == null || pct >= 100) return { fill: c(col), text: I.onFill(col) }; var tt = I.tint(col, pct); return { fill: 'color-mix(in srgb,' + c(col) + ' ' + tt[0] + '%,var(--paper))', text: tt[1] }; }
  function svgOpen_g4(W, H, label) { return '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(label) + '">'; }
  function signed_g4(v, f) { f = f || function (x) { return x; }; return (v > 0 ? '+' : v < 0 ? '−' : '') + f(Math.abs(v)); }
  function marker_g4(id, col, open, px) { return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" ' + (px ? 'markerUnits="userSpaceOnUse" markerWidth="' + px + '" markerHeight="' + px + '"' : 'markerWidth="7" markerHeight="7"') + ' orient="auto-start-reverse"><path d="' + (open ? 'M1 1L9 5L1 9' : 'M0 0L10 5L0 10z') + '" style="' + (open ? 'fill:none;stroke-width:1.6;stroke:' : 'fill:') + (col || 'var(--muted)') + '"/></marker>'; }
  /* Text-width estimate for laying out SVG labels (px per character at the given font size). */
  function tw_g4(s, fs) { return strip_g4(s).length * (fs || 12) * 0.56; }
  /* Push labels apart vertically so none sit closer than gap. items: [{y}] (mutated, sorted). */
  function spread_g4(items, gap) { items.sort(function (a, b) { return a.y - b.y; }); for (var i = 1; i < items.length; i++) if (items[i].y - items[i - 1].y < gap) items[i].y = items[i - 1].y + gap; return items; }
  /* ---------- shared helpers first added in build 16 (positioning and sorting, round 6) ---------- */
  /* A small marker for an item: its picture (img), one of the library icons (icon), or its initials, on a tint of its colour. size in px. */
  function mono_g6(it, size, col) {
    var sz = size || 40, cc = it.color || col || 'series-7', f = fill_g4(cc, 18), st = 'width:' + sz + 'px;height:' + sz + 'px;background:' + f.fill + ';color:' + f.text;
    if (it.img) return '<span class="vac-mono img" style="' + st + '"><img src="' + esc(it.img) + '" alt=""></span>';
    if (it.icon) return '<span class="vac-mono" style="' + st + '">' + icon(it.icon) + '</span>';
    var w = strip_g4(it.label).replace(/[^A-Za-z0-9 ]/g, ' ').trim().split(/\s+/), ini = (w[0] || '?').charAt(0) + (w[1] ? w[1].charAt(0) : (w[0] || '').charAt(1) || '');
    return '<span class="vac-mono" style="' + st + ';font-size:' + Math.round(sz * 0.36) + 'px">' + esc(ini.toUpperCase()) + '</span>';
  }
  var Q_G6 = { tl: 0, tr: 1, bl: 2, br: 3 }, Q_ORDER_G6 = ['tl', 'tr', 'bl', 'br'];
  /* The 2x2 frame with arrowed axis labels round it, shared by Quadrant gallery and framework. cells: html per quadrant in tl, tr, bl, br order. */
  function frame_g6(p, cells, cls) {
    var ax = p.axes || {};
    return '<div class="vac-q6 ' + (cls || '') + '"><p class="ya top">↑ ' + esc(ax.yHigh || 'High') + '</p><div class="q6g">' + cells.join('') + '</div><p class="ya bot">' + esc(ax.yLow || 'Low') + ' ↓</p><p class="xa"><span>← ' + esc(ax.xLow || 'Low') + '</span><span>' + esc(ax.xHigh || 'High') + ' →</span></p></div>';
  }
  function qname_g6(p, q) { var cn = p.corners || {}; return cn[q] || { tl: 'Top left', tr: 'Top right', bl: 'Bottom left', br: 'Bottom right' }[q]; }
  /* A tidy axis range around [lo, hi]: about n steps of a 1-2-2.5-5 size. Returns {min, max, ticks}. */
  function niceRange_g4(lo, hi, n) { n = n || 5; if (hi === lo) hi = lo + 1; var st = I.niceMax((hi - lo) / n), a = Math.floor(lo / st) * st, z = Math.ceil(hi / st) * st; return { min: +a.toFixed(8), max: +z.toFixed(8), ticks: Math.round((z - a) / st) }; }

  /* =====================================================================
     ASSETS: one section per asset, in catalogue order. Each ends in exactly one VAC.<Asset>.
     ===================================================================== */

  /* ---------------------------------------------------------------------
     FD-01 Badge · v1 · Foundations
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {groups:[{label, items:[{kind, text}]}]} */
  V.Badge = function (t, p) {
    return mount(t, (p.groups || [{ items: p.items }]).map(function (g) {
      return '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px">' + (g.label ? '<span style="width:120px;font-size:var(--fs-sm, 12px);color:var(--muted)">' + g.label + '</span>' : '') + g.items.map(function (i) { return badge(i.kind, i.text); }).join('') + '</div>';
    }).join(''));
  };

  /* ---------------------------------------------------------------------
     FD-02 PipMeter · v1 · Foundations
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {rows:[{label, value, of, note, color}], shape:'bar'|'sq'|'dot'} */
  V.PipMeter = function (t, p) {
    return mount(t, '<div class="vac-pipline">' + p.rows.map(function (r) { return '<b>' + r.label + '</b>' + pips(r.value, r.of || 5, { shape: r.shape || p.shape, color: r.color }) + '<span>' + (r.note || (r.value + ' of ' + (r.of || 5))) + '</span>'; }).join('') + '</div>');
  };

  /* ---------------------------------------------------------------------
     FD-03 FilterChips · v2 · Foundations
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 4, Utilization Intelligence prototype: variant 'selects' — a page filter bar of labelled selects with a live match line and Reset
           when p.variant === 'selects'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.FilterChips = layers([
    /* props: {groups:[{label?, multi?, items:[{id, text, count?, color?, on?}]}], segmented?:[...], onChange(state)} */
    function (t, p) {
      var html = (p.groups || []).map(function (g, gi) {
        return '<div class="vac-chips" data-g="' + gi + '" role="group" aria-label="' + esc(g.label || 'Filter') + '">' + (g.label ? '<span class="lab">' + g.label + '</span>' : '') + g.items.map(function (i) {
          return '<button type="button" class="vac-chip' + (g.fill ? ' sw' : '') + '" data-id="' + esc(i.id) + '" aria-pressed="' + (!!i.on) + '"' + (i.color ? ' style="--sw:' + c(i.color) + ';--swt:' + onFill(i.color) + '"' : '') + '>' + (i.color && !g.fill ? '<i></i>' : '') + i.text + (i.count != null ? ' <em>' + i.count + '</em>' : '') + '</button>';
        }).join('') + '</div>';
      }).join('<div style="height:10px"></div>');
      if (p.segmented) html += '<div style="height:12px"></div><div class="vac-seg" role="group" aria-label="' + esc(p.segmented.label || 'Mode') + '">' + p.segmented.items.map(function (i) { return '<button type="button" data-id="' + esc(i.id) + '" aria-pressed="' + (!!i.on) + '">' + i.text + '</button>'; }).join('') + '</div>';
      var root = mount(t, html);
      root.querySelectorAll('.vac-chips').forEach(function (grp) {
        var g = p.groups[+grp.dataset.g];
        grp.addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return;
          if (g.multi) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
          else grp.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
          p.onChange && p.onChange(state());
        });
      });
      var seg = root.querySelector('.vac-seg');
      if (seg) seg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; seg.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); p.onChange && p.onChange(state()); });
      function state() { var s = {}; root.querySelectorAll('[aria-pressed="true"]').forEach(function (b) { var k = b.closest('.vac-chips') ? 'g' + b.closest('.vac-chips').dataset.g : 'seg'; (s[k] = s[k] || []).push(b.dataset.id); }); return s; }
      return root;
    },
    /* FD-03 FilterChips v2: variant 'selects' — a page filter bar of labelled selects with a live match line and Reset */
    { when: function (p) { return p.variant === 'selects'; },
      render: function (t, p) {
        var init = {}; p.selects.forEach(function (s) { init[s.id] = s.value || ''; });
        var r = mount(t, '<div class="vac-fsel"><div class="row">' + p.selects.map(function (s) { return '<label class="sel' + (s.wide ? ' wide' : '') + '"><span>' + s.label + '</span><select data-k="' + s.id + '">' + s.options.map(function (o) { var v = typeof o === 'object' ? o : { value: o, text: o }; return '<option value="' + esc(v.value) + '"' + (v.value === init[s.id] ? ' selected' : '') + '>' + v.text + '</option>'; }).join('') + '</select></label>'; }).join('') + (p.reset !== false ? '<button type="button" class="vac-btn" data-reset>Reset</button>' : '') + '</div>' + (p.match ? '<p class="mt" aria-live="polite"></p>' : '') + '</div>');
        function state() { var s = {}; r.querySelectorAll('[data-k]').forEach(function (x) { s[x.dataset.k] = x.value; }); return s; }
        function upd() { var s = state(); r.querySelectorAll('.sel').forEach(function (l) { var x = l.querySelector('select'); l.classList.toggle('on', x.value !== (x.options[0] && x.options[0].value)); }); if (p.match) r.querySelector('.mt').innerHTML = p.match(s); p.onChange && p.onChange(s); }
        r.addEventListener('change', upd);
        var rb = r.querySelector('[data-reset]'); if (rb) rb.addEventListener('click', function () { r.querySelectorAll('[data-k]').forEach(function (x) { x.value = init[x.dataset.k]; }); upd(); });
        upd(); return r;
      } }
  ]);

  /* ---------------------------------------------------------------------
     FD-04 Legend · v1 · Foundations
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {items:[{text, color, shape:'sq'|'hollow'|'dash'|'line'|'hatch'}]} */
  V.Legend = function (t, p) { return mount(t, legend(p.items)); };

  /* ---------------------------------------------------------------------
     FD-05 Tooltip · v1 · Foundations
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {items:[{label, html}]} — renders hover targets wired to the shared tooltip */
  V.Tooltip = function (t, p) {
    var r = mount(t, '<div class="vac-chips">' + p.items.map(function (i) { return '<span class="vac-chip" data-tip="' + esc(i.html) + '">' + i.label + '</span>'; }).join('') + '</div>');
    wireTips(r); return r;
  };

  /* ---------------------------------------------------------------------
     FD-06 ProgressRing · v2 · Foundations
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {items:[{pct, label, sub, color, size}]} | v2 {variant:'score', items:[{pct, value, kicker, band, reason, color, why, onWhy}]} */
  V.ProgressRing = function (t, p) {
    if (p.variant === 'score') {
      var r0 = mount(t, '<div class="vac-score-row" style="--n:' + p.items.length + '">' + p.items.map(function (i, k) { return '<article class="vac-score" style="--c:' + c(i.color || 'accent') + '">' + ring(i.pct, { size: i.size || 64, stroke: 7, color: i.color, label: i.value != null ? i.value : Math.round(i.pct), fs: 20 }) + '<div class="tx">' + (i.kicker ? '<p class="k">' + i.kicker + '</p>' : '') + '<p class="b">' + i.band + '</p>' + (i.reason ? '<p class="r">' + i.reason + '</p>' : '') + '</div>' + (i.why !== false ? '<button type="button" class="why" data-k="' + k + '" aria-label="' + esc('Why ' + (i.kicker || '') + ' is ' + i.band) + '">' + (i.why || 'Why?') + ' →</button>' : '') + '</article>'; }).join('') + '</div>');
      r0.addEventListener('click', function (e) { var b = e.target.closest('.why'); if (b) { var it = p.items[+b.dataset.k]; it.onWhy && it.onWhy(b); } });
      return r0;
    }
    return mount(t, '<div style="display:flex;gap:28px;align-items:center">' + p.items.map(function (i) { return ring(i.pct, i); }).join('') + '</div>');
  };

  /* ---------------------------------------------------------------------
     NL-01 AppShell · v3 · Navigation & layout
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 11, ST Product Marketing Hub: variant 'tabs' (top tab bar) {variant:'tabs', brand:{name, mark?}, title, meta?, tabs:[{id, text}], current?,…
           when p.variant === 'tabs'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.AppShell = layers([
    /* props: {title, crumb:[...], sections:[{n, name, count, open, groups:[{label, links:[{text, current}]}]}], content (html)}
       v2 {variant:'app', brand:{name, tagline}, search, cta, role:{label, options, value}, sections:[{label, links:[{text, count, tone, current}]}], foot, bar:{kicker, text, action}, content, onNav(text)} */
    function (t, p) {
      if (p.variant === 'app') {
        var nav = p.sections.map(function (s) { return '<div class="sec">' + (s.label ? '<p class="lab">' + s.label + '</p>' : '') + (s.role ? '<label class="role"><span>' + p.role.label + '</span><select>' + p.role.options.map(function (o) { return '<option' + (o === p.role.value ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></label>' : '') + s.links.map(function (l) { return '<a href="#"' + (l.current ? ' aria-current="page"' : '') + '><span>' + l.text + '</span>' + (l.count != null ? '<em class="' + (l.tone || '') + '">' + l.count + '</em>' : '') + '</a>'; }).join('') + '</div>'; }).join('');
        var ra = mount(t, '<div class="vac-app"><aside class="side"><div class="br"><b>' + p.brand.name + '</b>' + (p.brand.tagline ? '<small>' + p.brand.tagline + '</small>' : '') + '</div>' + (p.search ? '<input type="search" placeholder="' + esc(p.search) + '" aria-label="' + esc(p.search) + '">' : '') + (p.cta ? '<button type="button" class="cta">▶ ' + p.cta + '</button>' : '') + nav + (p.foot ? '<p class="ft">' + p.foot + '</p>' : '') + '</aside><main class="main">' + (p.bar ? '<div class="bar"><b>' + p.bar.kicker + '</b><span>' + p.bar.text + '</span>' + (p.bar.action ? '<button type="button" class="vac-btn solid">' + p.bar.action + '</button>' : '') + '</div>' : '') + (p.content || '') + '</main></div>');
        ra.querySelector('.side').addEventListener('click', function (e) { var a = e.target.closest('a'); if (!a) return; e.preventDefault(); ra.querySelectorAll('.side a').forEach(function (x) { x.removeAttribute('aria-current'); }); a.setAttribute('aria-current', 'page'); p.onNav && p.onNav(a.querySelector('span').textContent); });
        return ra;
      }
      var side = p.sections.map(function (s) {
        return '<div class="vac-sg' + (s.open ? ' open' : '') + '"><button class="vac-sg-h" type="button" aria-expanded="' + !!s.open + '"><em>' + s.n + '</em><span>' + s.name + '<small>' + s.count + '</small></span><i aria-hidden="true">' + (s.open ? '⌄' : '›') + '</i></button>' +
          (s.open ? s.groups.map(function (g) { var has = g.links.some(function (l) { return l.current; }); return '<div class="vac-sg-l' + (has ? ' has' : '') + '">' + g.label + '</div><nav class="vac-sg-t">' + g.links.map(function (l) { return '<a href="#"' + (l.current ? ' aria-current="page"' : '') + '>' + l.text + '</a>'; }).join('') + '</nav>'; }).join('') : '') + '</div>';
      }).join('');
      var r = mount(t, '<div class="vac-shell"><header class="vac-top"><span class="tog" aria-hidden="true">☰</span><strong>' + p.title + '</strong><div class="vac-crumb">' + p.crumb.map(function (x, i) { return i === p.crumb.length - 1 ? '<b>' + x + '</b>' : x + '<i>›</i>'; }).join('') + '</div><button class="vac-theme" type="button">Dark mode</button></header><div class="vac-body"><aside class="vac-side">' + side + '</aside><main class="vac-main">' + (p.content || '') + '</main></div></div>');
      r.querySelectorAll('.vac-sg-h').forEach(function (b) { b.addEventListener('click', function () { var g = b.parentNode; g.classList.toggle('open'); b.setAttribute('aria-expanded', g.classList.contains('open')); }); });
      var th = r.querySelector('.vac-theme'); th.addEventListener('click', function () { var d = document.documentElement, dark = d.getAttribute('data-theme') === 'dark'; d.setAttribute('data-theme', dark ? 'light' : 'dark'); th.textContent = dark ? 'Dark mode' : 'Light mode'; });
      return r;
    },
    /* ---------- NL-01 AppShell v3: variant 'tabs' (top tab bar) ----------
       {variant:'tabs', brand:{name, mark?}, title, meta?, tabs:[{id, text}], current?, content?:html | {id: html}, onNav?(id)} */
    { when: function (p) { return p.variant === 'tabs'; },
      render: function (t, p) {
        var cur = p.current || p.tabs[0].id, root = I.el(t);
        function body() { return typeof p.content === 'object' && p.content ? (p.content[cur] || '') : (p.content || ''); }
        root.innerHTML = '<div class="vac-tshell"><header><div class="br"><span class="nm">' + (p.brand.mark || '') + p.brand.name + '</span><span class="tt"><b>' + p.title + '</b>' + (p.meta ? '<small>' + p.meta + '</small>' : '') + '</span></div><nav aria-label="' + esc(strip_b13(p.title)) + '"><ul>' + p.tabs.map(function (k) { return '<li><a href="#' + esc(k.id) + '" data-id="' + esc(k.id) + '"' + (k.id === cur ? ' aria-current="page"' : '') + '>' + k.text + '</a></li>'; }).join('') + '</ul></nav></header><main data-main tabindex="-1">' + body() + '</main></div>';
        root.addEventListener('click', function (e) { var a = e.target.closest('nav a'); if (!a) return; e.preventDefault(); cur = a.dataset.id; root.querySelectorAll('nav a').forEach(function (x) { if (x === a) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); }); var m = root.querySelector('[data-main]'); m.innerHTML = body(); m.focus({ preventScroll: true }); p.onNav && p.onNav(cur, m); });
        p.onNav && p.onNav(cur, root.querySelector('[data-main]'));
        return root;
      } }
  ]);

  /* ---------------------------------------------------------------------
     NL-02 Pager · v1 · Navigation & layout
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {prev:{kicker, title, href}, next:{...}} */
  V.Pager = function (t, p) {
    return mount(t, '<nav class="vac-pager" aria-label="Pages">' + (p.prev ? '<a href="' + (p.prev.href || '#') + '"><small>← Previous · ' + p.prev.kicker + '</small><b>' + p.prev.title + '</b></a>' : '<span></span>') + (p.next ? '<a class="nx" href="' + (p.next.href || '#') + '"><small>Next · ' + p.next.kicker + ' →</small><b>' + p.next.title + '</b></a>' : '') + '</nav>');
  };

  /* ---------------------------------------------------------------------
     NL-03 PageHero · v1 · Navigation & layout
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {eyebrow, title, lede} */
  V.PageHero = function (t, p) { return mount(t, '<header class="vac-hero">' + (p.eyebrow ? '<p class="vac-eyebrow">' + p.eyebrow + '</p>' : '') + '<h1>' + p.title + '</h1>' + (p.lede ? '<p class="lede">' + p.lede + '</p>' : '') + '</header>'); };

  /* ---------------------------------------------------------------------
     NL-04 SectionHeader · v1 · Navigation & layout
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {title, sub} for a section, or {level:3, title, caption, note, body(html)} for a block */
  V.SectionHeader = function (t, p) {
    if (p.level === 3) return mount(t, '<h3 class="vac-h3">' + p.title + (p.caption ? '<small>' + p.caption + '</small>' : '') + '</h3>' + (p.body || '') + (p.note ? '<p class="vac-note">' + p.note + '</p>' : ''));
    return mount(t, '<h2 class="vac-h2">' + p.title + '</h2>' + (p.sub ? '<p class="vac-sub">' + p.sub + '</p>' : ''));
  };

  /* ---------------------------------------------------------------------
     NL-05 Takeaway · v1 · Navigation & layout
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {kicker, lead, body} */
  V.Takeaway = function (t, p) { return mount(t, '<aside class="vac-take"><span class="k">' + p.kicker + '</span><b>' + p.lead + '</b> ' + (p.body || '') + '</aside>'); };

  /* ---------------------------------------------------------------------
     NL-06 NoticeBanner · v1 · Navigation & layout
     First logged from Utilization Intelligence prototype.
     --------------------------------------------------------------------- */
  (function () {
    function store(k, v) { try { if (v === undefined) return window.localStorage.getItem(k); window.localStorage.setItem(k, v); } catch (e) { return null; } }
    /* ---------- NL-06 NoticeBanner ----------
       props: {kicker, text, date?, tone?:'info'|'warn', sticky?, clamp?:true, dismissKey?, onDismiss?} */
    V.NoticeBanner = function (t, p) {
      if (p.dismissKey && store(p.dismissKey) === '1') return mount(t, '');
      var id = I.nid ? I.nid('nb') : 'nb' + Math.random().toString(36).slice(2, 7);
      var r = mount(t, '<div class="vac-nb' + (p.tone === 'warn' ? ' warn' : '') + (p.sticky ? ' sticky' : '') + '" role="region" aria-label="' + esc(p.kicker || 'Update') + '"><span class="ic" aria-hidden="true"></span><div class="bd"><p><b>' + (p.kicker || 'Most recent update') + (p.date ? ' · ' + p.date : '') + '</b> <span id="' + id + '" class="tx' + (p.clamp !== false ? ' clamp' : '') + '">' + p.text + '</span></p>' + (p.clamp !== false ? '<button type="button" class="more" aria-expanded="false" aria-controls="' + id + '">Read more</button>' : '') + '</div><button type="button" class="x" aria-label="Dismiss update">Dismiss</button></div>');
      var more = r.querySelector('.more');
      if (more) {
        var tx = r.querySelector('.tx');
        requestAnimationFrame(function () { if (tx.scrollHeight <= tx.clientHeight + 2) more.hidden = true; });
        more.addEventListener('click', function () { var on = more.getAttribute('aria-expanded') !== 'true'; more.setAttribute('aria-expanded', on); tx.classList.toggle('clamp', !on); more.textContent = on ? 'Show less' : 'Read more'; });
      }
      r.querySelector('.x').addEventListener('click', function () { if (p.dismissKey) store(p.dismissKey, '1'); r.innerHTML = ''; p.onDismiss && p.onDismiss(); });
      return r;
    };
  })();

  /* ---------------------------------------------------------------------
     NL-07 Footnotes · v1 · Navigation & layout
     First logged from gap fills, round 2.
     --------------------------------------------------------------------- */
  /* ---------- NL-07 Footnotes ----------
     {paragraphs:[html with {{id}} markers], notes:[{id, text, source?, href?}], title?:'Notes'} — numbered in order of first use; each marker previews its note on hover or focus */
  V.Footnotes = function (t, p) {
    var u = I.nid('fn'), order = [], N = {};
    p.notes.forEach(function (n) { N[n.id] = n; });
    var body = p.paragraphs.map(function (para) { return '<p>' + para.replace(/\{\{([\w-]+)\}\}/g, function (m, id) { if (!N[id]) return ''; if (order.indexOf(id) < 0) order.push(id); var k = order.indexOf(id) + 1, n = N[id]; return '<sup class="fr"><a href="#' + u + '-' + k + '" id="' + u + '-r' + k + '-' + Math.random().toString(36).slice(2, 5) + '" data-tip="' + esc('<b>Note ' + k + '</b>' + n.text + (n.source ? '<br>' + n.source : '')) + '" aria-label="Note ' + k + '">' + k + '</a></sup>'; }) + '</p>'; }).join('');
    var notes = '<h4>' + (p.title || 'Notes') + '</h4><ol>' + order.map(function (id, i) { var n = N[id]; return '<li id="' + u + '-' + (i + 1) + '" tabindex="-1">' + n.text + (n.source ? ' <span class="src">' + (n.href ? '<a href="' + esc(n.href) + '">' + n.source + '</a>' : n.source) + '</span>' : '') + ' <a class="bk" href="#" data-k="' + (i + 1) + '" aria-label="Back to the text for note ' + (i + 1) + '">↩</a></li>'; }).join('') + '</ol>';
    var r = mount(t, '<div class="vac-fnotes"><div class="tx">' + body + '</div><aside class="nt" aria-label="' + esc(p.title || 'Notes') + '">' + notes + '</aside></div>');
    r.addEventListener('click', function (e) {
      var a = e.target.closest('.fr a'); if (a) { e.preventDefault(); var li = r.querySelector(a.getAttribute('href')); li.focus(); li.classList.add('hl'); setTimeout(function () { li.classList.remove('hl'); }, 1600); return; }
      var b = e.target.closest('.bk'); if (b) { e.preventDefault(); var ref = r.querySelector('a[href="#' + u + '-' + b.dataset.k + '"]'); if (ref) ref.focus(); }
    });
    I.wireTips(r); return r;
  };

  /* ---------------------------------------------------------------------
     NL-08 Contents · v2 · Navigation & layout
     First logged from gap fills, round 2. Layers, newest checked first:
       · build 11, ST Product Marketing Hub: variant 'tiles' (icon jump tiles) {variant:'tiles', items:[{id, text, icon?, count?}], scroller?, title?}
           when p.variant === 'tiles'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.Contents = layers([
    /* ---------- NL-08 Contents ----------
       {items:[{id, text, level?:1|2, count?}], title?, variant?:'side'|'inline', scroller?: element|selector (defaults to the page)} — highlights the section in view with aria-current */
    function (t, p) {
      var v = p.variant || 'side';
      var r = mount(t, '<nav class="vac-toc ' + v + '" aria-label="' + esc(p.title || 'Contents') + '"><p class="hd">' + (p.title || 'Contents') + '</p><ol>' + p.items.map(function (it, i) { return '<li class="l' + (it.level || 1) + '"><a href="#' + esc(it.id) + '" data-id="' + esc(it.id) + '">' + (v === 'inline' && (it.level || 1) === 1 ? '<span class="no">' + (p.items.slice(0, i + 1).filter(function (x) { return (x.level || 1) === 1; }).length) + '</span>' : '') + '<span class="tx">' + it.text + '</span>' + (it.count != null ? '<em>' + it.count + '</em>' : '') + '</a></li>'; }).join('') + '</ol></nav>');
      var sc = typeof p.scroller === 'string' ? document.querySelector(p.scroller) : p.scroller;
      function target(id) { return (sc || document).querySelector('#' + CSS.escape(id)); }
      r.addEventListener('click', function (e) { var a = e.target.closest('a[data-id]'); if (!a) return; var el = target(a.dataset.id); if (!el) return; e.preventDefault(); if (sc) sc.scrollTo({ top: el.offsetTop - sc.offsetTop - 8, behavior: 'smooth' }); else el.scrollIntoView({ behavior: 'smooth', block: 'start' }); if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); });
      function spy() {
        var top = sc ? sc.getBoundingClientRect().top : 0, cur = p.items[0].id;
        p.items.forEach(function (it) { var el = target(it.id); if (el && el.getBoundingClientRect().top - top < 60) cur = it.id; });
        r.querySelectorAll('a[data-id]').forEach(function (a) { if (a.dataset.id === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      }
      (sc || window).addEventListener('scroll', spy, { passive: true }); setTimeout(spy, 50);
      return r;
    },
    /* ---------- NL-08 Contents v2: variant 'tiles' (icon jump tiles) ----------
       {variant:'tiles', items:[{id, text, icon?, count?}], scroller?, title?} */
    { when: function (p) { return p.variant === 'tiles'; },
      render: function (t, p) {
        var r = mount(t, '<nav class="vac-ttiles" aria-label="' + esc(p.title || 'Jump to') + '" style="--n:' + p.items.length + '">' + p.items.map(function (it) { return '<a href="#' + esc(it.id) + '" data-id="' + esc(it.id) + '">' + icon(it.icon || 'doc') + '<span>' + it.text + '</span>' + (it.count != null ? '<em>' + it.count + '</em>' : '') + '</a>'; }).join('') + '</nav>');
        var sc = typeof p.scroller === 'string' ? document.querySelector(p.scroller) : p.scroller;
        r.addEventListener('click', function (e) { var a = e.target.closest('a[data-id]'); if (!a) return; var el = (sc || document).querySelector('#' + CSS.escape(a.dataset.id)); if (!el) return; e.preventDefault(); if (sc) sc.scrollTo({ top: el.offsetTop - sc.offsetTop - 8, behavior: 'smooth' }); else el.scrollIntoView({ behavior: 'smooth' }); if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); });
        return r;
      } }
  ]);

  /* ---------------------------------------------------------------------
     NU-01 KpiStrip · v3 · Numbers
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: variant 'delta' (value, change against the last period in arrows and words, sparkline)
           when p.variant === 'delta'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  /* props: {items:[{value, label}]} | v2 {variant:'funnel', items:[{value, label, hl}]} — tiles joined by arrows, last (or hl) highlighted */
  V.KpiStrip = layers([
    function (t, p) {
      if (p.variant === 'funnel') return mount(t, '<ol class="vac-kfun">' + p.items.map(function (i, k) { var hl = i.hl != null ? i.hl : k === p.items.length - 1; return (k ? '<li class="ar" aria-hidden="true">→</li>' : '') + '<li class="' + (hl ? 'hl' : '') + '"><b>' + i.value + '</b><span>' + i.label + '</span></li>'; }).join('') + '</ol>');
      return mount(t, '<div class="vac-kpis" style="--n:' + p.items.length + '" role="list">' + p.items.map(function (i) { return '<div role="listitem"><b>' + i.value + '</b><span>' + i.label + '</span></div>'; }).join('') + '</div>');
    },
    /* ---------- NU-01 KpiStrip v3: variant 'delta' (change against the last period) ----------
       {variant:'delta', period?:'vs Q2', items:[{label, value:number, prev:number, format?, goodIs?:'up'|'down'|'none', spark?:[n], note?}]} — each tile: value, the change in words and arrows, a sparkline */
    { when: function (p) { return p.variant === 'delta'; },
      render: function (t, p) {
        return mount(t, '<div class="vac-kpis vac-kd" style="--n:' + p.items.length + '" role="list">' + p.items.map(function (i) {
          var F = function (v) { return fmt(v, i.format || {}); }, d = i.value - i.prev, pc = i.prev ? 100 * d / Math.abs(i.prev) : 0, gi = i.goodIs || 'up', good = gi === 'none' || d === 0 ? null : (d > 0) === (gi === 'up'), cls = good == null ? 'nt' : good ? 'ok' : 'warn', word = good == null ? (d === 0 ? 'no change' : '') : good ? 'better' : 'worse';
          var chip = '<span class="ch ' + cls + '">' + (d > 0 ? '▲' : d < 0 ? '▼' : '■') + ' ' + signed_g4(Math.round(pc * 10) / 10) + '%' + (word ? ' · ' + word : '') + '</span>';
          var sp = i.spark ? I.svg(160, 30, (function () { var vs = i.spark, lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs), pts = vs.map(function (v, k) { return (4 + k * 152 / (vs.length - 1)).toFixed(1) + ',' + (26 - (v - lo) / ((hi - lo) || 1) * 22).toFixed(1); }); return '<polyline points="' + pts.join(' ') + '" style="fill:none;stroke:var(--accent);stroke-width:2;stroke-linejoin:round"/><circle cx="' + pts[pts.length - 1].split(',')[0] + '" cy="' + pts[pts.length - 1].split(',')[1] + '" r="3" style="fill:var(--accent)"/>'; })(), strip_g4(i.label) + ' trend: ' + i.spark.map(F).join(', ')) : '';
          return '<div role="listitem"><span class="lb">' + i.label + '</span><b>' + (i.display || F(i.value)) + '</b>' + chip + '<span class="pv">' + esc(p.period || 'vs last period') + ': ' + F(i.prev) + '</span>' + (sp ? '<div class="mv">' + sp + '</div>' : '') + (i.note ? '<span class="pv">' + i.note + '</span>' : '') + '</div>';
        }).join('') + '</div>');
      } }
  ]);

  /* ---------------------------------------------------------------------
     NU-02 KpiStripVisual · v1 · Numbers
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {items:[{value, label, color, micro:{kind,...}}]} */
  V.KpiStripVisual = function (t, p) { return mount(t, '<div class="vac-kpis vis" style="--n:' + p.items.length + '" role="list">' + p.items.map(function (i) { return '<div role="listitem" style="--c:' + c(i.color) + '"><b>' + i.value + '</b><span>' + i.label + '</span>' + (i.micro ? '<div class="mv">' + micro(i.micro, i.color) + '</div>' : '') + '</div>'; }).join('') + '</div>'); };

  /* ---------------------------------------------------------------------
     NU-03 MetricCard · v1 · Numbers
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {cols, cards:[{value, unit, label, color, ring?, micro?, evidence, evidenceText, source}]} */
  V.MetricCard = function (t, p) { return mount(t, '<div class="vac-grid" style="--n:' + (p.cols || 4) + '">' + p.cards.map(metricCard).join('') + '</div>'); };

  /* ---------------------------------------------------------------------
     NU-04 StatTiles · v2 · Numbers
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 4, Utilization Intelligence prototype: variant 'filter' — tiles become single-select buttons (severity counts, status counts)
           when p.variant === 'filter'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.StatTiles = layers([
    /* props: {cols, variant:'panel'|'top', items:[{value, label, note, color}]} */
    function (t, p) { return mount(t, '<div class="vac-stats" style="--n:' + (p.cols || p.items.length) + '">' + p.items.map(function (i) { return '<div class="vac-stat' + (p.variant === 'top' ? ' top' : '') + '"' + (i.color ? ' style="--sc:' + c(i.color) + '"' : '') + '><b>' + i.value + '</b><span>' + i.label + '</span>' + (i.note ? '<p>' + i.note + '</p>' : '') + '</div>'; }).join('') + '</div>'); },
    /* NU-04 StatTiles v2: variant 'filter' — tiles become single-select buttons (severity counts, status counts) */
    { when: function (p) { return p.variant === 'filter'; },
      render: function (t, p) {
        var sel = p.selected != null ? p.selected : p.items[0].id;
        var r = mount(t, '<div class="vac-stats vac-sf" role="group" aria-label="' + esc(p.label || 'Filter') + '" style="--n:' + (p.cols || p.items.length) + '">' + p.items.map(function (i) { return '<button type="button" class="vac-stat" data-id="' + esc(i.id) + '" aria-pressed="' + (i.id === sel) + '"' + (i.color ? ' style="--sc:' + c(i.color) + '"' : '') + '><b>' + i.value + '</b><span>' + i.label + '</span></button>'; }).join('') + '</div>');
        r.addEventListener('click', function (e) { var b = e.target.closest('[data-id]'); if (!b) return; r.querySelectorAll('[data-id]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); p.onSelect && p.onSelect(b.dataset.id); });
        return r;
      } }
  ]);

  /* ---------------------------------------------------------------------
     NU-05 CategoryTiles · v1 · Numbers
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {groups:[{label, cats:[{id, count, name, color, mix:[{v, color}]}]}], onSelect(id)} */
  V.CategoryTiles = function (t, p) {
    var r = mount(t, '<div class="vac-cats"><div class="grp">' + p.groups.map(function (g) {
      return '<div class="g" style="--w:' + g.cats.length + '"><h6>' + g.label + '</h6><div class="row" style="--k:' + g.cats.length + '">' + g.cats.map(function (k) {
        var tot = k.mix.reduce(function (a, m) { return a + m.v; }, 0);
        return '<button type="button" class="vac-cat" aria-pressed="false" data-id="' + esc(k.id) + '" style="--c:' + c(k.color) + '"><b>' + k.count + '<small>metrics</small></b><span>' + k.name + '</span><span class="mix">' + k.mix.map(function (m) { return '<i style="flex:' + m.v / tot + ';--sw:' + c(m.color) + '"></i>'; }).join('') + '</span></button>';
      }).join('') + '</div></div>';
    }).join('') + '</div></div>');
    r.addEventListener('click', function (e) { var b = e.target.closest('.vac-cat'); if (!b) return; var on = b.getAttribute('aria-pressed') !== 'true'; r.querySelectorAll('.vac-cat').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', on); p.onSelect && p.onSelect(on ? b.dataset.id : null); });
    return r;
  };

  /* ---------------------------------------------------------------------
     NU-06 KeyResults · v1 · Numbers
     First logged from Growth Planning Asset Library.
     --------------------------------------------------------------------- */
  /* ---------- NU-06 KeyResults ----------
     {objectives:[{kicker?, title, owner?, krs:[{name, base, target, now, format?, lowerIsBetter?}]}], onTrack?:0.35, cols?:2} — progress = share of the way from baseline to target */
  V.KeyResults = function (t, p) {
    var thr = p.onTrack != null ? p.onTrack : 0.35;
    return mount(t, '<div class="vac-okr" style="--n:' + (p.cols || Math.min(2, p.objectives.length)) + '">' + p.objectives.map(function (o, oi) {
      return '<section class="obj"><header>' + (o.kicker ? '<p class="k">' + o.kicker + '</p>' : '') + '<h4>' + o.title + '</h4>' + (o.owner ? '<p class="ow">Owner: ' + o.owner + '</p>' : '') + '</header>' + o.krs.map(function (k, ki) {
        var F = function (v) { return fmt(v, k.format || {}); }, span = k.target - k.base, pr = span ? Math.max(0, Math.min(1, (k.now - k.base) / span)) : 1, pct = Math.round(pr * 100), ok = pr >= thr;
        return '<div class="kr"><div class="top"><span><b>KR' + (oi + 1) + '.' + (ki + 1) + '</b> ' + k.name + '</span><span class="rng">' + F(k.base) + ' → ' + F(k.target) + '</span></div>' +
          '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="' + esc(strip_b12(k.name) + ': ' + pct + '% of the way from ' + F(k.base) + ' to ' + F(k.target)) + '"><i style="width:' + pct + '%"></i></div>' +
          '<div class="ft"><span>Now ' + F(k.now) + ' · ' + pct + '% there</span><span class="vac-pill ' + (ok ? 'ok' : 'mid') + '">' + (ok ? 'On track' : 'At risk') + '</span></div></div>';
      }).join('') + '</section>';
    }).join('') + '</div><p class="vac-note">Progress is the share of the distance from baseline to target, so a key result that should fall (drop-off, disputes) reads the same way as one that should rise. At risk: under ' + Math.round(thr * 100) + '% there.</p>');
  };

  /* ---------------------------------------------------------------------
     CC-01 BarChartH · v2 · Charts · comparison
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: variant 'multi' (pick-all-that-apply answers as % of respondents) and 'themes' (coded open-text answers with a quote each)
           when p.variant === 'multi' | 'themes'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  /* ---------- BarChartH ----------
     props: {rows:[{label, sub, value, display, color, faded, hatch, tip}], width, labelW, barH, gap, max, axis, format, label} */
  V.BarChartH = layers([
    function (t, p) {
      var W = p.width || 560, LW = p.labelW || 200, BH = p.barH || 22, G = p.gap || 22, f = F(p), rows = p.rows;
      var rowH = rows.map(function (r) { return Math.max(BH, (I.wrapLines(r.label, p.wrap || 30).length * 15) + (r.sub ? 13 : 0)); });
      var _na = niceAxis(Math.max.apply(null, rows.map(function (r) { return r.value; }))), max = p.max || _na.max, x0 = LW, x1 = W - 80, sc = function (v) { return (x1 - x0) * v / max; };
      var y = 6, s = '', hid = I.nid('h'), defs = '';
      var axisH = p.axis ? 26 : 0, H = rowH.reduce(function (a, h) { return a + h + G; }, 0) + axisH;
      if (p.axis) ticks(max, p.ticks || (p.max ? 4 : _na.n)).forEach(function (tk) { var x = x0 + sc(tk); s += '<line class="grid' + (tk ? ' dash' : '') + '" x1="' + x + '" x2="' + x + '" y1="0" y2="' + (H - axisH + 2) + '"/>' + txt(x, H - 6, f(tk), 'ax', 'middle'); });
      rows.forEach(function (r, i) {
        var h = rowH[i], by = y + (h - BH) / 2, col = r.color || p.color || 'accent';
        if (r.hatch) { defs += I.hatchDef(hid + i, col); }
        s += labelBlock(0, y + 12, r.label, r.sub, p.wrap || 30);
        s += '<rect class="hit" x="' + x0 + '" y="' + by + '" width="' + Math.max(2, sc(r.value)) + '" height="' + BH + '" rx="3" style="fill:' + (r.hatch ? 'url(#' + hid + i + ')' : c(col)) + (r.faded ? ';opacity:.45' : '') + '"' + ' data-tip="' + esc(r.tip || ('<b>' + strip_g4(r.label) + '</b>' + (r.display || f(r.value)) + (r.sub ? ' · ' + strip_g4(r.sub) : ''))) + '"/>';
        s += txt(x0 + Math.max(2, sc(r.value)) + 8, by + BH / 2 + 5, r.display || f(r.value), 'val');
        y += h + G;
      });
      return chartWrap(t, svg(W, H, defs + s, p.label), viewData(['Item', 'Value'], rows.map(function (r) { return [cell_g5(r.label) + (r.sub ? ' <span style="color:var(--muted)">' + cell_g5(r.sub) + '</span>' : ''), cell_g5(r.display || f(r.value))]; })));
    },
    /* ---------- CC-01 BarChartH v2: variant 'multi' (pick-all-that-apply survey answers) ----------
       {variant:'multi', title, caption?, base:n respondents, rows:[{label, n, prev?:%}], prevLabel?, sort?:true, width?, source?} — bars are % of respondents, so they add to more than 100% */
    { when: function (p) { return p.variant === 'multi'; },
      render: function (t, p) {
        var rows = p.rows.map(function (r) { return { r: r, pc: 100 * r.n / p.base }; }); if (p.sort !== false) rows.sort(function (a, b) { return b.pc - a.pc; });
        var hasP = rows.some(function (o) { return o.r.prev != null; }), W = p.width || 900, LW = 280, x0 = LW, x1 = W - 120, RH = 34, BH = 18, T = 8, H = T + rows.length * RH + 26, mx = Math.min(100, I.niceMax(Math.max.apply(null, rows.map(function (o) { return Math.max(o.pc, o.r.prev || 0); })))), s = '', X = function (v) { return x0 + (x1 - x0) * v / mx; };
        I.ticks(mx, 4).forEach(function (tk) { s += '<line class="grid" x1="' + X(tk) + '" x2="' + X(tk) + '" y1="' + T + '" y2="' + (H - 22) + '"/>' + txt(X(tk), H - 6, Math.round(tk) + '%', 'ax', 'middle'); });
        rows.forEach(function (o, i) {
          var y = T + i * RH + (RH - BH) / 2, r = o.r;
          s += labelBlock(0, y + 13, r.label, null, 40);
          s += '<rect class="hit" x="' + x0 + '" y="' + y + '" width="' + Math.max(2, X(o.pc) - x0) + '" height="' + BH + '" rx="3" style="fill:var(--accent)" data-tip="' + esc('<b>' + strip_g4(r.label) + '</b>' + Math.round(o.pc) + '% of ' + fmt(p.base) + ' respondents (' + fmt(r.n) + ')' + (r.prev != null ? ' · ' + (p.prevLabel || 'last time') + ' ' + Math.round(r.prev) + '%' : '')) + '"/>';
          if (r.prev != null) s += '<line x1="' + X(r.prev) + '" x2="' + X(r.prev) + '" y1="' + (y - 4) + '" y2="' + (y + BH + 4) + '" style="stroke:var(--ink);stroke-width:3"/>';
          s += '<text x="' + (Math.max(X(o.pc), r.prev != null ? X(r.prev) : 0) + 8) + '" y="' + (y + 13) + '" style="font-size:var(--fs-sm, 12px);fill:var(--muted)"><tspan style="font-weight:800;fill:var(--ink)">' + Math.round(o.pc) + '%</tspan> ' + fmt(r.n) + '</text>';
        });
        var r0 = mount(t, '<div class="vac-chart vac-msel">' + head_g4(p) + svgOpen_g4(W, H, p.label || ('Share of respondents choosing each answer: ' + rows.map(function (o) { return strip_g4(o.r.label) + ' ' + Math.round(o.pc) + '%'; }).join(', '))) + s + '</svg>' + (hasP ? I.legend([{ text: 'This survey', color: 'accent', shape: 'sq' }, { text: p.prevLabel || 'Last survey', color: 'ink', shape: 'line' }]) : '') + foot_g4(p, 'Base: ' + fmt(p.base) + ' who answered. People could choose more than one, so the bars add to more than 100%.') + viewData(['Answer', 'Respondents', '% of base'].concat(hasP ? [p.prevLabel || 'Last survey'] : []), rows.map(function (o) { return [strip_g4(o.r.label), fmt(o.r.n), Math.round(o.pc) + '%'].concat(hasP ? [o.r.prev != null ? Math.round(o.r.prev) + '%' : '—'] : []); })) + '</div>');
        I.wireTips(r0); return r0;
      } },
    /* ---------- CC-01 BarChartH v2: variant 'themes' (coded open-text answers) ----------
       {variant:'themes', title, caption?, base:n comments, rows:[{theme, n, quote?, tone?:'positive'|'negative'|'mixed'}], width?, source?} — share of comments per theme, each with one quote in the member's words */
    { when: function (p) { return p.variant === 'themes'; },
      render: function (t, p) {
        var TONE = { positive: ['series-1', 'Positive'], negative: ['series-2', 'Negative'], mixed: ['series-7', 'Mixed'] }, rows = p.rows.slice().sort(function (a, b) { return b.n - a.n; }), mx = I.niceMax(Math.max.apply(null, rows.map(function (r) { return 100 * r.n / p.base; })));
        var html = rows.map(function (r) {
          var pc = 100 * r.n / p.base, tn = TONE[r.tone] || null;
          return '<li><div class="hd"><b>' + r.theme + '</b>' + (tn ? '<span class="tn" style="--tc:' + c(tn[0]) + '"><i aria-hidden="true"></i>' + tn[1] + '</span>' : '') + '<em>' + Math.round(pc) + '% · ' + fmt(r.n) + '</em></div><div class="bar" role="img" aria-label="' + esc(Math.round(pc) + '% of comments') + '"><i style="width:' + (100 * pc / mx).toFixed(1) + '%"></i></div>' + (r.quote ? '<blockquote>“' + r.quote + '”</blockquote>' : '') + '</li>';
        }).join('');
        return mount(t, '<div class="vac-chart vac-thm">' + head_g4(p) + '<ol>' + html + '</ol>' + foot_g4(p, 'Base: ' + fmt(p.base) + ' comments, each coded to one or more themes, so shares can add to more than 100%. Quotes are typical, not the most extreme.') + viewData(['Theme', 'Comments', '% of comments', 'Tone'], rows.map(function (r) { return [strip_g4(r.theme), fmt(r.n), Math.round(100 * r.n / p.base) + '%', (TONE[r.tone] || [0, '—'])[1]]; })) + '</div>');
      } }
  ]);

  /* ---------------------------------------------------------------------
     CC-02 PairedBars · v2 · Charts · comparison
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: variant 'variance' (plan vs actual with the gap in units and %, ahead or behind in words)
           when p.variant === 'variance'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  /* ---------- PairedBars ----------
     props: {series:[{name,color},{name,color}], rows:[{label, sub, a, b, aText, bText}], rowScale:false, width, labelW, format} */
  V.PairedBars = layers([
    function (t, p) {
      var W = p.width || 560, LW = p.labelW || 200, f = F(p), BH = 14, s = '', y = 30, x0 = LW, x1 = W - 120;
      var gmax = niceMax(Math.max.apply(null, p.rows.map(function (r) { return Math.max(Math.abs(r.a), Math.abs(r.b)); })));
      s += '<rect x="' + x0 + '" y="2" width="10" height="10" rx="2" style="fill:' + c(p.series[0].color) + '"/>' + txt(x0 + 15, 11, p.series[0].name, 'ax') + '<rect x="' + (x0 + 25 + p.series[0].name.length * 6.5) + '" y="2" width="10" height="10" rx="2" style="fill:' + c(p.series[1].color) + '"/>' + txt(x0 + 40 + p.series[0].name.length * 6.5, 11, p.series[1].name, 'ax');
      p.rows.forEach(function (r) {
        var mx = p.rowScale ? Math.max(Math.abs(r.a), Math.abs(r.b)) : gmax, sc = function (v) { return (x1 - x0) * Math.abs(v) / mx; };
        s += labelBlock(0, y + 10, r.label, r.sub, 30);
        var _tp = esc('<b>' + strip_g4(r.label) + '</b>' + p.series[0].name + ' ' + (r.aText || f(r.a)) + ' · ' + p.series[1].name + ' ' + (r.bText || f(r.b)));
        s += rect(x0, y, Math.max(2, sc(r.a)), BH, p.series[0].color, ' rx="3" class="hit" data-tip="' + _tp + '"') + txt(x0 + sc(r.a) + 8, y + 11, '<tspan style="font-weight:800;fill:var(--ink)">' + (r.aText || f(r.a)) + '</tspan>', 'ax');
        s += rect(x0, y + BH + 5, Math.max(2, sc(r.b)), BH, p.series[1].color, ' rx="3" class="hit" data-tip="' + _tp + '"') + txt(x0 + sc(r.b) + 8, y + BH + 16, (r.bText || f(r.b)), 'ax');
        y += 2 * BH + 30;
      });
      return chartWrap(t, svg(W, y - 10, s, p.label), viewData(['Item', esc(p.series[0].name), esc(p.series[1].name)], p.rows.map(function (r) { return [cell_g5(r.label), cell_g5(r.aText || f(r.a)), cell_g5(r.bText || f(r.b))]; })));
    },
    /* ---------- CC-02 PairedBars v2: variant 'variance' (plan vs actual) ----------
       {variant:'variance', title, caption?, rows:[{label, sub?, plan, actual}], goodIs?:'higher'|'lower', planLabel?, actualLabel?, total?:true, format?, width?, source?}
       Actual is the bar, plan is the tick; the right columns give the gap in units and %, marked ahead or behind in words. */
    { when: function (p) { return p.variant === 'variance'; },
      render: function (t, p) {
        var F = function (v) { return fmt(v, p.format || {}); }, hi = p.goodIs !== 'lower', rows = p.rows.slice();
        if (p.total) rows.push({ label: 'Total', plan: rows.reduce(function (a, r) { return a + r.plan; }, 0), actual: rows.reduce(function (a, r) { return a + r.actual; }, 0), tot: true });
        var W = p.width || 1000, LW = 220, CW = 230, x0 = LW, x1 = W - CW - 40, RH = 38, BH = 18, T = 30, H = T + rows.length * RH + 34 + (p.total ? 8 : 0), mx = I.niceMax(Math.max.apply(null, rows.filter(function (r) { return !r.tot; }).map(function (r) { return Math.max(r.plan, r.actual); }))), s = '';
        var X = function (v) { return x0 + (x1 - x0) * Math.min(v, mx * 1.08) / mx; };
        I.ticks(mx, 4).forEach(function (tk) { s += '<line class="grid" x1="' + X(tk) + '" x2="' + X(tk) + '" y1="' + (T - 4) + '" y2="' + (T + (rows.length - (p.total ? 1 : 0)) * RH) + '"/>' + txt(X(tk), T + (rows.length - (p.total ? 1 : 0)) * RH + 16, F(tk), 'ax', 'middle'); });
        s += txt(W - CW + 10, 16, 'Gap to ' + esc((p.planLabel || 'plan').toLowerCase()), 'lbl2') + txt(W, 16, '%', 'lbl2', 'end');
        rows.forEach(function (r, i) {
          var y = T + i * RH + (r.tot ? 34 : 0), by = y + (RH - BH) / 2, d = r.actual - r.plan, pc = r.plan ? 100 * d / r.plan : 0, good = d === 0 ? null : (d > 0) === hi, tone = good == null ? 'var(--muted)' : good ? 'var(--ok)' : 'var(--warn)', word = good == null ? 'on plan' : good ? 'ahead' : 'behind';
          if (r.tot) s += '<line x1="0" x2="' + W + '" y1="' + (y - 6) + '" y2="' + (y - 6) + '" style="stroke:var(--ink);stroke-width:1.5"/>';
          s += '<text x="0" y="' + (by + (r.sub ? 8 : 14)) + '" class="lbl">' + esc(r.label) + '</text>' + (r.sub ? '<text x="0" y="' + (by + 22) + '" class="lbl2">' + esc(r.sub) + '</text>' : '');
          if (!r.tot) {
            s += '<rect class="hit" x="' + x0 + '" y="' + by + '" width="' + Math.max(2, X(r.actual) - x0) + '" height="' + BH + '" rx="3" style="fill:var(--accent)" data-tip="' + esc('<b>' + strip_g4(r.label) + '</b>' + (p.actualLabel || 'Actual') + ' ' + F(r.actual) + ' · ' + (p.planLabel || 'Plan') + ' ' + F(r.plan)) + '"/>';
            s += '<line x1="' + X(r.plan) + '" x2="' + X(r.plan) + '" y1="' + (by - 5) + '" y2="' + (by + BH + 5) + '" style="stroke:var(--ink);stroke-width:3"/>';
            s += '<text x="' + (Math.max(X(r.actual), X(r.plan)) + 8) + '" y="' + (by + 13) + '" class="val" style="font-size:var(--fs-sm, 12px)">' + F(r.actual) + '</text>';
          } else s += '<text x="' + x0 + '" y="' + (by + 14) + '" class="val">' + F(r.actual) + ' <tspan class="lbl2" style="font-weight:400">of ' + F(r.plan) + ' ' + esc((p.planLabel || 'plan').toLowerCase()) + '</tspan></text>';
          s += '<text x="' + (W - CW + 10) + '" y="' + (by + 14) + '" style="font-size:var(--fs-md, 13px);font-weight:800;fill:' + tone + '">' + (d > 0 ? '▲ ' : d < 0 ? '▼ ' : '') + signed_g4(d, F) + ' <tspan style="font-weight:600">' + word + '</tspan></text><text x="' + W + '" y="' + (by + 14) + '" text-anchor="end" style="font-size:var(--fs-md, 13px);font-weight:700;fill:var(--ink)">' + signed_g4(Math.round(pc)) + '%</text>';
        });
        var r0 = mount(t, '<div class="vac-chart vac-var">' + head_g4(p) + svgOpen_g4(W, H, p.label || ('Plan against actual: ' + rows.map(function (r) { return strip_g4(r.label) + ' ' + F(r.actual) + ' against ' + F(r.plan); }).join('; '))) + s + '</svg>' + I.legend([{ text: p.actualLabel || 'Actual', color: 'accent', shape: 'sq' }, { text: p.planLabel || 'Plan', color: 'ink', shape: 'line' }, { text: 'Ahead (' + (hi ? 'higher' : 'lower') + ' is better)', color: 'ok' }, { text: 'Behind', color: 'warn' }]) + foot_g4(p) + viewData(['Line', p.planLabel || 'Plan', p.actualLabel || 'Actual', 'Gap', 'Gap %'], rows.map(function (r) { var d = r.actual - r.plan; return [strip_g4(r.label), F(r.plan), F(r.actual), signed_g4(d, F), signed_g4(Math.round(r.plan ? 100 * d / r.plan : 0)) + '%']; })) + '</div>');
        I.wireTips(r0); return r0;
      } }
  ]);

  /* ---------------------------------------------------------------------
     CC-03 ColumnChart · v3 · Charts · comparison
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: variant 'pareto' (sorted columns, cumulative share as a row of numbers, the vital few coloured)
           when p.variant === 'pareto'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  /* ---------- ColumnChart (v2) ----------
     props: {groups:[{label, sub, bars:[{v, label, color, faded, proj, tip, segments:[{v, label, color, dashed}]}]}], threshold:{after, label},
             steps:[{from, to, label, sub}], multiplier:{from, to, label}, width, height, format, ticks, min, max, note} */
  V.ColumnChart = layers([
    function (t, p) {
      function _bl(b) { if (!b.label) return false; var v = b.segments ? b.segments.reduce(function (a, x) { return a + x.v; }, 0) : b.v; return String(b.label) !== String(b.display || ((v < 0 ? '−' : '') + F(p)(Math.abs(v)))); }
      var _two = p.groups.some(function (g) { return g.label && (g.bars.length > 1 || g.bars.some(_bl)); }), W = p.width || 560, H = p.height || 300, f = F(p), padL = 48, padB = (_two ? 36 : 22) + (p.groups.some(function (g) { return g.sub; }) ? 14 : 0) + 6, padT = 26, x0 = padL, x1 = W - 8, y1b = H - padB, y0 = padT, s = '', hid = I.nid('cc');
      var tot = function (b) { return b.segments ? b.segments.reduce(function (a, x) { return a + x.v; }, 0) : b.v; }, all = [0];
      p.groups.forEach(function (g) { g.bars.forEach(function (b) { all.push(tot(b)); }); });
      var lo = p.min != null ? p.min : Math.min.apply(null, all), _na = (lo >= 0 && !p.max && !p.ticks) ? niceAxis(Math.max.apply(null, all)) : null, hi = p.max || (_na ? _na.max : niceMax(Math.max.apply(null, all))); if (lo < 0 && p.min == null) lo = -niceMax(-lo);
      var _nt = p.ticks || (_na ? _na.n : 4), _ml = 0; for (var _k = 0; _k <= _nt; _k++) _ml = Math.max(_ml, String(f(lo + (hi - lo) * _k / _nt)).length); if (12 + _ml * 6.6 > padL) { padL = Math.round(12 + _ml * 6.6); x0 = padL; }
      var sy = function (v) { return y1b - (y1b - y0) * (v - lo) / (hi - lo); }, zero = sy(Math.max(0, lo));
      var nt = _nt; for (var k = 0; k <= nt; k++) { var tv = lo + (hi - lo) * k / nt; s += '<line class="grid" x1="' + x0 + '" x2="' + x1 + '" y1="' + sy(tv) + '" y2="' + sy(tv) + '"/>' + txt(x0 - 8, sy(tv) + 4, f(tv), 'ax', 'end'); }
      var gw = (x1 - x0) / p.groups.length, pos = [];
      p.groups.forEach(function (g, gi) {
        var n = g.bars.length, bw = Math.min(p.barW || 70, gw * 0.62 / n), gx = x0 + gi * gw + (gw - bw * n - (n - 1) * 6) / 2;
        g.bars.forEach(function (b, bi) {
          var x = gx + bi * (bw + 6), v = tot(b), col = b.color || p.color || 'accent';
          pos[gi] = { x: x, w: bw, top: sy(Math.max(v, 0)) };
          if (b.segments) { var acc = 0; b.segments.forEach(function (sg, si) { var ya = sy(acc + sg.v), yb = sy(acc); s += '<rect class="hit" x="' + x + '" y="' + ya + '" width="' + bw + '" height="' + Math.max(1, yb - ya - 1) + '" rx="2" style="fill:' + c(sg.color) + (sg.dashed ? ';fill-opacity:.35' : '') + '"' + (sg.dashed ? ' stroke-dasharray="4 3" stroke-width="1.5" style="stroke:' + c(sg.color) + '"' : '') + ' data-tip="' + esc('<b>' + (sg.label || '') + '</b>' + f(sg.v)) + '"/>'; if (sg.label && yb - ya > 18) s += '<text x="' + (x + 8) + '" y="' + (ya + 15) + '" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:' + (sg.dashed ? I.onMix(sg.color, 35) : I.onFill(sg.color)) + ';pointer-events:none">' + sg.label + '</text>' + (p.segValues !== false && bw > 120 ? '<text x="' + (x + bw - 8) + '" y="' + (ya + 15) + '" text-anchor="end" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:' + (sg.dashed ? I.onMix(sg.color, 35) : I.onFill(sg.color)) + ';pointer-events:none">' + f(sg.v) + '</text>' : ''); acc += sg.v; }); }
          else {
            if (b.proj) s += I.hatchDef(hid + gi + bi, col);
            var ya2 = v >= 0 ? sy(v) : zero, h2 = Math.abs(sy(v) - zero);
            s += '<rect class="hit" x="' + x + '" y="' + ya2 + '" width="' + bw + '" height="' + Math.max(1, h2) + '" rx="3" style="fill:' + (b.proj ? 'url(#' + hid + gi + bi + ');stroke:' + c(col) : c(col)) + (b.faded ? ';opacity:.5' : '') + '"' + (b.proj ? ' stroke-dasharray="4 3" stroke-width="1.5"' : '') + ' data-tip="' + esc(b.tip || ('<b>' + strip_g4([g.label, b.label].filter(Boolean).join(' · ')) + '</b>' + (b.display || ((v < 0 ? '−' : '') + f(Math.abs(v)))) + (b.proj ? ' · projected' : ''))) + '"/>';
          }
          s += txt(x + bw / 2, v >= 0 ? sy(v) - 7 : sy(v) + 16, b.display || ((v < 0 ? '−' : '') + f(Math.abs(v))) + (b.proj ? '' : ''), 'val', 'middle');
          if (_bl(b)) s += txt(x + bw / 2, y1b + 15, b.label, 'ax', 'middle');
        });
        var _gt = n > 1 || g.bars.some(_bl);
        if (g.label) s += txt(x0 + gi * gw + gw / 2, y1b + (_gt ? 31 : 16), g.label, 'lbl', 'middle');
        if (g.sub) s += txt(x0 + gi * gw + gw / 2, y1b + (_gt ? 44 : 30), g.sub, 'lbl2', 'middle');
      });
      var aid = I.nid('cca'); s += '<defs><marker id="' + aid + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--muted)"/></marker></defs>';
      (p.steps || []).forEach(function (st) { var a = pos[st.from], b2 = pos[st.to], y = (y0 + y1b) / 2 + 10, xa = a.x + a.w + 10, xb = b2.x - 10; s += '<line x1="' + xa + '" x2="' + xb + '" y1="' + y + '" y2="' + y + '" stroke-width="2" marker-end="url(#' + aid + ')" style="stroke:var(--muted)"/>' + '<text x="' + ((xa + xb) / 2) + '" y="' + (y - 8) + '" text-anchor="middle" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:var(--ink)">' + st.label + '</text>' + (st.sub ? '<text x="' + ((xa + xb) / 2) + '" y="' + (y + 18) + '" text-anchor="middle" class="lbl2">' + st.sub + '</text>' : ''); });
      if (p.multiplier) { var ma = pos[p.multiplier.from], mb = pos[p.multiplier.to], ax = ma.x + ma.w * 0.9, ay = ma.top - 26, bx = mb.x - 4, by = mb.top + 10; s += '<path d="M' + ax + ' ' + ay + ' Q' + ((ax + bx) / 2) + ' ' + (Math.min(ay, by) - 40) + ' ' + bx + ' ' + by + '" fill="none" stroke-width="1.6" marker-end="url(#' + aid + ')" style="stroke:var(--muted)"/><text x="' + ((ax + bx) / 2 - 10) + '" y="' + (Math.min(ay, by) - 20) + '" text-anchor="middle" style="font-size:var(--fs-body, 15px);font-weight:800;fill:var(--ink)">' + p.multiplier.label + '</text>'; }
      if (p.threshold) { var tx = x0 + (p.threshold.after + 1) * gw; s += '<line class="ref" x1="' + tx + '" x2="' + tx + '" y1="' + (y0 - 14) + '" y2="' + y1b + '"/>' + txt(tx + 6, y0 - 4, p.threshold.label, 'lbl2'); }
      s += '<line class="base" x1="' + x0 + '" x2="' + x1 + '" y1="' + zero + '" y2="' + zero + '"/>';
      var leg = p.legend ? I.legend(p.legend) : '', vrows = [];
      p.groups.forEach(function (g) { g.bars.forEach(function (b) { var v = tot(b); vrows.push([cell_g5([g.label, b.label].filter(Boolean).join(' · ')), cell_g5(b.display || ((v < 0 ? '−' : '') + f(Math.abs(v)))) + (b.proj ? ' (projected)' : ''), b.segments ? b.segments.map(function (sg) { return cell_g5(sg.label || '') + ' ' + f(sg.v); }).join(' · ') : '']); }); });
      var hasSeg = vrows.some(function (r) { return r[2]; });
      return chartWrap(t, svg(W, H, s, p.label), leg + (p.note ? '<p class="vac-note" style="text-align:center">' + p.note + '</p>' : '') + viewData(['Column', 'Value'].concat(hasSeg ? ['Made up of'] : []), vrows.map(function (r) { return hasSeg ? r : r.slice(0, 2); })));
    },
    /* ---------- CC-03 ColumnChart v3: variant 'pareto' ----------
       {variant:'pareto', title, caption?, items:[{label, v}], cutoff?:80, unit?, format?, width?, height?, source?}
       Sorted columns on one axis; the cumulative share runs as a row of numbers under the columns (no second axis). The "vital few" that reach the cutoff are coloured, the rest grey. */
    { when: function (p) { return p.variant === 'pareto'; },
      render: function (t, p) {
        var F = function (v) { return fmt(v, p.format || {}); }, cut = p.cutoff || 80, it = p.items.slice().sort(function (a, b) { return b.v - a.v; }), tot = it.reduce(function (a, x) { return a + x.v; }, 0) || 1, acc = 0, nv = 0;
        it.forEach(function (x) { var before = acc; acc += x.v; x.cum = 100 * acc / tot; x.vital = 100 * before / tot < cut; if (x.vital) nv++; });
        var W = p.width || 1000, H = p.height || 380, L = 52, R = 10, T = 22, B = 104, n = it.length, cw = (W - L - R) / n, mx = I.niceMax(it[0].v), s = '', Y = function (v) { return H - B - (H - B - T) * v / mx; };
        I.ticks(mx, 4).forEach(function (tk) { s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(tk) + '" y2="' + Y(tk) + '"/>' + txt(L - 8, Y(tk) + 4, F(tk), 'ax', 'end'); });
        var rest = fill_g4('series-7', 34);
        it.forEach(function (x, i) {
          var xx = L + i * cw + cw * 0.15, w = cw * 0.7, f = x.vital ? { fill: 'var(--accent)' } : rest, lines = I.wrapLines(x.label, Math.max(6, Math.floor(cw / 6.4))).slice(0, 2);
          s += '<rect class="hit" x="' + xx + '" y="' + Y(x.v) + '" width="' + w + '" height="' + (H - B - Y(x.v)) + '" rx="3" style="fill:' + f.fill + '" data-tip="' + esc('<b>' + strip_g4(x.label) + '</b>' + F(x.v) + (p.unit ? ' ' + p.unit : '') + ' · ' + Math.round(100 * x.v / tot) + '% of all · ' + Math.round(x.cum) + '% so far') + '"/>';
          s += txt(xx + w / 2, Y(x.v) - 6, F(x.v), 'val', 'middle');
          lines.forEach(function (l, k) { s += txt(xx + w / 2, H - B + 16 + k * 13, esc(l), 'ax', 'middle'); });
          var cy = H - B + 66, cf = x.vital ? fill_g4('accent', 18) : { fill: 'var(--panel)', text: 'var(--muted)' };
          s += '<rect x="' + (L + i * cw + 1) + '" y="' + (cy - 15) + '" width="' + (cw - 2) + '" height="22" style="fill:' + cf.fill + '"/><text x="' + (L + i * cw + cw / 2) + '" y="' + (cy + 1) + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:' + cf.text + '">' + Math.round(x.cum) + '%</text>';
        });
        s += txt(L, H - B + 30 + (it.some(function (x) { return I.wrapLines(x.label, Math.max(6, Math.floor(cw / 6.4))).length > 1; }) ? 13 : 0), '', 'lbl2');
        s += txt(L, H - B + 44, 'Cumulative share of all', 'lbl2');
        var dx = L + nv * cw; s += '<line x1="' + dx + '" x2="' + dx + '" y1="' + T + '" y2="' + (H - B + 74) + '" style="stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 3"/>' + halo(dx + 6, T + 12, nv + ' of ' + n + ' causes = ' + Math.round(it[nv - 1].cum) + '% of all' + (p.unit ? ' ' + esc(p.unit) : ''), 'font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)');
        s += '<line class="base" x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - B) + '" y2="' + (H - B) + '"/>';
        var r0 = mount(t, '<div class="vac-chart vac-par">' + head_g4(p) + svgOpen_g4(W, H, p.label || ('Pareto chart: ' + it.map(function (x) { return strip_g4(x.label) + ' ' + F(x.v); }).join(', ') + '. The first ' + nv + ' make up ' + Math.round(it[nv - 1].cum) + '%.')) + s + '</svg>' + I.legend([{ text: 'The few that reach ' + cut + '%', color: 'accent', shape: 'sq' }, { text: 'The rest', color: rest.fill, shape: 'sq' }]) + foot_g4(p) + viewData(['Cause', p.unit || 'Count', 'Share', 'Cumulative'], it.map(function (x) { return [strip_g4(x.label), F(x.v), Math.round(100 * x.v / tot) + '%', Math.round(x.cum) + '%']; })) + '</div>');
        I.wireTips(r0); return r0;
      } }
  ]);

  /* ---------------------------------------------------------------------
     CC-04 DivergingBars · v2 · Charts · comparison
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: variant 'tornado' (model sensitivity: each input's low and high case around the base result)
           when p.variant === 'tornado'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  /* ---------- DivergingBars ----------
     props: {rows:[{label, v, note}], min, max, leftLabel, rightLabel, width, labelW, posColor, negColor, tieText} */
  V.DivergingBars = layers([
    function (t, p) {
      var W = p.width || 1000, LW = p.labelW || 230, NW = 190, x0 = LW + NW, x1 = W - 20, min = p.min, max = p.max, s = '', RH = 34;
      var sx = function (v) { return x0 + (x1 - x0) * (v - min) / (max - min); }, H = p.rows.length * RH + 46;
      for (var v = min; v <= max; v++) s += '<line class="grid dash" x1="' + sx(v) + '" x2="' + sx(v) + '" y1="0" y2="' + (H - 40) + '"/>' + txt(sx(v), H - 24, (v > 0 ? '+' : '') + v, 'ax', 'middle');
      p.rows.forEach(function (r, i) {
        var y = i * RH + 8, a = sx(0), b = sx(r.v);
        s += txt(0, y + 15, r.label, 'lbl') + txt(x0 - 8, y + 15, r.note || '', 'lbl2', 'end');
        if (r.v === 0) s += '<circle cx="' + a + '" cy="' + (y + 11) + '" r="6" style="fill:var(--series-7)"/>' + txt(a + 12, y + 15, p.tieText || 'Tie', 'lbl2');
        else s += rect(Math.min(a, b), y, Math.abs(b - a), 22, r.v > 0 ? (p.posColor || 'ok') : (p.negColor || 'warn'), ' rx="2" class="hit" data-tip="' + esc('<b>' + strip_g4(r.label) + '</b>' + (r.v > 0 ? '+' : '−') + Math.abs(r.v) + ' · ' + (r.v > 0 ? (p.rightLabel || 'Leads') : (p.leftLabel || 'Trails')) + (r.note ? ' · ' + strip_g4(r.note) : '')) + '"');
      });
      s += '<line x1="' + sx(0) + '" x2="' + sx(0) + '" y1="0" y2="' + (H - 40) + '" style="stroke:var(--ink)" stroke-width="2"/>';
      s += txt(sx(0) - 8, H - 6, '← ' + (p.leftLabel || 'Trails'), 'lbl2', 'end') + txt(sx(0) + 8, H - 6, (p.rightLabel || 'Leads') + ' →', 'lbl2');
      return chartWrap(t, svg(W, H, s, p.label), viewData(['Item', 'Score', 'Reading', 'Note'], p.rows.map(function (r) { return [cell_g5(r.label), (r.v > 0 ? '+' : r.v < 0 ? '−' : '') + Math.abs(r.v), r.v > 0 ? esc(p.rightLabel || 'Leads') : r.v < 0 ? esc(p.leftLabel || 'Trails') : esc(p.tieText || 'Tie'), cell_g5(r.note || '')]; })));
    },
    /* ---------- CC-04 DivergingBars v2: variant 'tornado' (model sensitivity) ----------
       {variant:'tornado', title, caption?, base:{value, label?}, rows:[{name, low:{input, value}, high:{input, value}}], format?, outputName?, sort?:true (by swing), width?, source?}
       Each bar runs from the result at an input's low case to its high case; the line is the base case. The widest bar is the input that matters most. */
    { when: function (p) { return p.variant === 'tornado'; },
      render: function (t, p) {
        var F = function (v) { return fmt(v, p.format || {}); }, rows = p.rows.map(function (r) { return { r: r, sw: Math.abs(r.high.value - r.low.value) }; });
        if (p.sort !== false) rows.sort(function (a, b) { return b.sw - a.sw; });
        var all = [p.base.value]; p.rows.forEach(function (r) { all.push(r.low.value, r.high.value); });
        var nr = niceRange_g4(Math.min.apply(null, all), Math.max.apply(null, all), 6), W = p.width || 1000, LW = 200, SWC = 92, x0 = LW + 120, x1 = W - SWC - 120, RH = 40, BH = 24, T = 40, H = T + rows.length * RH + 30, s = '';
        var X = function (v) { return x0 + (x1 - x0) * (v - nr.min) / (nr.max - nr.min); }, bx = X(p.base.value), LO = fill_g4('series-2', 100), HI = fill_g4('series-1', 100);
        for (var g = 0; g <= nr.ticks; g++) { var gv = nr.min + (nr.max - nr.min) * g / nr.ticks; s += '<line class="grid" x1="' + X(gv) + '" x2="' + X(gv) + '" y1="' + (T - 6) + '" y2="' + (H - 26) + '"/>' + txt(X(gv), H - 10, F(gv), 'ax', 'middle'); }
        s += txt(0, 16, 'Input', 'lbl2') + txt(W, 16, 'Swing', 'lbl2', 'end') + halo(bx, 18, esc(p.base.label || ('Base case ' + F(p.base.value))), 'font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)', 'middle');
        rows.forEach(function (o, i) {
          var r = o.r, y = T + i * RH + (RH - BH) / 2, seg = [[r.low, LO, 'low'], [r.high, HI, 'high']];
          s += '<text x="0" y="' + (y + 16) + '" class="lbl">' + esc(r.name) + '</text>';
          seg.forEach(function (sg) { var v = sg[0].value, a = Math.min(bx, X(v)), w = Math.abs(X(v) - bx), same = (r.low.value - p.base.value) * (r.high.value - p.base.value) > 0, hh = same ? BH / 2 : BH, yy = same && sg[2] === 'high' ? y + BH / 2 : y;
            s += '<rect class="hit" x="' + a + '" y="' + yy + '" width="' + Math.max(1, w) + '" height="' + hh + '" style="fill:' + sg[1].fill + ';stroke:var(--paper);stroke-width:1" data-tip="' + esc('<b>' + strip_g4(r.name) + ': ' + sg[0].input + '</b>' + (p.outputName || 'Result') + ' ' + F(v) + ' (' + signed_g4(v - p.base.value, F) + ' vs base)') + '"/>';
            var left = X(v) < bx; s += '<text x="' + (X(v) + (left ? -6 : 6)) + '" y="' + (yy + hh / 2 + 4) + '" text-anchor="' + (left ? 'end' : 'start') + '" style="font-size:var(--fs-xs, 11px);fill:var(--text)"><tspan style="font-weight:800;fill:var(--ink)">' + F(v) + '</tspan> ' + esc(sg[0].input) + '</text>'; });
          s += '<text x="' + W + '" y="' + (y + 16) + '" text-anchor="end" style="font-size:var(--fs-md, 13px);font-weight:800;fill:var(--ink)">' + F(o.sw) + '</text>';
        });
        s += '<line x1="' + bx + '" x2="' + bx + '" y1="' + (T - 10) + '" y2="' + (H - 26) + '" style="stroke:var(--ink);stroke-width:2"/>';
        var r0 = mount(t, '<div class="vac-chart vac-tor">' + head_g4(p) + svgOpen_g4(W, H, p.label || ('Tornado chart, base case ' + F(p.base.value) + ': ' + rows.map(function (o) { return strip_g4(o.r.name) + ' from ' + F(o.r.low.value) + ' to ' + F(o.r.high.value); }).join('; '))) + s + '</svg>' + I.legend([{ text: 'Input at its low case', color: LO.fill, shape: 'sq' }, { text: 'Input at its high case', color: HI.fill, shape: 'sq' }]) + foot_g4(p, 'Each bar moves one input across its range while the others stay at base. Sorted by swing, widest first.') + viewData(['Input', 'Low case', (p.outputName || 'Result') + ' at low', 'High case', (p.outputName || 'Result') + ' at high', 'Swing'], rows.map(function (o) { return [strip_g4(o.r.name), o.r.low.input, F(o.r.low.value), o.r.high.input, F(o.r.high.value), F(o.sw)]; })) + '</div>');
        I.wireTips(r0); return r0;
      } }
  ]);

  /* ---------------------------------------------------------------------
     CC-05 BulletThreshold · v2 · Charts · comparison
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 10, Growth Planning Asset Library: variant 'meter' {variant:'meter', max, value, bands:[{to, label, tone:'under'|'in'|'over'}], whatIf?:{add, label},…
           when p.variant === 'meter'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.BulletThreshold = layers([
    /* ---------- BulletThreshold ----------
       props: {rows:[{label, sub, pct}], ref:100, refLabel, width, labelW} */
    function (t, p) {
      var W = p.width || 560, LW = p.labelW || 150, ref = p.ref || 100, mx = Math.max(ref * 1.3, Math.max.apply(null, p.rows.map(function (r) { return r.pct; })) * 1.15), x0 = LW, x1 = W - 110, sc = function (v) { return (x1 - x0) * v / mx; }, s = '', RH = 52;
      var H = p.rows.length * RH + 40;
      p.rows.forEach(function (r, i) {
        var y = i * RH + 14, ok = r.pct >= ref;
        s += labelBlock(0, y + 6, r.label, r.sub, 24) + rect(x0, y - 6, sc(r.pct), 20, ok ? 'ok' : 'warn', ' rx="2" class="hit" data-tip="' + esc('<b>' + strip_g4(r.label) + '</b>' + r.pct + '% · ' + (ok ? 'meets' : 'below') + ' the ' + ref + '% target') + '"') + '<text x="' + (x0 + sc(r.pct) + 8) + '" y="' + (y + 9) + '" class="val">' + r.pct + '%<tspan class="lbl2" style="font-weight:400"> ' + (ok ? '✓ meets' : 'below') + '</tspan></text>';
      });
      s += '<line class="ref" x1="' + (x0 + sc(ref)) + '" x2="' + (x0 + sc(ref)) + '" y1="0" y2="' + (H - 26) + '"/>' + txt(x0 + sc(ref), H - 8, p.refLabel || ('Target = ' + ref + '%'), 'lbl', 'middle');
      return chartWrap(t, svg(W, H, s, p.label), viewData(['Item', 'Result', 'Against ' + ref + '% target'], p.rows.map(function (r) { return [cell_g5(r.label), r.pct + '%', r.pct >= ref ? 'Meets' : 'Below by ' + (Math.round((ref - r.pct) * 10) / 10) + ' pts']; })));
    },
    /* ---------- CC-05 BulletThreshold v2: variant 'meter' ----------
       {variant:'meter', max, value, bands:[{to, label, tone:'under'|'in'|'over'}], whatIf?:{add, label}, parts?:[{label, v, color}], format?, title?, label?} */
    { when: function (p) { return p.variant === 'meter'; },
      render: function (t, p) {
        var W = p.width || 760, L = 10, R = 20, F = function (v) { return fmt(v, p.format || {}); }, X = function (v) { return L + (W - L - R) * v / p.max; }, s = '', from = 0;
        var TONE = { under: 'var(--panel)', in: 'color-mix(in srgb,var(--ok) 20%,var(--paper))', over: 'color-mix(in srgb,var(--warn) 18%,var(--paper))' };
        var bandOf = function (v) { var b = p.bands.filter(function (x) { return v <= x.to; })[0]; return b || p.bands[p.bands.length - 1]; };
        p.bands.forEach(function (b) { s += '<rect x="' + X(from) + '" y="34" width="' + (X(b.to) - X(from)) + '" height="40" style="fill:' + TONE[b.tone] + '"/><text x="' + ((X(from) + X(b.to)) / 2) + '" y="88" text-anchor="middle" class="lbl2">' + esc(b.label) + '</text>'; from = b.to; });
        [0].concat(p.bands.map(function (b) { return b.to; })).forEach(function (v) { s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="30" y2="78" style="stroke:var(--muted)"/><text x="' + X(v) + '" y="102" text-anchor="middle" class="ax">' + F(v) + '</text>'; });
        s += '<rect x="' + X(0) + '" y="46" width="' + (X(p.value) - X(0)) + '" height="16" rx="2" style="fill:var(--accent)"/>';
        var b0 = bandOf(p.value);
        s += '<text x="' + L + '" y="18" style="font-size:var(--fs-base, 14px);font-weight:800;fill:var(--ink)">' + F(p.value) + ' · ' + esc(b0.label) + '</text>';
        if (p.whatIf) { var v2 = p.value + p.whatIf.add, b2 = bandOf(v2); s += '<rect x="' + X(p.value) + '" y="46" width="' + (X(v2) - X(p.value)) + '" height="16" rx="2" style="fill:none;stroke:var(--warn);stroke-width:1.8;stroke-dasharray:4 3"/><text x="' + (W - R) + '" y="18" text-anchor="end" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:700;fill:var(--warn)">What if: ' + esc(p.whatIf.label) + ' → ' + F(v2) + ' · ' + esc(b2.label) + '</text>'; }
        var H = 112;
        if (p.parts) { var a = 0; s += '<text x="' + L + '" y="132" class="lbl2">Made up of</text>'; p.parts.forEach(function (pt) { var x0 = X(a), x1 = X(a + pt.v); s += '<rect x="' + (x0 + .5) + '" y="140" width="' + Math.max(1, x1 - x0 - 1) + '" height="20" rx="2" tabindex="0" style="fill:' + c(pt.color) + '" data-tip="' + esc('<b>' + pt.label + '</b>' + F(pt.v)) + '" aria-label="' + esc(pt.label + ': ' + F(pt.v)) + '"/>' + (x1 - x0 > String(pt.label).length * 6.6 + 14 ? '<text x="' + (x0 + 6) + '" y="154" style="font-size:var(--fs-xs, 11px);font-weight:700;fill:' + I.onFill(pt.color) + '">' + esc(pt.label) + '</text>' : ''); a += pt.v; }); H = 170; }
        var leg = p.parts ? I.legend(p.parts.map(function (pt) { return { text: pt.label + ' ' + F(pt.v), color: pt.color, shape: 'sq' }; })) : '';
        var r = mount(t, '<div class="vac-chart">' + head_b12(p) + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="img" aria-label="' + esc((p.label || 'Meter') + ': ' + F(p.value) + ', ' + b0.label + (p.whatIf ? '; what if ' + p.whatIf.label + ': ' + F(p.value + p.whatIf.add) + ', ' + bandOf(p.value + p.whatIf.add).label : '')) + '">' + s + '</svg>' + leg + '</div>');
        I.wireTips(r); return r;
      } }
  ]);

  /* ---------------------------------------------------------------------
     CC-06 DotRangePlot · v4 · Charts · comparison
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 8, gap fills, round 1: variant 'ci' — point estimates with confidence intervals (forest plot)
           when p.variant === 'ci'
       · build 5, Job Lead Tracker: variant 'ranges' — many floating ranges, coloured by group, estimates dashed, a reference line
           when p.variant === 'ranges'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.DotRangePlot = layers([
    /* ---------- DotRangePlot (v2) ----------
       props: {rows:[{label, sub, v, text}], min, max, step, zone, width, labelW, color}
       v2 variant:'benchmark' {series:[{name, color}x2], rows:[{label, sub, bench:{v | from,to, text}, ours:{...} | null, evidence:{kind, text}, note}], format}
       v2 variant:'dumbbell'  {series?, rows:[{label, sub, from, to, text, color} | {label, a, b}], min, max, step, format, zero} */
    function (t, p) {
      var f = F(p);
      if (p.variant === 'benchmark') {
        var S = p.series || [{ name: 'Benchmark', color: 'warn' }, { name: 'Ours', color: 'accent' }], bc = c(S[0].color), oc = c(S[1].color), mn = p.min || 0, mx = p.max || 100, TW = 440, pos = function (v) { return 14 + (TW - 50) * (v - mn) / (mx - mn); };
        function mark(m, col, below) { if (!m) return ''; var ty = below ? 40 : 14; if (m.from != null) return '<line x1="' + pos(m.from) + '" x2="' + pos(m.to) + '" y1="27" y2="27" stroke-width="9" stroke-linecap="round" style="stroke:' + col + '"/><text x="' + ((pos(m.from) + pos(m.to)) / 2) + '" y="' + ty + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:' + col + '">' + (m.text || f(m.from) + '–' + f(m.to)) + '</text>'; return '<circle cx="' + pos(m.v) + '" cy="27" r="7" stroke-width="2" style="fill:' + col + ';stroke:var(--paper)"/><text x="' + pos(m.v) + '" y="' + ty + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:' + col + '">' + (m.text || f(m.v)) + '</text>'; }
        var rows = p.rows.map(function (r) {
          var g = '<line x1="14" x2="' + (TW - 36) + '" y1="27" y2="27" stroke-width="6" stroke-linecap="round" style="stroke:var(--line)"/>' + mark(r.bench, bc, true) + (r.ours ? mark(r.ours, oc, false) : '<circle cx="' + (TW - 22) + '" cy="27" r="8" fill="none" stroke-width="2" stroke-dasharray="3 3" style="stroke:' + oc + '"><title>No published figure</title></circle>');
          if (r.ours && r.ours.v != null && r.bench && r.bench.v != null && r.delta !== false) { var d = r.ours.v - r.bench.v, good = r.lowerIsBetter ? d < 0 : d > 0; g += '<text x="' + (TW - 2) + '" y="31" text-anchor="end" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:' + c(good ? 'ok' : 'warn') + '">' + (good ? '▲ ' : '▼ ') + (d > 0 ? '+' : '−') + f(Math.abs(d)) + '</text>'; }
          return '<div class="r"><div class="l"><b>' + r.label + '</b>' + (r.sub ? '<small>' + r.sub + '</small>' : '') + '</div><svg viewBox="0 0 ' + TW + ' 50" class="vac-svg" role="img" aria-label="' + esc(r.label + ': ' + S[0].name + ' ' + (r.bench ? (r.bench.text || r.bench.v) : 'n/a') + ', ' + S[1].name + ' ' + (r.ours ? (r.ours.text || r.ours.v) : 'no published figure')) + '">' + g + '</svg><div class="e">' + (r.evidence ? I.badge(r.evidence.kind, r.evidence.text) : '') + (r.note ? '<p>' + r.note + '</p>' : '') + '</div></div>';
        }).join('');
        return mount(t, '<div class="vac-bench vac-chart"><div class="hd"><span>' + (p.heads ? p.heads[0] : 'Measure') + '</span><span>' + (p.heads ? p.heads[1] : S[0].name + ' vs ' + S[1].name) + '</span><span>' + (p.heads ? p.heads[2] : 'Evidence') + '</span></div>' + rows + '</div>' + I.legend([{ text: S[0].name, color: S[0].color }, { text: S[1].name, color: S[1].color }, { text: 'No published figure', color: S[1].color, shape: 'hollow' }]));
      }
      var W = p.width || 1000, LW = p.labelW || 300, x0 = LW, x1 = W - (p.variant === 'dumbbell' ? 110 : 20), sx = function (v) { return x0 + (x1 - x0) * (v - p.min) / (p.max - p.min); }, RH = p.variant === 'dumbbell' ? (p.rowH || 40) : 44, H = p.rows.length * RH + 50, s = '';
      if (p.zone) { var zc = c(p.zone.color || 'warn'); s += '<rect x="' + sx(p.zone.from) + '" y="4" width="' + (sx(p.zone.to) - sx(p.zone.from)) + '" height="' + (H - 34) + '" style="fill:' + zc + ';opacity:.12"/><line x1="' + sx(p.zone.from) + '" x2="' + sx(p.zone.from) + '" y1="4" y2="' + (H - 30) + '" style="stroke:' + zc + '" stroke-width="2"/>' + txt(sx(p.zone.from) + 8, 20, p.zone.label, 'lbl') .replace('class="lbl"', 'class="lbl" style="fill:' + zc + '"'); }
      for (var v = p.min; v <= p.max + 1e-9; v += (p.step || 10)) s += '<line class="grid" x1="' + sx(v) + '" x2="' + sx(v) + '" y1="4" y2="' + (H - 30) + '"/>' + txt(sx(v), H - 12, p.format ? f(v) : +v.toFixed(6), 'ax', 'middle');
      if (p.variant === 'dumbbell') {
        var SS = p.series || [{ name: 'A', color: 'accent' }, { name: 'B', color: 'series-7' }];
        if (p.min < 0) s += '<line x1="' + sx(0) + '" x2="' + sx(0) + '" y1="4" y2="' + (H - 30) + '" stroke-width="1.5" style="stroke:var(--ink)"/>';
        p.rows.forEach(function (r, i) {
          var y = i * RH + 30, col = c(r.color || p.color || 'accent');
          s += labelBlock(0, y + 4, r.label, r.sub, 44);
          if (r.a != null) { var ca = c(SS[0].color), cb = c(SS[1].color); s += '<line x1="' + sx(r.a) + '" x2="' + sx(r.b) + '" y1="' + y + '" y2="' + y + '" stroke-width="2" style="stroke:var(--line)"/><circle cx="' + sx(r.b) + '" cy="' + y + '" r="6" stroke-width="2" style="fill:var(--paper);stroke:' + cb + '" data-tip="' + esc('<b>' + r.label + '</b>' + SS[1].name + ': ' + f(r.b)) + '"/><circle cx="' + sx(r.a) + '" cy="' + y + '" r="7" style="fill:' + ca + '" data-tip="' + esc('<b>' + r.label + '</b>' + SS[0].name + ': ' + f(r.a)) + '"/>'; }
          else s += '<line x1="' + sx(r.from) + '" x2="' + sx(r.to) + '" y1="' + y + '" y2="' + y + '" stroke-width="7" stroke-linecap="round" style="stroke:' + col + '"/><circle cx="' + sx(r.from) + '" cy="' + y + '" r="7" style="fill:' + col + '"/><circle cx="' + sx(r.to) + '" cy="' + y + '" r="7" style="fill:' + col + '"/>' + txt(sx(r.to) + 14, y + 5, r.text || (f(r.from) + (r.to !== r.from ? '–' + f(r.to) : '')), 'val');
        });
        return chartWrap(t, svg(W, H, s, p.label), p.series ? I.legend([{ text: SS[0].name, color: SS[0].color }, { text: SS[1].name, color: SS[1].color, shape: 'hollow' }]) : '');
      }
      p.rows.forEach(function (r, i) {
        var y = i * RH + 34, col = c(r.color || p.color || 'accent');
        s += labelBlock(0, y, r.label, r.sub, 44) + '<line x1="' + x0 + '" x2="' + sx(r.v) + '" y1="' + (y - 4) + '" y2="' + (y - 4) + '" stroke-width="3" style="stroke:' + col + '"/><circle cx="' + sx(r.v) + '" cy="' + (y - 4) + '" r="8" style="fill:' + col + '"/>' + txt(sx(r.v) + 14, y + 1, r.text || r.v, 'val');
      });
      return chartWrap(t, svg(W, H, s, p.label));
    },
    /* CC-06 DotRangePlot v3: variant 'ranges' — many floating ranges, coloured by group, estimates dashed, a reference line */
    { when: function (p) { return p.variant === 'ranges'; },
      render: function (t, p) {
        var G = {}; (p.groups || []).forEach(function (g) { G[g.id] = g; });
        var root = I.el(t), sel = 'all';
        function draw() {
          var rows = p.rows.filter(function (r) { return sel === 'all' || r.group === sel; });
          var RH = p.rowH || 18, LW = p.labelW || 150, W = p.width || 640, F = function (v) { return fmt(v, p.format || {}); }, x0 = LW + 8, x1 = W - Math.max(16, String(F(p.max)).length * 3.6 + 6), H = rows.length * RH + 48;
          var sx = function (v) { return x0 + (x1 - x0) * (v - p.min) / (p.max - p.min); }, s = '';
          (function () { var st = p.step || (p.max - p.min) / 8, o = []; for (var v = p.min; v <= p.max + 1e-9; v += st) o.push(+v.toFixed(6)); return o; })().forEach(function (v) { var x = sx(v); s += '<line x1="' + x + '" x2="' + x + '" y1="18" y2="' + (H - 24) + '" style="stroke:var(--line)"/><text x="' + x + '" y="12" text-anchor="middle" style="font-size:var(--fs-xs, 11px);fill:var(--muted)">' + F(v) + '</text>'; });
          rows.forEach(function (r, i) {
            var y = 28 + i * RH + RH / 2, g = G[r.group] || {}, col = c(r.color || g.color || 'accent');
            s += '<text x="' + LW + '" y="' + (y + 4) + '" text-anchor="end" style="font-size:var(--fs-xs-plus, 11.5px);fill:var(--text)">' + esc(r.label) + '</text>';
            s += '<line x1="' + sx(r.from) + '" x2="' + Math.max(sx(r.to), sx(r.from) + 2) + '" y1="' + y + '" y2="' + y + '" stroke-linecap="round" tabindex="0" data-tip="' + esc('<b>' + r.label + '</b>' + F(r.from) + '–' + F(r.to) + (g.name ? ' · ' + g.name : '') + (r.est ? ' · estimated' : '') + (r.tip ? '<br>' + r.tip : '')) + '" aria-label="' + esc(r.label + ' ' + F(r.from) + ' to ' + F(r.to) + (r.est ? ', estimated' : '')) + '" style="stroke:' + col + ';stroke-width:' + (RH * 0.42) + (r.est ? ';stroke-dasharray:4 3;opacity:.85' : '') + '"/>';
            if (p.mid !== false) { var m = sx((r.from + r.to) / 2); s += '<line x1="' + m + '" x2="' + m + '" y1="' + (y - 3) + '" y2="' + (y + 3) + '" style="stroke:var(--paper);stroke-width:1.5"/>'; }
          });
          if (p.ref) { var rx = sx(p.ref.value); s += '<line x1="' + rx + '" x2="' + rx + '" y1="18" y2="' + (H - 24) + '" style="stroke:var(--ink);stroke-width:1.5;stroke-dasharray:3 3"/><text x="' + rx + '" y="' + (H - 8) + '" text-anchor="middle" style="font-size:var(--fs-xs-plus, 11.5px);font-weight:700;fill:var(--ink)">' + (p.ref.label || F(p.ref.value)) + '</text>'; }
          var leg = (p.groups || []).map(function (g) { return { text: g.name, color: g.color }; }); if (p.rows.some(function (r) { return r.est; })) leg.push({ text: 'Estimated (no posted range)', color: 'muted', shape: 'dash' });
          mount(root, (p.filter && p.groups ? chipRow([{ id: 'all', text: 'All' }].concat(p.groups.map(function (g) { return { id: g.id, text: g.name, color: g.color }; })), sel, 'Filter ranges') : '') + '<div class="vac-chart"><svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Ranges') + '">' + s + '</svg></div>' + (leg.length ? I.legend(leg) : ''));
          I.wireTips(root);
        }
        wireChips(root, function (f) { sel = f; draw(); var b = root.querySelector('[data-f="' + f + '"]'); if (b) b.focus(); });
        draw(); return root;
      } },
    /* CC-06 DotRangePlot v4: variant 'ci' — point estimates with confidence intervals (forest plot) */
    { when: function (p) { return p.variant === 'ci'; },
      render: function (t, p) {
        var F = function (v) { return fmt(v, p.format || {}); }, W = p.width || 760, L = p.labelW || 220, R = 150, RH = p.rowH || 40, H = p.rows.length * RH + 46, s = '';
        var x = function (v) { return L + (W - L - R) * (v - p.min) / (p.max - p.min); }, st = p.step || (p.max - p.min) / 5;
        for (var v = p.min; v <= p.max + 1e-9; v += st) { var xx = x(v); s += '<line x1="' + xx + '" x2="' + xx + '" y1="6" y2="' + (H - 30) + '" style="stroke:var(--line)"/><text x="' + xx + '" y="' + (H - 12) + '" text-anchor="middle" class="ax">' + F(+v.toFixed(6)) + '</text>'; }
        if (p.ref) { var rx = x(p.ref.value); s += '<line x1="' + rx + '" x2="' + rx + '" y1="2" y2="' + (H - 30) + '" class="ref"/><text x="' + (rx + 6) + '" y="' + (H - 34) + '" class="lbl2">' + (p.ref.label || '') + '</text>'; }
        p.rows.forEach(function (r, i) {
          var y = 14 + i * RH + RH / 2, col = c(r.color || p.color || 'accent'), fade = r.lo != null && p.ref && r.lo <= p.ref.value && r.hi >= p.ref.value;
          s += '<text x="' + (L - 14) + '" y="' + (y + 4) + '" text-anchor="end" class="lbl">' + esc(r.label) + '</text>' + (r.sub ? '<text x="' + (L - 14) + '" y="' + (y + 18) + '" text-anchor="end" class="lbl2">' + esc(r.sub) + '</text>' : '');
          s += '<line x1="' + x(r.lo) + '" x2="' + x(r.hi) + '" y1="' + y + '" y2="' + y + '" style="stroke:' + col + ';stroke-width:2.5"/><line x1="' + x(r.lo) + '" x2="' + x(r.lo) + '" y1="' + (y - 6) + '" y2="' + (y + 6) + '" style="stroke:' + col + ';stroke-width:2"/><line x1="' + x(r.hi) + '" x2="' + x(r.hi) + '" y1="' + (y - 6) + '" y2="' + (y + 6) + '" style="stroke:' + col + ';stroke-width:2"/>';
          s += '<rect x="' + (x(r.v) - 6) + '" y="' + (y - 6) + '" width="12" height="12" rx="2" tabindex="0" style="fill:' + (fade ? 'var(--paper)' : col) + ';stroke:' + col + ';stroke-width:2" data-tip="' + esc('<b>' + r.label + '</b>' + F(r.v) + ' (' + (p.level || '95%') + ' CI ' + F(r.lo) + ' to ' + F(r.hi) + ')' + (fade ? '<br>Interval crosses the reference' : '')) + '" aria-label="' + esc(r.label + ': ' + F(r.v) + ', interval ' + F(r.lo) + ' to ' + F(r.hi) + (fade ? ', crosses the reference line' : '')) + '"/>';
          s += '<text x="' + (W - R + 12) + '" y="' + (y + 4) + '" class="val" style="font-size:var(--fs-sm-plus, 12.5px)">' + F(r.v) + ' <tspan class="lbl2">[' + F(r.lo) + ', ' + F(r.hi) + ']</tspan></text>';
        });
        var root = mount(t, '<div class="vac-chart">' + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Estimates with confidence intervals') + '">' + s + '</svg><p class="vac-note">Square: estimate · line: ' + (p.level || '95%') + ' confidence interval · hollow square: the interval crosses ' + (p.ref ? (p.ref.label || 'the reference line') : 'the reference') + ', so the difference may be chance.</p>' + (I.viewData ? I.viewData(['Item', 'Estimate', 'Low', 'High'], p.rows.map(function (r) { return [r.label, F(r.v), F(r.lo), F(r.hi)]; })) : '') + '</div>');
        I.wireTips(root); return root;
      } }
  ]);

  /* ---------------------------------------------------------------------
     CC-07 FunnelBars · v2 · Charts · comparison
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 5, Job Lead Tracker: steps:true — stage list with share of the first stage and "moved on" rates between stages
           when p.steps
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.FunnelBars = layers([
    /* ---------- FunnelBars ----------
       props: {rows:[{label, sub, v, text, color}], width, labelW} */
    function (t, p) {
      var W = p.width || 720, LW = p.labelW || 190, x0 = LW, x1 = W, mx = p.rows[0].v, s = '', RH = 40, H = p.rows.length * RH;
      p.rows.forEach(function (r, i) {
        var y = i * RH + 4, w = Math.max(36, mx > 0 ? (x1 - x0) * r.v / mx : 0), col = r.color || ['accent', 'series-6', 'ok'][i % 3];
        s += txt(0, y + 13, r.label, 'lbl') + (r.sub ? txt(0, y + 27, r.sub, 'lbl2') : '') + rect(x0, y, w, 28, col, ' rx="4" class="hit" data-tip="' + esc('<b>' + strip_g4(r.label) + '</b>' + strip_g4(r.text) + (i && mx ? ' · ' + (Math.round(1000 * r.v / mx) / 10) + '% of ' + strip_g4(p.rows[0].label) : '')) + '"');
        var inside = w >= String(r.text).length * 8.5 + 20;
        s += '<text x="' + (inside ? x0 + 10 : x0 + w + 8) + '" y="' + (y + 19) + '" style="font-size:var(--fs-md, 13px);font-weight:800;fill:' + (inside ? I.onFill(col) : 'var(--ink)') + '">' + r.text + '</text>';
      });
      return chartWrap(t, svg(W, H, s, p.label), viewData(['Stage', 'Value', 'Share of first'], p.rows.map(function (r) { return [cell_g5(r.label), cell_g5(r.text), mx ? (Math.round(1000 * r.v / mx) / 10) + '%' : '—']; })));
    },
    /* CC-07 FunnelBars v2: steps:true — stage list with share of the first stage and "moved on" rates between stages */
    { when: function (p) { return p.steps; },
      render: function (t, p) {
        var top = p.rows[0].v || 1, h = '<ol class="vac-fs">';
        p.rows.forEach(function (r, i) {
          if (i) { var prev = p.rows[i - 1].v, rate = prev ? Math.round(100 * r.v / prev) : 0; h += '<li class="mv" aria-label="' + rate + '% moved on from ' + esc(p.rows[i - 1].label) + '"><span aria-hidden="true">↓ ' + rate + '% moved on</span></li>'; }
          var pct = Math.round(100 * r.v / top), col = r.color || p.color || 'accent';
          h += '<li class="st"><span class="lb"><b>' + r.label + '</b>' + (r.sub ? '<small>' + r.sub + '</small>' : '') + '</span><span class="tr"><i style="width:' + Math.max(r.v ? 2 : 0, pct) + '%;background:' + c(col) + '"></i><em style="color:' + (pct > 18 ? I.onFill(col) : 'var(--ink)') + (pct > 18 ? '' : ';left:calc(' + pct + '% + 8px)') + '">' + (r.text != null ? r.text : r.v) + '</em></span><span class="pc">' + pct + '%</span></li>';
        });
        return mount(t, h + '</ol>');
      } }
  ]);

  /* ---------------------------------------------------------------------
     CC-08 RadarChart · v1 · Charts · comparison
     First logged from Physitrack Prep Guide, OrthoPath prototype.
     --------------------------------------------------------------------- */
  /* ---------- CC-08 RadarChart ----------
     props: {axes:[{label, sub}], max, series:[{name, color, values:[...], on}], maxOn:4, width, height, format, note} */
  V.RadarChart = function (t, p) {
    var W = p.width || 560, H = p.height || 470, cx = W / 2, cy = H / 2 + 6, R = Math.min(W, H) / 2 - 92, n = p.axes.length, max = p.max || 4, lim = p.maxOn || 4, f = F_b5(p);
    var on = p.series.map(function (s, i) { return s.on != null ? !!s.on : i < 3; }), root = I.el(t), msg = '';
    function pt(i, v) { var a = -Math.PI / 2 + 2 * Math.PI * i / n, r = R * v / max; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
    function draw() {
      var s = '';
      for (var k = 1; k <= max; k++) s += '<polygon points="' + p.axes.map(function (_, i) { return pt(i, k).join(','); }).join(' ') + '" fill="none" class="grid"' + (k < max ? ' stroke-dasharray="3 4"' : '') + '/>';
      p.axes.forEach(function (ax, i) {
        var e = pt(i, max), l = pt(i, max * 1.2), cos = Math.cos(-Math.PI / 2 + 2 * Math.PI * i / n), anchor = Math.abs(cos) < 0.2 ? 'middle' : cos > 0 ? 'start' : 'end';
        s += '<line class="grid" x1="' + cx + '" y1="' + cy + '" x2="' + e[0] + '" y2="' + e[1] + '"/>';
        var ly = l[1] + (l[1] < cy - R * 0.5 ? -6 : l[1] > cy + R * 0.5 ? 12 : 4);
        s += txt(l[0], ly, ax.label, 'lbl', anchor) + (ax.sub ? txt(l[0], ly + 14, ax.sub, 'lbl2', anchor) : '');
      });
      for (var g = 1; g <= max; g++) s += txt(cx + 4, cy - R * g / max + 12, g, 'ax');
      p.series.forEach(function (se, si) {
        if (!on[si]) return; var col = c(se.color), pts = se.values.map(function (v, i) { return pt(i, v); });
        s += '<polygon points="' + pts.map(function (q) { return q.join(','); }).join(' ') + '" stroke-width="2.5" style="fill:' + col + ';fill-opacity:.1;stroke:' + col + '"/>';
        pts.forEach(function (q, i) { s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="5" stroke-width="2" style="fill:' + col + ';stroke:var(--paper)" data-tip="' + esc('<b>' + se.name + '</b>' + p.axes[i].label + ': ' + f(se.values[i]) + ' of ' + max) + '"/>'; });
      });
      var chips = '<div class="vac-chips" role="group" aria-label="Choose up to ' + lim + ' to compare">' + p.series.map(function (se, i) { return '<button type="button" class="vac-chip" data-i="' + i + '" aria-pressed="' + on[i] + '" style="--sw:' + c(se.color) + '"><i></i>' + se.name + '</button>'; }).join('') + '</div>';
      var table = viewData(['Measure'].concat(p.series.map(function (s) { return s.name; })), p.axes.map(function (ax, i) { return [ax.label].concat(p.series.map(function (s) { return f(s.values[i]); })); }), 'View ratings as a table');
      mount(root, chips + '<p class="vac-note" aria-live="polite" style="min-height:1.45em;margin:6px 0 0">' + msg + '</p><div class="vac-chart">' + I.svg(W, H, s, 'Radar of ' + n + ' measures for ' + p.series.filter(function (_, i) { return on[i]; }).map(function (s) { return s.name; }).join(', ')) + '</div>' + table + (p.note ? '<p class="vac-note">' + p.note + '</p>' : ''));
      I.wireTips(root);
      root.querySelector('.vac-chips').addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; var i = +b.dataset.i, count = on.filter(Boolean).length;
        if (!on[i] && count >= lim) { msg = 'Up to ' + lim + ' at once. Turn one off first.'; } else if (on[i] && count === 1) { msg = 'Keep at least one selected.'; } else { on[i] = !on[i]; msg = ''; }
        draw(); var nb = root.querySelector('[data-i="' + i + '"]'); if (nb) nb.focus();
      });
    }
    draw(); return root;
  };

  /* ---------------------------------------------------------------------
     CC-09 Distribution · v2 · Charts · comparison
     First logged from gap fills, round 1. Layers, newest checked first:
       · gap fills, round 4: variant 'aging' (how long items have waited, against an SLA line, late buckets hatched)
           when p.variant === 'aging'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  (function () {
    function q(a, f) { var s = a.slice().sort(function (x, y) { return x - y; }), i = (s.length - 1) * f, lo = Math.floor(i), hi = Math.ceil(i); return s[lo] + (s[hi] - s[lo]) * (i - lo); }
    /* ---------- CC-09 Distribution ----------
       props: {variant:'histogram'|'box'|'strip', title?, format?, min?, max?, binWidth? (histogram), series:[{name, values:[n], color?}], ref?:{value, label}, width?, label?} */
    V.Distribution = layers([
    function (t, p) {
        var v = p.variant || 'histogram', F = function (x) { return fmt(x, p.format || {}); }, W = p.width || 680, all = [];
        p.series.forEach(function (s) { all = all.concat(s.values); });
        var mn = p.min != null ? p.min : Math.min.apply(null, all), mx = p.max != null ? p.max : Math.max.apply(null, all);
        var L = 150, R = 24, x = function (val) { return L + (W - L - R) * (val - mn) / ((mx - mn) || 1); }, s = '', H, rows = [];
        var tk = 5, step = (mx - mn) / tk;
        if (v === 'histogram') {
          var bw = p.binWidth || (mx - mn) / 10, nb = Math.max(1, Math.ceil((mx - mn) / bw)), S = p.series[0], bins = Array(nb).fill(0);
          S.values.forEach(function (val) { var b = Math.min(nb - 1, Math.floor((val - mn) / bw)); if (b >= 0) bins[b]++; });
          var top = Math.max.apply(null, bins) || 1, ph = 200; H = ph + 70; L = 44;
          x = function (val) { return L + (W - L - R) * (val - mn) / ((mx - mn) || 1); };
          [0, 0.5, 1].forEach(function (f) { var y = 26 + ph - ph * f; s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" style="stroke:var(--line)"/><text x="' + (L - 6) + '" y="' + (y + 4) + '" text-anchor="end" class="ax">' + Math.round(top * f) + '</text>'; });
          bins.forEach(function (n, i) { var x0 = x(mn + i * bw), x1 = x(mn + (i + 1) * bw), h = ph * n / top; s += '<rect x="' + (x0 + 1) + '" y="' + (26 + ph - h) + '" width="' + Math.max(1, x1 - x0 - 2) + '" height="' + h + '" rx="2" tabindex="0" style="fill:' + c(S.color || 'accent') + '" data-tip="' + esc('<b>' + F(mn + i * bw) + '–' + F(mn + (i + 1) * bw) + '</b>' + n + ' items') + '" aria-label="' + esc(F(mn + i * bw) + ' to ' + F(mn + (i + 1) * bw) + ': ' + n) + '"/>'; rows.push([F(mn + i * bw) + '–' + F(mn + (i + 1) * bw), n]); });
          for (var k = 0; k <= tk; k++) { var tv = mn + step * k; s += '<text x="' + x(tv) + '" y="' + (26 + ph + 18) + '" text-anchor="middle" class="ax">' + F(tv) + '</text>'; }
          if (p.ref) { var rx = x(p.ref.value); s += '<line x1="' + rx + '" x2="' + rx + '" y1="20" y2="' + (26 + ph) + '" class="ref"/><text x="' + (rx + 6) + '" y="14" class="lbl" style="font-size:var(--fs-sm, 12px)">' + (p.ref.label || F(p.ref.value)) + '</text>'; }
          var med = q(S.values, 0.5); s += '<text x="' + L + '" y="' + (H - 6) + '" class="lbl2">n = ' + S.values.length + ' · median ' + F(med) + '</text>';
          return I.mount(t, '<div class="vac-chart">' + (p.title ? '<h3 class="vac-h3">' + p.title + '</h3>' : '') + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Histogram') + '">' + s + '</svg>' + (I.viewData ? I.viewData(['Range', 'Count'], rows) : '') + '</div>');
        }
        var RH = v === 'box' ? 46 : 40; H = p.series.length * RH + 44;
        p.series.forEach(function (S, i) {
          var y = 14 + i * RH + RH / 2, col = c(S.color || 'accent');
          s += '<text x="' + (L - 12) + '" y="' + (y + 4) + '" text-anchor="end" class="lbl">' + esc(S.name) + '</text>';
          if (v === 'box') {
            var q1 = q(S.values, .25), q2 = q(S.values, .5), q3 = q(S.values, .75), iq = q3 - q1, lo = Math.max(Math.min.apply(null, S.values), q1 - 1.5 * iq), hi = Math.min(Math.max.apply(null, S.values), q3 + 1.5 * iq);
            s += '<line x1="' + x(lo) + '" x2="' + x(hi) + '" y1="' + y + '" y2="' + y + '" style="stroke:var(--muted);stroke-width:1.5"/><line x1="' + x(lo) + '" x2="' + x(lo) + '" y1="' + (y - 7) + '" y2="' + (y + 7) + '" style="stroke:var(--muted);stroke-width:1.5"/><line x1="' + x(hi) + '" x2="' + x(hi) + '" y1="' + (y - 7) + '" y2="' + (y + 7) + '" style="stroke:var(--muted);stroke-width:1.5"/>';
            s += '<rect x="' + x(q1) + '" y="' + (y - 13) + '" width="' + Math.max(2, x(q3) - x(q1)) + '" height="26" rx="4" tabindex="0" style="fill:color-mix(in srgb,' + col + ' 28%,var(--paper));stroke:' + col + ';stroke-width:1.5" data-tip="' + esc('<b>' + S.name + '</b>Median ' + F(q2) + ' · middle half ' + F(q1) + '–' + F(q3) + ' · n=' + S.values.length) + '" aria-label="' + esc(S.name + ': median ' + F(q2) + ', middle half ' + F(q1) + ' to ' + F(q3)) + '"/><line x1="' + x(q2) + '" x2="' + x(q2) + '" y1="' + (y - 13) + '" y2="' + (y + 13) + '" style="stroke:var(--ink);stroke-width:3"/>';
            S.values.forEach(function (val) { if (val < lo || val > hi) s += '<circle cx="' + x(val) + '" cy="' + y + '" r="3.5" style="fill:var(--paper);stroke:' + col + ';stroke-width:1.5"/>'; });
            rows.push([S.name, S.values.length, F(q1), F(q2), F(q3)]);
          } else {
            S.values.forEach(function (val, j) { var jit = ((j * 7919) % 13 - 6) * 1.6; s += '<circle cx="' + x(val) + '" cy="' + (y + jit) + '" r="4" style="fill:' + col + ';opacity:.7"/>'; });
            var m = q(S.values, .5); s += '<line x1="' + x(m) + '" x2="' + x(m) + '" y1="' + (y - 14) + '" y2="' + (y + 14) + '" style="stroke:var(--ink);stroke-width:2.5"/>';
            rows.push([S.name, S.values.length, F(q(S.values, .25)), F(m), F(q(S.values, .75))]);
          }
        });
        for (var k2 = 0; k2 <= tk; k2++) { var tv2 = mn + step * k2; s += '<line x1="' + x(tv2) + '" x2="' + x(tv2) + '" y1="8" y2="' + (H - 30) + '" style="stroke:var(--line)"/><text x="' + x(tv2) + '" y="' + (H - 12) + '" text-anchor="middle" class="ax">' + F(tv2) + '</text>'; }
        if (p.ref) { var rx2 = x(p.ref.value); s += '<line x1="' + rx2 + '" x2="' + rx2 + '" y1="4" y2="' + (H - 30) + '" class="ref"/>'; }
        var leg = v === 'box' ? '<p class="vac-note">Box: middle half of values · heavy line: median · whiskers: range without outliers · hollow dots: outliers' + (p.ref ? ' · dashed line: ' + (p.ref.label || F(p.ref.value)) : '') + '</p>' : '<p class="vac-note">Each dot is one item · heavy line: median' + (p.ref ? ' · dashed line: ' + (p.ref.label || F(p.ref.value)) : '') + '</p>';
        var r = I.mount(t, '<div class="vac-chart">' + (p.title ? '<h3 class="vac-h3">' + p.title + '</h3>' : '') + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Distribution') + '">' + s + '</svg>' + leg + (I.viewData ? I.viewData(['Group', 'n', '25th', 'Median', '75th'], rows) : '') + '</div>');
        I.wireTips(r); return r;
    },
    /* ---------- CC-09 Distribution v2: variant 'aging' (how long items have waited, against an SLA) ----------
       {variant:'aging', title, caption?, buckets:[{label, n}], sla:{after:index of the last bucket inside the SLA, label}, unit?:'cases', width?, height?, source?} */
    { when: function (p) { return p.variant === 'aging'; },
      render: function (t, p) {
        var B0 = p.buckets, n = B0.length, tot = B0.reduce(function (a, b) { return a + b.n; }, 0) || 1, late = B0.reduce(function (a, b, i) { return a + (i > p.sla.after ? b.n : 0); }, 0), W = p.width || 900, H = p.height || 300, L = 50, R = 12, T = 30, Bm = 40, mx = I.niceMax(Math.max.apply(null, B0.map(function (b) { return b.n; }))), s = '', hid = I.nid('ag');
        var cw = (W - L - R) / n, Y = function (v) { return H - Bm - (H - Bm - T) * v / mx; };
        s += I.hatchDef(hid, 'warn');
        I.ticks(mx, 4).forEach(function (tk) { s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(tk) + '" y2="' + Y(tk) + '"/>' + txt(L - 8, Y(tk) + 4, fmt(tk), 'ax', 'end'); });
        B0.forEach(function (b, i) { var lt = i > p.sla.after, x = L + i * cw + cw * 0.14, w = cw * 0.72; s += '<rect class="hit" x="' + x + '" y="' + Y(b.n) + '" width="' + w + '" height="' + (H - Bm - Y(b.n)) + '" rx="3" style="fill:' + (lt ? 'url(#' + hid + ');stroke:var(--warn);stroke-width:1.5' : 'var(--accent)') + '" data-tip="' + esc('<b>' + b.label + '</b>' + fmt(b.n) + ' ' + (p.unit || '') + ' · ' + Math.round(100 * b.n / tot) + '%' + (lt ? ' · past SLA' : '')) + '"/>' + txt(x + w / 2, Y(b.n) - 6, fmt(b.n), 'val', 'middle') + txt(x + w / 2, H - Bm + 16, esc(b.label), 'ax', 'middle'); });
        var sx = L + (p.sla.after + 1) * cw; s += '<line x1="' + sx + '" x2="' + sx + '" y1="' + (T - 18) + '" y2="' + (H - Bm) + '" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:5 4"/>' + halo(sx + 6, T - 6, esc(p.sla.label || 'SLA'), 'font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)') + halo(sx + 6, T + 10, 'Past SLA →', 'font-size:var(--fs-xs, 11px);font-weight:800;fill:var(--warn)');
        s += '<line class="base" x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - Bm) + '" y2="' + (H - Bm) + '"/>';
        var head = '<p class="vac-age-k"><b>' + fmt(late) + '</b> of ' + fmt(tot) + ' ' + esc(p.unit || 'items') + ' (' + Math.round(100 * late / tot) + '%) are past the SLA.</p>';
        var r0 = mount(t, '<div class="vac-chart vac-age">' + head_g4(p) + head + I.svg(W, H, s, p.label || ('Age of open ' + (p.unit || 'items') + ': ' + B0.map(function (b) { return b.label + ' ' + b.n; }).join(', ') + '. ' + late + ' past the SLA.')) + I.legend([{ text: 'Within SLA', color: 'accent', shape: 'sq' }, { text: 'Past SLA (hatched)', color: 'warn', shape: 'hatch' }]) + foot_g4(p) + viewData(['Age', p.unit || 'Count', 'Share', 'SLA'], B0.map(function (b, i) { return [b.label, fmt(b.n), Math.round(100 * b.n / tot) + '%', i > p.sla.after ? 'Past' : 'Within']; })) + '</div>');
        I.wireTips(r0); return r0;
      } }
  ]);
  })();

  /* ---------------------------------------------------------------------
     CC-10 DivergingStacked · v1 · Charts · comparison
     First logged from gap fills, round 4. Layers, newest checked first:
       · gap fills, round 4: variant 'nps' — detractors, passives and promoters per segment, the NPS score on a −100…+100 track, and an optional 0–10 histogram
           when p.variant === 'nps'
       · otherwise: the default renderer (Likert and other ordered scales)
     --------------------------------------------------------------------- */
  (function () {
    var NEG = 'series-2', POS = 'series-1', NEU = 'series-7';
    /* Shades for one side, outermost (strongest) first: the outer step is solid, inner steps are tints. */
    function shades(col, k) { var out = []; for (var i = 0; i < k; i++) out.push(fill_g4(col, i === 0 ? 100 : Math.round(100 - 58 * i / Math.max(1, k - 1)))); return out; }
    function pctRow(vals) { var tot = vals.reduce(function (a, v) { return a + (v || 0); }, 0) || 1; return vals.map(function (v) { return 100 * (v || 0) / tot; }); }
    function r0(v) { return Math.round(v); }
    V.DivergingStacked = layers([
      /* ---------- CC-10 DivergingStacked ----------
         {title, caption?, levels:[labels, most negative first], rows:[{label, sub?, n?, values:[count or % per level], group?}], neutral?:'side'|'split'|'none',
          net?:true, sort?:'net', leftLabel?, rightLabel?, width?, source?, note?, label?} — an odd number of levels makes the middle one neutral */
      function (t, p) {
        var L = p.levels, nl = L.length, hasNeu = nl % 2 === 1, k = Math.floor(nl / 2), mode = hasNeu ? (p.neutral || 'side') : 'none';
        var negS = shades(NEG, k), posS = shades(POS, k), neuS = fill_g4(NEU, 28);
        var colOf = function (i) { return i < k ? negS[i] : (hasNeu && i === k) ? neuS : posS[nl - 1 - i]; };
        var rows = p.rows.map(function (r) { var pc = pctRow(r.values), neg = 0, pos = 0; for (var i = 0; i < k; i++) { neg += pc[i]; pos += pc[nl - 1 - i]; } return { r: r, pc: pc, neg: neg, pos: pos, neu: hasNeu ? pc[k] : 0, net: pos - neg }; });
        if (p.sort === 'net') rows.sort(function (a, b) { return (a.r.group || '') === (b.r.group || '') ? b.net - a.net : 0; });
        var W = p.width || 1000, LW = p.labelW || 240, netW = p.net === false ? 0 : 74, neuW = mode === 'side' ? 120 : 0, x0 = LW, x1 = W - netW - neuW - (neuW ? 24 : 8), mid = (x0 + x1) / 2, half = (x1 - x0) / 2;
        var ext = 0; rows.forEach(function (o) { var sp = mode === 'split' ? o.neu / 2 : 0; ext = Math.max(ext, o.neg + sp, o.pos + sp); });
        var M = Math.min(100, Math.max(25, Math.ceil(ext / 25) * 25)), sx = function (v) { return mid + half * v / M; };
        var RH = 38, BH = 22, top = 46, y = top, s = '', groupRows = 0;
        rows.forEach(function (o, i) { if (o.r.group && (i === 0 || rows[i - 1].r.group !== o.r.group)) groupRows++; });
        var H = top + rows.length * RH + groupRows * 26 + 8;
        for (var g = -M; g <= M + 1e-9; g += 25) s += '<line class="grid" x1="' + sx(g) + '" x2="' + sx(g) + '" y1="' + (top - 6) + '" y2="' + (H - 6) + '"/>' + txt(sx(g), top - 12, Math.abs(g) + '%', 'ax', 'middle');
        s += '<text x="' + (mid - 10) + '" y="14" text-anchor="end" class="lbl" style="fill:var(--ink)">← ' + esc(p.leftLabel || 'Negative') + '</text><text x="' + (mid + 10) + '" y="14" class="lbl" style="fill:var(--ink)">' + esc(p.rightLabel || 'Positive') + ' →</text>';
        if (neuW) s += txt(x1 + 24, 14, 'Neutral', 'lbl');
        if (netW) s += txt(W - 4, 14, 'Net', 'lbl', 'end');
        rows.forEach(function (o, i) {
          var r = o.r;
          if (r.group && (i === 0 || rows[i - 1].r.group !== r.group)) { s += '<text x="0" y="' + (y + 16) + '" style="font-size:var(--fs-xs, 11px);font-weight:800;letter-spacing:.07em;text-transform:uppercase;fill:var(--muted)">' + esc(r.group) + '</text>'; y += 26; }
          var by = y + (RH - BH) / 2;
          s += '<text x="0" y="' + (by + (r.sub ? 9 : 15)) + '" class="lbl">' + esc(r.label) + (r.n != null ? ' <tspan class="lbl2">n=' + fmt(r.n) + '</tspan>' : '') + '</text>' + (r.sub ? '<text x="0" y="' + (by + 24) + '" class="lbl2">' + esc(r.sub) + '</text>' : '');
          var segs = [], sp = mode === 'split' ? o.neu / 2 : 0, acc = -sp;
          for (var a = k - 1; a >= 0; a--) { segs.push({ i: a, from: acc - o.pc[a], to: acc }); acc -= o.pc[a]; }
          acc = sp; for (var b = k; b < nl; b++) { if (hasNeu && b === k) continue; segs.push({ i: b, from: acc, to: acc + o.pc[b] }); acc += o.pc[b]; }
          if (mode === 'split') segs.push({ i: k, from: -sp, to: sp });
          segs.forEach(function (sg) {
            var f = colOf(sg.i), xa = sx(sg.from), w = sx(sg.to) - xa, v = o.pc[sg.i];
            if (v <= 0) return;
            s += '<rect class="hit" x="' + xa + '" y="' + by + '" width="' + Math.max(0.5, w) + '" height="' + BH + '" style="fill:' + f.fill + ';stroke:var(--paper);stroke-width:2" data-tip="' + esc('<b>' + strip_g4(r.label) + '</b>' + L[sg.i] + ': ' + r0(v) + '%' + (r.n != null ? ' of ' + fmt(r.n) : '')) + '" aria-label="' + esc(strip_g4(r.label) + ', ' + L[sg.i] + ' ' + r0(v) + '%') + '"/>';
            if (w >= 30) s += '<text x="' + (xa + w / 2) + '" y="' + (by + 15) + '" text-anchor="middle" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:' + f.text + ';pointer-events:none">' + r0(v) + '</text>';
          });
          var lx = sx(-(o.neg + sp)) - 8, rx = sx(o.pos + sp) + 8;
          s += '<text x="' + lx + '" y="' + (by + 15) + '" text-anchor="end" class="val" style="font-size:var(--fs-sm, 12px)">' + r0(o.neg) + '%</text><text x="' + rx + '" y="' + (by + 15) + '" class="val" style="font-size:var(--fs-sm, 12px)">' + r0(o.pos) + '%</text>';
          if (neuW) { var nx = x1 + 24, nw = (neuW - 44) * o.neu / M; s += '<rect x="' + nx + '" y="' + by + '" width="' + Math.max(1, nw) + '" height="' + BH + '" style="fill:' + neuS.fill + '" data-tip="' + esc('<b>' + strip_g4(r.label) + '</b>' + L[k] + ': ' + r0(o.neu) + '%') + '"/><text x="' + (nx + nw + 6) + '" y="' + (by + 15) + '" style="font-size:var(--fs-sm, 12px);fill:var(--text)">' + r0(o.neu) + '%</text>'; }
          if (netW) s += '<text x="' + (W - 4) + '" y="' + (by + 15) + '" text-anchor="end" style="font-size:var(--fs-md, 13px);font-weight:800;fill:var(--ink)">' + signed_g4(r0(o.net)) + '</text>';
          y += RH;
        });
        s += '<line x1="' + mid + '" x2="' + mid + '" y1="' + (top - 6) + '" y2="' + (H - 6) + '" style="stroke:var(--ink);stroke-width:1.5"/>';
        var leg = I.legend(L.map(function (lv, i) { return { text: lv, color: colOf(i).fill, shape: 'sq' }; }));
        var extra = (mode === 'side' ? 'Neutral answers sit in their own column, so both sides start from the same zero. ' : mode === 'split' ? 'Neutral answers are split across the centre line. ' : '') + (netW ? 'Net = positive minus negative, in points. ' : '') + 'Rounded, so a row may not sum to 100.';
        var table = viewData(['Row', 'n'].concat(L).concat(netW ? ['Net'] : []), rows.map(function (o) { return [strip_g4(o.r.label), o.r.n != null ? fmt(o.r.n) : '—'].concat(o.pc.map(function (v) { return r0(v) + '%'; })).concat(netW ? [signed_g4(r0(o.net))] : []); }));
        var root = mount(t, '<div class="vac-chart vac-lk">' + head_g4(p) + svgOpen_g4(W, H, p.label || (strip_g4(p.title || 'Diverging stacked bars') + ': ' + rows.map(function (o) { return strip_g4(o.r.label) + ' ' + r0(o.pos) + '% ' + (p.rightLabel || 'positive') + ', ' + r0(o.neg) + '% ' + (p.leftLabel || 'negative'); }).join('; '))) + s + '</svg>' + leg + foot_g4(p, extra) + table + '</div>');
        I.wireTips(root); return root;
      },
      /* ---------- CC-10 DivergingStacked v1: variant 'nps' ----------
         {variant:'nps', title, caption?, rows:[{label, n?, detractors, passives, promoters} | {label, scores:[11 counts for 0…10]}], histogram?:{label, scores:[11 counts]}, sort?:'nps', source?} */
      { when: function (p) { return p.variant === 'nps'; },
        render: function (t, p) {
          var D = fill_g4(NEG, 100), P = fill_g4(NEU, 30), R = fill_g4(POS, 100);
          var rows = p.rows.map(function (r) { var d = r.detractors, pa = r.passives, pr = r.promoters, n = r.n; if (r.scores) { d = 0; pa = 0; pr = 0; r.scores.forEach(function (v, i) { if (i <= 6) d += v; else if (i <= 8) pa += v; else pr += v; }); n = n || d + pa + pr; } var tot = d + pa + pr || 1; return { r: r, n: n, d: 100 * d / tot, pa: 100 * pa / tot, pr: 100 * pr / tot, nps: Math.round(100 * pr / tot) - Math.round(100 * d / tot) }; });
          if (p.sort === 'nps') rows.sort(function (a, b) { return b.nps - a.nps; });
          var W = p.width || 1000, LW = 230, TW = 210, x0 = LW, x1 = W - TW - 30, RH = 40, BH = 22, top = 34, H = top + rows.length * RH + 6, s = '';
          var tx0 = x1 + 40, tx1 = W - 50, tsx = function (v) { return tx0 + (tx1 - tx0) * (v + 100) / 200; };
          s += txt(x0, 16, 'Share of respondents', 'lbl2') + txt(tx0, 16, 'NPS (−100 to +100)', 'lbl2');
          rows.forEach(function (o, i) {
            var y = top + i * RH, by = y + (RH - BH) / 2, sx = function (v) { return x0 + (x1 - x0) * v / 100; }, acc = 0;
            s += '<text x="0" y="' + (by + 15) + '" class="lbl">' + esc(o.r.label) + (o.n != null ? ' <tspan class="lbl2">n=' + fmt(o.n) + '</tspan>' : '') + '</text>';
            [['Detractors (0–6)', o.d, D], ['Passives (7–8)', o.pa, P], ['Promoters (9–10)', o.pr, R]].forEach(function (sg) {
              var xa = sx(acc), w = sx(acc + sg[1]) - xa; acc += sg[1]; if (sg[1] <= 0) return;
              s += '<rect class="hit" x="' + xa + '" y="' + by + '" width="' + w + '" height="' + BH + '" style="fill:' + sg[2].fill + ';stroke:var(--paper);stroke-width:2" data-tip="' + esc('<b>' + strip_g4(o.r.label) + '</b>' + sg[0] + ': ' + r0(sg[1]) + '%') + '"/>';
              if (w >= 34) s += '<text x="' + (xa + w / 2) + '" y="' + (by + 15) + '" text-anchor="middle" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:' + sg[2].text + ';pointer-events:none">' + r0(sg[1]) + '%</text>';
            });
            s += '<line x1="' + tx0 + '" x2="' + tx1 + '" y1="' + (by + BH / 2) + '" y2="' + (by + BH / 2) + '" style="stroke:var(--line);stroke-width:2"/><line x1="' + tsx(0) + '" x2="' + tsx(0) + '" y1="' + (by + 4) + '" y2="' + (by + BH - 4) + '" style="stroke:var(--muted);stroke-width:1.5"/>';
            s += '<circle cx="' + tsx(o.nps) + '" cy="' + (by + BH / 2) + '" r="6" style="fill:var(--ink);stroke:var(--paper);stroke-width:2"/><text x="' + (W - 4) + '" y="' + (by + 16) + '" text-anchor="end" style="font-size:var(--fs-lg, 16px);font-weight:800;fill:var(--ink)">' + signed_g4(o.nps) + '</text>';
          });
          s += txt(tsx(-100), H - 2, '−100', 'ax', 'middle') + txt(tsx(0), H - 2, '0', 'ax', 'middle') + txt(tsx(100), H - 2, '+100', 'ax', 'middle');
          var hist = '';
          if (p.histogram) {
            var hs = p.histogram.scores, tot = hs.reduce(function (a, v) { return a + v; }, 0) || 1, HW = 640, HH = 190, hx0 = 40, hx1 = HW - 10, hy0 = 22, hy1 = HH - 46, bw = (hx1 - hx0) / 11, mx = Math.max.apply(null, hs.map(function (v) { return 100 * v / tot; })), hm = I.niceMax(mx), h2 = '';
            var hst = hm <= 20 ? 5 : hm <= 50 ? 10 : 25, htk = []; for (var q = 0; q <= hm + 1e-9; q += hst) htk.push(q); htk.forEach(function (tk) { var yy = hy1 - (hy1 - hy0) * tk / hm; h2 += '<line class="grid" x1="' + hx0 + '" x2="' + hx1 + '" y1="' + yy + '" y2="' + yy + '"/>' + txt(hx0 - 6, yy + 4, tk + '%', 'ax', 'end'); });
            hs.forEach(function (v, i) { var pc = 100 * v / tot, f = i <= 6 ? D : i <= 8 ? P : R, xx = hx0 + i * bw + 3, yy = hy1 - (hy1 - hy0) * pc / hm; h2 += '<rect class="hit" x="' + xx + '" y="' + yy + '" width="' + (bw - 6) + '" height="' + (hy1 - yy) + '" rx="3" style="fill:' + f.fill + '" data-tip="' + esc('<b>Score ' + i + '</b>' + r0(pc) + '% (' + fmt(v) + ')') + '"/>' + txt(xx + (bw - 6) / 2, hy1 + 15, i, 'ax', 'middle'); });
            [[0, 6, 'Detractors'], [7, 8, 'Passives'], [9, 10, 'Promoters']].forEach(function (b) { var a = hx0 + b[0] * bw + 3, z = hx0 + (b[1] + 1) * bw - 3; h2 += '<path d="M' + a + ' ' + (hy1 + 24) + ' v5 H' + z + ' v-5" style="fill:none;stroke:var(--muted);stroke-width:1.2"/>' + txt((a + z) / 2, hy1 + 42, b[2], 'lbl2', 'middle'); });
            hist = '<div class="vac-nps-h" style="margin-top:18px"><p class="vac-note" style="margin:0 0 4px;color:var(--ink);font-weight:700">' + esc(p.histogram.label || 'All answers, 0–10') + '</p>' + I.svg(HW, HH, h2, 'Histogram of scores 0 to 10: ' + hs.map(function (v, i) { return i + ': ' + r0(100 * v / tot) + '%'; }).join(', ')) + '</div>';
          }
          var leg = I.legend([{ text: 'Detractors (0–6)', color: D.fill, shape: 'sq' }, { text: 'Passives (7–8)', color: P.fill, shape: 'sq' }, { text: 'Promoters (9–10)', color: R.fill, shape: 'sq' }]);
          var table = viewData(['Segment', 'n', 'Detractors', 'Passives', 'Promoters', 'NPS'], rows.map(function (o) { return [strip_g4(o.r.label), o.n != null ? fmt(o.n) : '—', r0(o.d) + '%', r0(o.pa) + '%', r0(o.pr) + '%', signed_g4(o.nps)]; }));
          var root = mount(t, '<div class="vac-chart vac-nps">' + head_g4(p) + svgOpen_g4(W, H, p.label || ('Net Promoter Score by segment: ' + rows.map(function (o) { return strip_g4(o.r.label) + ' ' + signed_g4(o.nps); }).join(', '))) + s + '</svg>' + leg + hist + foot_g4(p, 'NPS = % promoters minus % detractors, so it runs from −100 to +100. Passives count in the base but not the score.') + table + '</div>');
          I.wireTips(root); return root;
        } }
    ]);
  })();

  /* ---------------------------------------------------------------------
     PW-01 Waffle · v1 · Charts · part to whole
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- Waffle ----------
     props: {panels:[{title, items:[{v, label, sub, color}]}], of:100} */
  V.Waffle = function (t, p) {
    var of = p.of || 100;
    function grid(v, col) { var s = '<div style="display:grid;grid-template-columns:repeat(10,11px);gap:2px" role="img" aria-label="' + v + ' of ' + of + '">'; for (var i = 0; i < of; i++) { var f = Math.max(0, Math.min(1, v - i)); s += '<i style="width:11px;height:11px;border-radius:2px;background:' + (f >= 1 ? c(col) : f > 0 ? 'linear-gradient(90deg,' + c(col) + ' ' + f * 100 + '%,var(--line) ' + f * 100 + '%)' : 'var(--line)') + '"></i>'; } return s + '</div>'; }
    var html = '<div class="vac-grid" style="--n:' + p.panels.length + ';--g:20px">' + p.panels.map(function (pn) {
      return '<div style="background:var(--panel);border-radius:12px;padding:14px 16px"><h4 style="margin:0 0 12px;font-size:var(--fs-body, 15px);color:var(--ink)">' + pn.title + '</h4><div style="display:grid;grid-template-columns:repeat(' + pn.items.length + ',1fr);gap:16px">' + pn.items.map(function (it) {
        return '<div style="display:grid;grid-template-columns:auto 1fr;gap:2px 12px;align-items:start">' + '<div style="grid-row:span 3">' + grid(it.v, it.color) + '</div><b style="font-size:var(--fs-3xl, 26px);font-weight:800;color:color-mix(in srgb,' + c(it.color) + ' calc(65% * var(--text-mix, 1)),var(--ink));line-height:1">' + it.v + '<small style="display:block;font-size:var(--fs-xs, 11px);color:var(--muted);font-weight:600;margin-top:2px">of ' + of + '</small></b><p style="margin:6px 0 0;font-size:var(--fs-md-plus, 13.5px);font-weight:700;color:var(--ink)">' + String(it.label).replace(/(\w)-(\w)/g, '$1\u2011$2') + '</p><span style="font-size:var(--fs-sm, 12px);color:var(--muted)">' + String(it.sub || '').replace(/(\w)-(\w)/g, '$1\u2011$2') + '</span></div>';
      }).join('') + '</div></div>';
    }).join('') + '</div>';
    return mount(t, html + viewData(['Group', 'Item', 'Value'], [].concat.apply([], p.panels.map(function (pn) { return pn.items.map(function (it) { return [cell_g5(pn.title), cell_g5(it.label) + (it.sub ? ' <span style="color:var(--muted)">' + cell_g5(it.sub) + '</span>' : ''), it.v + ' of ' + of]; }); }))));
  };

  /* ---------------------------------------------------------------------
     PW-02 ProportionBar · v1 · Charts · part to whole
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- ProportionBar ----------
     props: {title, segments:[{v, label, text, desc, color}], variant:'inline'|'list', height, note} */
  V.ProportionBar = function (t, p) {
    var tot = p.segments.reduce(function (a, s) { return a + s.v; }, 0), H = p.height || 30;
    var bar = '<div style="display:flex;height:' + H + 'px;border-radius:6px;overflow:hidden;gap:2px" role="img" aria-label="' + esc(p.segments.map(function (s) { return s.label + ' ' + s.v; }).join(', ')) + '">' + p.segments.map(function (s) {
      return '<span data-tip="' + esc('<b>' + s.label + '</b>' + (s.text || s.v)) + '" style="flex:' + s.v / tot + ';background:' + c(s.color) + ';color:' + I.onFill(s.color) + ';display:grid;place-items:center;font-size:var(--fs-sm, 12px);font-weight:800;white-space:nowrap;overflow:hidden">' + (p.variant === 'list' ? '' : (s.inside != null ? s.inside : s.v)) + '</span>';
    }).join('') + '</div>';
    var below = p.variant === 'list'
      ? '<div style="display:grid;gap:10px;margin-top:16px">' + p.segments.map(function (s) { return '<div style="display:grid;grid-template-columns:14px 1fr;gap:10px"><i style="width:14px;height:14px;border-radius:3px;background:' + c(s.color) + ';margin-top:2px"></i><div><b style="font-size:var(--fs-md-plus, 13.5px);color:var(--ink)">' + s.label + ' · ' + (s.text || s.v) + '</b>' + (s.desc ? '<div style="font-size:var(--fs-sm, 12px);color:var(--muted)">' + s.desc + '</div>' : '') + '</div></div>'; }).join('') + '</div>'
      : I.legend(p.segments.map(function (s) { return { text: s.label + (s.text ? ' (' + s.text + ')' : ''), color: s.color }; }));
    var r = mount(t, (p.title ? '<p style="margin:0 0 8px;font-weight:700;font-size:var(--fs-md-plus, 13.5px);color:var(--ink)">' + p.title + '</p>' : '') + bar + below + (p.note ? '<p class="vac-note">' + p.note + '</p>' : '') + viewData(['Segment', 'Value', 'Share'], p.segments.map(function (sg) { return [cell_g5(sg.label), cell_g5(sg.text || sg.v), Math.round(100 * sg.v / tot) + '%']; })));
    I.wireTips(r); return r;
  };

  /* ---------------------------------------------------------------------
     PW-03 Sankey · v1 · Charts · part to whole
     First logged from Physitrack Prep Guide, OrthoPath prototype.
     --------------------------------------------------------------------- */
  /* ---------- PW-03 Sankey ----------
     props: {stages:[...], nodes:[{id, label, sub, stage, color}], links:[{from, to, v}], format, width, height, nodeW, gap} */
  V.Sankey = function (t, p) {
    var W = p.width || 680, H = p.height || 380, NW = p.nodeW || 14, gap = p.gap || 14, f = F_b5(p), N = {}, ns = p.stages.length, top = 24, s = '';
    p.nodes.forEach(function (n) { N[n.id] = n; n.inV = 0; n.outV = 0; });
    p.links.forEach(function (l) { N[l.from].outV += l.v; N[l.to].inV += l.v; });
    p.nodes.forEach(function (n) { n.v = Math.max(n.inV, n.outV); });
    var labelW = Math.max(p.labelW || 210, Math.max.apply(null, p.nodes.filter(function (n) { return n.stage === ns - 1; }).map(function (n) { return (String(n.label).length + String(f(n.v)).length + 1) * 7.1 + 30; }))), colX = function (k) { return k * (W - labelW - NW) / Math.max(1, ns - 1); };
    var cols = []; for (var k = 0; k < ns; k++) cols.push(p.nodes.filter(function (n) { return n.stage === k; }));
    var scale = Math.min.apply(null, cols.map(function (cl) { var tot = cl.reduce(function (a, n) { return a + n.v; }, 0); return (H - top - 6 - gap * (cl.length - 1)) / tot; }));
    cols.forEach(function (cl, k) { var y = top; cl.forEach(function (n) { n.x = colX(k); n.y = y; n.h = Math.max(2, n.v * scale); n.oy = n.y; n.iy = n.y; y += n.h + gap; }); });
    p.stages.forEach(function (st, k) { s += txt(colX(k) + (k === ns - 1 ? 0 : 0), 12, st.toUpperCase(), 'lbl2').replace('class="lbl2"', 'class="lbl2" style="font-size:var(--fs-2xs, 10.5px);font-weight:800;letter-spacing:.07em"'); });
    p.links.forEach(function (l) {
      var a = N[l.from], b = N[l.to], h = l.v * scale, x0 = a.x + NW, x1 = b.x, y0 = a.oy, y1 = b.iy, mx = (x0 + x1) / 2, col = c(l.color || b.color || a.color);
      s += '<path d="M' + x0 + ' ' + y0 + ' C' + mx + ' ' + y0 + ' ' + mx + ' ' + y1 + ' ' + x1 + ' ' + y1 + ' L' + x1 + ' ' + (y1 + h) + ' C' + mx + ' ' + (y1 + h) + ' ' + mx + ' ' + (y0 + h) + ' ' + x0 + ' ' + (y0 + h) + 'Z" class="vac-sk" style="fill:' + col + '" data-tip="' + esc('<b>' + a.label + ' → ' + b.label + '</b>' + f(l.v)) + '"/>';
      a.oy += h; b.iy += h;
    });
    var last = cols[ns - 1], minGap = 30, ly = last.map(function (n) { return n.y + n.h / 2; });
    for (var i = 1; i < ly.length; i++) if (ly[i] - ly[i - 1] < minGap) ly[i] = ly[i - 1] + minGap;
    var over = ly.length ? ly[ly.length - 1] + 14 - H : 0; if (over > 0) ly = ly.map(function (y) { return y - over; });
    p.nodes.forEach(function (n) {
      s += '<rect x="' + n.x + '" y="' + n.y + '" width="' + NW + '" height="' + n.h + '" rx="2" style="fill:' + c(n.color) + '"/>';
      if (n.stage === ns - 1) { var yy = ly[last.indexOf(n)]; if (Math.abs(yy - (n.y + n.h / 2)) > 3) s += '<line x1="' + (n.x + NW + 2) + '" y1="' + (n.y + n.h / 2) + '" x2="' + (n.x + NW + 8) + '" y2="' + yy + '" style="stroke:var(--muted)"/>'; s += txt(n.x + NW + 10, yy, n.label + ' ' + '<tspan style="font-weight:800">' + f(n.v) + '</tspan>', 'lbl') + (n.sub ? txt(n.x + NW + 10, yy + 14, n.sub, 'lbl2') : ''); }
      else { var inside = n.h > 34; s += halo(n.x + NW + 8, n.y + (inside ? 18 : n.h / 2 + 4), n.label, 'font-size:var(--fs-md, 13px);font-weight:700;fill:var(--ink)') + (inside || n.sub ? halo(n.x + NW + 8, n.y + (inside ? 33 : n.h / 2 + 18), (n.sub ? n.sub + ' · ' : '') + f(n.v), 'font-size:var(--fs-xs-plus, 11.5px);fill:var(--muted)') : ''); }
    });
    var table = viewData(['From', 'To', 'Value'], p.links.map(function (l) { return [N[l.from].label, N[l.to].label, f(l.v)]; }));
    return wrap(t, I.svg(W, H, s, p.label || 'Flow from ' + p.stages.join(' to ')), table);
  };

  /* ---------------------------------------------------------------------
     PW-04 Waterfall · v1 · Charts · part to whole
     First logged from Physitrack Prep Guide, OrthoPath prototype.
     --------------------------------------------------------------------- */
  /* ---------- PW-04 Waterfall ----------
     props: {steps:[{label, sub, v, kind:'total'|'delta'|'gap', color, tag}], format, width, height, ticks, min} */
  V.Waterfall = function (t, p) {
    var W = p.width || 1000, H = p.height || 360, f = F_b5(p), padL = 56, padB = 46, padT = 46, x0 = padL, x1 = W - 8, y0 = padT, y1 = H - padB, s = '', hid = I.nid('wf'), run = 0, items = [];
    p.steps.forEach(function (st) { var k = st.kind || 'delta', a, b; if (k === 'total') { a = 0; b = st.v; run = st.v; } else { a = run; b = run + st.v; run = b; } items.push({ st: st, k: k, a: a, b: b }); });
    var tk = p.ticks || 5, rawHi = Math.max.apply(null, items.map(function (i) { return Math.max(i.a, i.b); })), stp = niceMax(rawHi / tk), hi = Math.ceil(rawHi / stp) * stp, lo = Math.min(0, p.min != null ? p.min : Math.min.apply(null, items.map(function (i) { return Math.min(i.a, i.b); })));
    if (lo < 0) lo = -niceMax(-lo);
    var sy = function (v) { return y1 - (y1 - y0) * (v - lo) / (hi - lo); }, n = items.length, gw = (x1 - x0) / n, bw = Math.min(110, gw * 0.62);
    for (var v = lo; v <= hi + 1e-9; v += stp) { s += '<line class="grid" x1="' + x0 + '" x2="' + x1 + '" y1="' + sy(v) + '" y2="' + sy(v) + '"/>' + txt(x0 - 8, sy(v) + 4, f(v), 'ax', 'end'); }
    items.forEach(function (it, i) {
      var x = x0 + i * gw + (gw - bw) / 2, top = sy(Math.max(it.a, it.b)), h = Math.max(3, Math.abs(sy(it.a) - sy(it.b))), neg = it.b < it.a;
      var col = it.st.color || (it.k === 'total' ? 'ink' : it.k === 'gap' ? 'warn' : neg ? 'warn' : 'accent');
      if (it.k === 'gap') s += I.hatchDef(hid, col);
      if (i) { var prev = items[i - 1].b; s += '<line x1="' + (x - (gw - bw)) + '" x2="' + x + '" y1="' + sy(it.k === 'total' ? prev : it.a) + '" y2="' + sy(it.k === 'total' ? prev : it.a) + '" stroke-dasharray="3 3" style="stroke:var(--muted)"/>'; }
      s += '<rect class="hit" x="' + x + '" y="' + top + '" width="' + bw + '" height="' + h + '" rx="3" style="fill:' + (it.k === 'gap' ? 'url(#' + hid + ');stroke:' + c(col) : c(col)) + '"' + (it.k === 'gap' ? ' stroke-width="1.5" stroke-dasharray="4 3"' : '') + ' data-tip="' + esc('<b>' + it.st.label + '</b>' + (it.k === 'total' ? '' : (it.st.v > 0 ? '+' : '')) + f(it.st.v)) + '"/>';
      var lab = (it.k === 'total' ? '' : it.st.v > 0 ? '+' : '−') + f(Math.abs(it.st.v)), ly = neg ? sy(it.b) + 17 : top - 8;
      s += txt(x + bw / 2, ly, lab, 'val', 'middle');
      if (it.st.tag) s += '<text x="' + (x + bw / 2) + '" y="' + (neg ? ly + 15 : ly - 16) + '" text-anchor="middle" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:' + c(it.k === 'gap' ? 'warn' : 'muted') + '">' + it.st.tag + '</text>';
      I.wrapLines(it.st.label, Math.max(10, Math.floor(gw / 7.2))).slice(0, 2).forEach(function (l, k) { s += txt(x + bw / 2, y1 + 17 + k * 14, l, 'lbl', 'middle'); });
      if (it.st.sub) s += txt(x + bw / 2, y1 + 31 + (I.wrapLines(it.st.label, Math.floor(gw / 7.2)).length > 1 ? 14 : 0), it.st.sub, 'lbl2', 'middle');
    });
    s += '<line class="base" x1="' + x0 + '" x2="' + x1 + '" y1="' + sy(0) + '" y2="' + sy(0) + '"/>';
    var table = viewData(['Step', 'Change', 'Running total'], items.map(function (it) { return [it.st.label, it.k === 'total' ? '—' : (it.st.v > 0 ? '+' : '') + f(it.st.v), f(it.b)]; }));
    return wrap(t, I.svg(W, H + (p.steps.some(function (x) { return x.sub; }) ? 8 : 0), s, p.label || 'Bridge from ' + p.steps[0].label + ' to ' + p.steps[n - 1].label), table);
  };

  /* ---------------------------------------------------------------------
     PW-05 Donut · v1 · Charts · part to whole
     First logged from Physitrack Prep Guide, OrthoPath prototype.
     --------------------------------------------------------------------- */
  /* ---------- PW-05 Donut ----------
     props: {segments:[{label, v, text, color}], center:{value, label}, size, format, legendTitle} */
  V.Donut = function (t, p) {
    var S = p.size || 200, r = S / 2 - 4, w = p.stroke || Math.round(S * 0.16), rr = r - w / 2, C = 2 * Math.PI * rr, f = F_b5(p), segs = p.segments.slice(0, 7), tot = segs.reduce(function (a, s) { return a + s.v; }, 0), acc = 0, gap = segs.length > 1 ? 2 : 0, s = '';
    segs.forEach(function (sg) {
      var len = C * sg.v / tot, share = Math.round(100 * sg.v / tot);
      s += '<circle cx="' + S / 2 + '" cy="' + S / 2 + '" r="' + rr + '" fill="none" stroke-width="' + w + '" stroke-dasharray="' + Math.max(0, len - gap).toFixed(2) + ' ' + (C - Math.max(0, len - gap)).toFixed(2) + '" stroke-dashoffset="' + (-acc).toFixed(2) + '" transform="rotate(-90 ' + S / 2 + ' ' + S / 2 + ')" style="stroke:' + c(sg.color) + '" data-tip="' + esc('<b>' + sg.label + '</b>' + (sg.text || f(sg.v)) + ' · ' + share + '%') + '"/>';
      acc += len;
    });
    if (p.center) s += '<text x="' + S / 2 + '" y="' + (S / 2 + 2) + '" text-anchor="middle" style="font-size:' + Math.round(S / 8) + 'px;font-weight:800;fill:var(--ink)">' + p.center.value + '</text><text x="' + S / 2 + '" y="' + (S / 2 + 20) + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);fill:var(--muted)">' + (p.center.label || '') + '</text>';
    var leg = '<table class="vac-dl"><tbody>' + segs.map(function (sg) { return '<tr><td><i style="--sw:' + c(sg.color) + '"></i>' + sg.label + '</td><td class="v">' + (sg.text || f(sg.v)) + '</td><td class="pc">' + Math.round(100 * sg.v / tot) + '%</td></tr>'; }).join('') + '</tbody></table>';
    var r0 = mount(t, '<div class="vac-donut vac-chart"><div style="width:' + S + 'px;flex:none">' + I.svg(S, S, s, (p.label || 'Donut') + ': ' + segs.map(function (sg) { return sg.label + ' ' + Math.round(100 * sg.v / tot) + '%'; }).join(', ')) + '</div>' + leg + '</div>');
    I.wireTips(r0); return r0;
  };

  /* ---------------------------------------------------------------------
     PW-06 Treemap · v1 · Charts · part to whole
     First logged from gap fills, round 2.
     --------------------------------------------------------------------- */
  (function () {
    function squarify(items, x, y, w, h) {
      var out = [], tot = items.reduce(function (a, b) { return a + b.v; }, 0), rest = items.slice();
      function worst(row, side, area) { var s = row.reduce(function (a, b) { return a + b.a; }, 0), mx = Math.max.apply(null, row.map(function (r) { return r.a; })), mn = Math.min.apply(null, row.map(function (r) { return r.a; })); return Math.max(side * side * mx / (s * s), (s * s) / (side * side * mn)); }
      rest.forEach(function (it) { it.a = it.v / tot * w * h; });
      while (rest.length) {
        var side = Math.min(w, h), row = [rest[0]], i = 1;
        while (i < rest.length && worst(row.concat([rest[i]]), side) <= worst(row, side)) { row.push(rest[i]); i++; }
        var sa = row.reduce(function (a, b) { return a + b.a; }, 0), thick = sa / side, pos = 0;
        row.forEach(function (it) { var len = it.a / thick; if (w >= h) out.push({ it: it, x: x, y: y + pos, w: thick, h: len }); else out.push({ it: it, x: x + pos, y: y, w: len, h: thick }); pos += len; });
        if (w >= h) { x += thick; w -= thick; } else { y += thick; h -= thick; }
        rest = rest.slice(row.length);
      }
      return out;
    }
    /* ---------- PW-06 Treemap ----------
       {items:[{label, v, group?, color?}], groups?:[{id, name, color}], format?, width?, height?, title?, label?} — squarified */
    V.Treemap = function (t, p) {
      var W = p.width || 1000, H = p.height || 440, F = function (v) { return fmt(v, p.format || {}); }, G = {};
      (p.groups || []).forEach(function (g) { G[g.id] = g; });
      var items = p.items.map(function (it) { return { label: it.label, v: it.v, group: it.group, color: it.color || (G[it.group] ? G[it.group].color : 'accent') }; }).filter(function (it) { return it.v > 0; }).sort(function (a, b) { return b.v - a.v; });
      var tot = items.reduce(function (a, b) { return a + b.v; }, 0), s = '';
      squarify(items, 0, 0, W, H).forEach(function (b) {
        var it = b.it, pct = Math.round(100 * it.v / tot), fc = I.onFill(it.color), big = b.w > 84 && b.h > 42, mid = b.w > 54 && b.h > 24, gname = G[it.group] ? G[it.group].name : '';
        var lines = big ? I.wrapLines(it.label, Math.max(6, Math.floor((b.w - 16) / 7.4))).slice(0, 2) : [];
        s += '<g class="tm" tabindex="0" data-tip="' + esc('<b>' + it.label + '</b>' + F(it.v) + ' · ' + pct + '% of total' + (gname ? '<br>' + gname : '')) + '" aria-label="' + esc(it.label + ': ' + F(it.v) + ', ' + pct + '% of total' + (gname ? ', ' + gname : '')) + '"><rect x="' + (b.x + 1) + '" y="' + (b.y + 1) + '" width="' + Math.max(0, b.w - 2) + '" height="' + Math.max(0, b.h - 2) + '" rx="4" style="fill:' + c(it.color) + '"/>' +
          (big ? lines.map(function (ln, i) { return '<text x="' + (b.x + 9) + '" y="' + (b.y + 20 + i * 15) + '" style="font-size:var(--fs-md, 13px);font-weight:700;fill:' + fc + '">' + esc(ln) + '</text>'; }).join('') + '<text x="' + (b.x + 9) + '" y="' + (b.y + 20 + lines.length * 15 + 2) + '" style="font-size:var(--fs-sm, 12px);fill:' + fc + '">' + F(it.v) + ' · ' + pct + '%</text>' : mid ? '<text x="' + (b.x + 7) + '" y="' + (b.y + 17) + '" style="font-size:var(--fs-xs-plus, 11.5px);font-weight:700;fill:' + fc + '">' + pct + '%</text>' : '') + '</g>';
      });
      var leg = p.groups ? I.legend(p.groups.map(function (g) { return { text: g.name, color: g.color, shape: 'sq' }; })) : '';
      var r = mount(t, '<div class="vac-chart vac-tm">' + head_b11(p) + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Treemap') + '">' + s + '</svg>' + leg + '<p class="vac-note">Area is proportional to value. Small tiles show their figure on hover or focus, and in View data.</p>' + vd(['Item', 'Group', 'Value', 'Share'], items.map(function (it) { return [it.label, G[it.group] ? G[it.group].name : '', F(it.v), Math.round(100 * it.v / tot) + '%']; })) + '</div>');
      I.wireTips(r); return r;
    };
  })();


  /* ---------------------------------------------------------------------
     PW-07 Mosaic · v1 · Charts · part to whole
     First logged from gap fills, round 3.
     --------------------------------------------------------------------- */
  /* ---------- PW-07 Mosaic ----------
     {title, caption?, parts:[{name, color}], groups:[{label, values:[n per part]}], format?, totalFormat?, width?, height?, label?, source?}
     Column width = the group's total; segment height = each part's share within the group. */
  V.Mosaic = function (t, p) {
    var W = p.width || 1000, H = p.height || 340, gap = 4, F = function (v) { return fmt(v, p.format || {}); }, TF = function (v) { return fmt(v, p.totalFormat || p.format || {}); };
    var gs = p.groups.map(function (g) { return { label: g.label, values: g.values, tot: g.values.reduce(function (a, b) { return a + (b || 0); }, 0) }; });
    var grand = gs.reduce(function (a, b) { return a + b.tot; }, 0), avail = W - gap * (gs.length - 1), x = 0, s = '';
    gs.forEach(function (g) {
      var w = avail * g.tot / grand, y = 0, gpct = Math.round(100 * g.tot / grand);
      g.values.forEach(function (v, j) {
        if (!v) return; var pt = p.parts[j], h = H * v / g.tot, pct = Math.round(100 * v / g.tot), fc = I.onFill(pt.color);
        var lab = g.label + ', ' + pt.name + ': ' + F(v) + ' (' + pct + '% of ' + g.label + ')';
        s += '<g class="mo" tabindex="0" data-tip="' + esc('<b>' + g.label + ' · ' + pt.name + '</b>' + F(v) + ' · ' + pct + '% of the group') + '" aria-label="' + esc(lab) + '"><rect x="' + (x + 0.5) + '" y="' + (y + 0.5) + '" width="' + Math.max(0, w - 1) + '" height="' + Math.max(0, h - 1) + '" rx="2" style="fill:' + c(pt.color) + ';stroke:var(--paper);stroke-width:1"/>' +
          (w > 40 && h > 20 ? '<text x="' + (x + 8) + '" y="' + (y + 16) + '" style="font-size:var(--fs-sm, 12px);font-weight:700;fill:' + fc + '">' + pct + '%</text>' : '') + '</g>';
        y += h;
      });
      var lines = I.wrapLines(g.label, Math.max(4, Math.floor((w - 4) / 7))).slice(0, 2);
      s += lines.map(function (ln, i) { var rt = x + 2 + ln.length * 7.2 > W; return '<text x="' + (rt ? W : x + 2) + '"' + (rt ? ' text-anchor="end"' : '') + ' y="' + (H + 18 + i * 15) + '" class="lbl" style="font-size:var(--fs-sm-plus, 12.5px)">' + esc(ln) + '</text>'; }).join('');
      if (w > 46) { var _tt = TF(g.tot) + ' · ' + gpct + '%', _rt = x + 2 + String(_tt).length * 6.6 > W; s += '<text x="' + (_rt ? W : x + 2) + '"' + (_rt ? ' text-anchor="end"' : '') + ' y="' + (H + 18 + lines.length * 15) + '" class="lbl2">' + _tt + '</text>'; }
      x += w + gap;
    });
    var head = p.title ? '<h3 class="vac-h3">' + p.title + (p.caption ? '<small>' + p.caption + '</small>' : '') + '</h3>' : '';
    var leg = I.legend(p.parts.map(function (pt) { return { text: pt.name, color: pt.color, shape: 'sq' }; }));
    var rows = gs.map(function (g) { return [g.label, TF(g.tot) + ' (' + Math.round(100 * g.tot / grand) + '%)'].concat(g.values.map(function (v) { return v ? Math.round(100 * v / g.tot) + '%' : '–'; })); });
    var r = mount(t, '<div class="vac-chart vac-mo">' + head + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + (H + 52) + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Mosaic chart') + '">' + s + '</svg>' + leg +
      '<p class="vac-note">Column width shows each group’s size; segment height shows the mix within it. Small segments show their figure on hover or focus, and in View data.' + (p.source ? ' Source: ' + p.source : '') + '</p>' +
      I.viewData(['Group', 'Size'].concat(p.parts.map(function (pt) { return pt.name; })), rows) + '</div>');
    I.wireTips(r); return r;
  };
  /* ---------------------------------------------------------------------
     CT-01 ComboBarLine · v2 · Charts · change over time
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: variant 'capacity' (capacity against demand on one axis, shortfalls hatched)
           when p.variant === 'capacity'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  /* ---------- ComboBarLine (dual axis: the healthcare volume-and-rate chart) ----------
     props: {xs:[labels], bars:[{i, v, label, sub, color}], line:[{x (fractional index), v, label}], barMax, lineMax, barFormat, lineFormat, barTitle, lineTitle, width, height,
             v3: target:{v, label?, better?:'higher'|'lower'} (a goal on the line's axis, dashed), title, caption, source} */
  V.ComboBarLine = layers([
    function (t, p) {
      var W = p.width || 560, H = p.height || 300, padL = 52, padR = 56 + (p.target && p.target.label ? 0 : 0), padT = 28, padB = 44, x0 = padL, x1 = W - padR, y0 = padT, y1 = H - padB, s = '', n = p.xs.length;
      var bm = p.barMax || niceMax(Math.max.apply(null, p.bars.map(function (b) { return b.v; }))), lm = p.lineMax || niceMax(Math.max.apply(null, p.line.map(function (l) { return l.v; }).concat(p.target ? [p.target.v] : [])));
      var sx = function (i) { return x0 + (x1 - x0) * (i + 0.5) / n; }, sb = function (v) { return y1 - (y1 - y0) * v / bm; }, sl = function (v) { return y1 - (y1 - y0) * v / lm; };
      var bf = function (v) { return fmt(v, p.barFormat || {}); }, lf = function (v) { return fmt(v, p.lineFormat || {}); };
      ticks(bm, 3).forEach(function (tk, k) { s += '<line class="grid' + (k ? ' dash' : '') + '" x1="' + x0 + '" x2="' + x1 + '" y1="' + sb(tk) + '" y2="' + sb(tk) + '"/>' + txt(x0 - 8, sb(tk) + 4, bf(tk), 'ax', 'end') + '<text x="' + (x1 + 8) + '" y="' + (sb(tk) + 4) + '" class="ax" style="fill:' + c(p.lineColor || 'series-6') + '">' + lf(lm * tk / bm) + '</text>'; });
      s += txt(0, 12, p.barTitle || 'Bars', 'lbl2') + '<text x="' + (W - 2) + '" y="12" text-anchor="end" class="lbl2" style="fill:' + c(p.lineColor || 'series-6') + ';font-weight:700">' + (p.lineTitle || 'Line') + '</text>';
      var bw = Math.min(42, (x1 - x0) / n * 0.5);
      p.bars.forEach(function (b) { var x = sx(b.i) - bw / 2; s += rect(x, sb(b.v), bw, y1 - sb(b.v), b.color || p.barColor || 'series-7', ' rx="3" class="hit" data-tip="' + esc('<b>' + strip_g4(p.xs[b.i]) + '</b>' + (p.barTitle || 'Bars') + ': ' + (b.label || bf(b.v))) + '"') + (y1 - sb(b.v) > 26 && String(strip_g4(b.label || bf(b.v))).length * 7.2 + 6 <= bw ? '<text x="' + sx(b.i) + '" y="' + (y1 - 8) + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:' + I.onFill(b.color || p.barColor || 'series-7') + ';pointer-events:none">' + (b.label || bf(b.v)) + '</text>' : txt(sx(b.i), sb(b.v) - 7, b.label || bf(b.v), 'val', 'middle')); });
      p.xs.forEach(function (x, i) { s += txt(sx(i), y1 + 17, x, 'ax', 'middle'); });
      var lc = c(p.lineColor || 'series-6'), pts = p.line.map(function (l) { return sx(l.x) + ',' + sl(l.v); });
      if (p.target) { var ty = sl(p.target.v), tl = p.target.label || ('Target ' + lf(p.target.v)); s += '<line class="hit" x1="' + x0 + '" x2="' + x1 + '" y1="' + ty + '" y2="' + ty + '" stroke-width="1.5" stroke-dasharray="6 4" style="stroke:' + lc + '" data-tip="' + esc('<b>' + strip_g4(tl) + '</b>' + (p.lineTitle || 'Line') + ' goal: ' + lf(p.target.v)) + '"/>' + halo(x0 + 6, ty - 6, esc(strip_g4(tl)), 'font-size:var(--fs-xs-plus, 11.5px);font-weight:700;fill:' + lc); }
      s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke-width="2.5" style="stroke:' + lc + '"/>';
      p.line.forEach(function (l) { s += '<circle class="hit" cx="' + sx(l.x) + '" cy="' + sl(l.v) + '" r="5" style="fill:' + lc + ';stroke:var(--paper)" stroke-width="2" data-tip="' + esc('<b>' + strip_g4(p.xs[Math.round(l.x)] || '') + '</b>' + (p.lineTitle || 'Line') + ': ' + (l.label || lf(l.v))) + '"/>' + '<text x="' + sx(l.x) + '" y="' + (sl(l.v) - 10) + '" text-anchor="middle" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:' + lc + ';paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round">' + (l.label || lf(l.v)) + '</text>'; });
      s += '<line class="base" x1="' + x0 + '" x2="' + x1 + '" y1="' + y1 + '" y2="' + y1 + '"/>';
      var _leg = I.legend([{ text: strip_g4(p.barTitle || 'Bars') + ' (left axis)', color: p.barColor || 'series-7', shape: 'sq' }, { text: strip_g4(p.lineTitle || 'Line') + ' (right axis)', color: p.lineColor || 'series-6', shape: 'line' }].concat(p.target ? [{ text: strip_g4(p.target.label || ('Target ' + lf(p.target.v))) + ' (dashed)', color: p.lineColor || 'series-6', shape: 'line' }] : []));
      if (p.title) return wrap(t, head_g4(p) + svg(W, H, s, p.label) + _leg + foot_g4(p, p.target ? 'Bars read against the left axis, the line and its target against the right axis.' : 'Bars read against the left axis, the line against the right axis.'), viewData(['Period', esc(p.barTitle || 'Bars'), esc(p.lineTitle || 'Line')].concat(p.target ? ['Against target'] : []), p.xs.map(function (x, i) { var b = p.bars.filter(function (q) { return q.i === i; })[0], l = p.line.filter(function (q) { return Math.round(q.x) === i; })[0], hiGood = p.target && p.target.better !== 'lower'; return [cell_g5(x), b ? cell_g5(b.label || bf(b.v)) : '—', l ? cell_g5(l.label || lf(l.v)) : '—'].concat(p.target ? [l ? ((l.v >= p.target.v) === hiGood || l.v === p.target.v ? 'Meets' : 'Misses') : '—'] : []); })));
      return chartWrap(t, svg(W, H, s, p.label), _leg + viewData(['Period', esc(p.barTitle || 'Bars'), esc(p.lineTitle || 'Line')], p.xs.map(function (x, i) { var b = p.bars.filter(function (q) { return q.i === i; })[0], l = p.line.filter(function (q) { return Math.round(q.x) === i; })[0]; return [cell_g5(x), b ? cell_g5(b.label || bf(b.v)) : '—', l ? cell_g5(l.label || lf(l.v)) : '—']; })));
    },
    /* ---------- CT-01 ComboBarLine v2: variant 'capacity' (capacity against demand, one axis) ----------
       {variant:'capacity', title, caption?, periods:[labels], demand:[n], capacity:[n], unit?, format?, demandLabel?, capacityLabel?, projFrom?:index, width?, height?, source?}
       Both measures share one unit and one axis. Demand above capacity is hatched and its gap labelled. */
    { when: function (p) { return p.variant === 'capacity'; },
      render: function (t, p) {
        var F = function (v) { return fmt(v, p.format || {}); }, n = p.periods.length, W = p.width || 1000, H = p.height || 340, L = 56, R = Math.max(110, tw_g4(p.capacityLabel || 'Capacity', 12) + 22), T = 20, B = 34, mx = I.niceMax(Math.max.apply(null, p.demand.concat(p.capacity))), s = '', hid = I.nid('cp'), pf = p.projFrom == null ? n : p.projFrom;
        var cw = (W - L - R) / n, X = function (i) { return L + cw * i; }, Y = function (v) { return H - B - (H - B - T) * v / mx; }, gaps = [];
        s += I.hatchDef(hid, 'warn');
        I.ticks(mx, 4).forEach(function (tk) { s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(tk) + '" y2="' + Y(tk) + '"/>' + txt(L - 8, Y(tk) + 4, F(tk), 'ax', 'end'); });
        p.periods.forEach(function (pl, i) {
          var d = p.demand[i], cp = p.capacity[i], bx = X(i) + cw * 0.18, bw = cw * 0.64, pr = i >= pf, dc = 'var(--series-1)';
          s += '<rect x="' + bx + '" y="' + Y(Math.min(d, cp)) + '" width="' + bw + '" height="' + (H - B - Y(Math.min(d, cp))) + '" rx="2" style="fill:' + (pr ? 'color-mix(in srgb,' + dc + ' 30%,var(--paper))' : dc) + (pr ? ';stroke:' + dc + ';stroke-width:1.5;stroke-dasharray:4 3' : '') + '"/>';
          if (d > cp) { s += '<rect x="' + bx + '" y="' + Y(d) + '" width="' + bw + '" height="' + (Y(cp) - Y(d)) + '" rx="2" style="fill:url(#' + hid + ');stroke:var(--warn);stroke-width:1.5"/>' + halo(bx + bw / 2, Y(d) - 6, '−' + F(d - cp), 'font-size:var(--fs-xs, 11px);font-weight:800;fill:var(--warn)', 'middle'); gaps.push({ i: i, g: d - cp }); }
          s += '<rect class="hit" x="' + X(i) + '" y="' + T + '" width="' + cw + '" height="' + (H - B - T) + '" style="fill:transparent" data-tip="' + esc('<b>' + pl + (pr ? ' (projected)' : '') + '</b>' + (p.demandLabel || 'Demand') + ' ' + F(d) + '<br>' + (p.capacityLabel || 'Capacity') + ' ' + F(cp) + (d > cp ? '<br>Short by ' + F(d - cp) : '<br>Spare ' + F(cp - d))) + '"/>';
          s += txt(X(i) + cw / 2, H - 14, esc(pl), 'ax', 'middle');
        });
        var path = 'M' + X(0) + ' ' + Y(p.capacity[0]); p.capacity.forEach(function (cp, i) { path += ' V' + Y(cp) + ' H' + (X(i) + cw); });
        s += '<path d="' + path + '" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>' + halo(X(n - 1) + cw + 8, Y(p.capacity[n - 1]) + 4, esc(p.capacityLabel || 'Capacity'), 'font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)');
        if (pf < n) s += '<line x1="' + X(pf) + '" x2="' + X(pf) + '" y1="' + T + '" y2="' + (H - B) + '" style="stroke:var(--muted);stroke-dasharray:3 3"/>' + txt(X(pf) + 6, T + 10, 'Projected', 'lbl2');
        s += '<line class="base" x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - B) + '" y2="' + (H - B) + '"/>';
        var worst = gaps.slice().sort(function (a, b) { return b.g - a.g; })[0], sum = gaps.length ? 'Short in ' + gaps.length + ' of ' + n + ' periods' + (worst ? '; the biggest gap is ' + F(worst.g) + (p.unit ? ' ' + p.unit : '') + ' in ' + p.periods[worst.i] : '') + '.' : 'Capacity covers demand in every period.';
        var r0 = mount(t, '<div class="vac-chart vac-capd">' + head_g4(p) + I.svg(W, H, s, p.label || (strip_g4(p.title || 'Capacity against demand') + '. ' + sum)) + I.legend([{ text: p.demandLabel || 'Demand', color: 'series-1', shape: 'sq' }, { text: p.capacityLabel || 'Capacity', color: 'ink', shape: 'line' }, { text: 'Demand above capacity (shortfall)', color: 'warn', shape: 'hatch' }].concat(pf < n ? [{ text: 'Projected', color: 'series-1', shape: 'dash' }] : [])) + foot_g4(p, '<b>' + sum + '</b> One axis: both lines are in ' + esc(p.unit || 'the same unit') + '.') + viewData(['Period', p.demandLabel || 'Demand', p.capacityLabel || 'Capacity', 'Gap'], p.periods.map(function (pl, i) { var g = p.capacity[i] - p.demand[i]; return [pl + (i >= pf ? ' (proj.)' : ''), F(p.demand[i]), F(p.capacity[i]), g < 0 ? 'Short ' + F(-g) : 'Spare ' + F(g)]; })) + '</div>');
        I.wireTips(r0); return r0;
      } }
  ]);

  /* ---------------------------------------------------------------------
     CT-02 ProjectionColumns · v1 · Charts · change over time
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- ProjectionColumns (stacked, with reference lines) ----------
     props: {cats:[...], series:[{name, color, values:[...]}], refs:[{v, label, sub, color}], totals:true, format, width, height} */
  V.ProjectionColumns = function (t, p) {
    var W = p.width || 640, H = p.height || 260, padL = 54, padR = 150, padT = 24, padB = 30, x0 = padL, x1 = W - padR, y0 = padT, y1 = H - padB, s = '', f = F(p);
    var tot = p.cats.map(function (_, i) { return p.series.reduce(function (a, se) { return a + se.values[i]; }, 0); });
    var mx = p.max || niceMax(Math.max.apply(null, tot.concat((p.refs || []).map(function (r) { return r.v; })))), sy = function (v) { return y1 - (y1 - y0) * v / mx; };
    ticks(mx, 4).forEach(function (tk) { s += '<line class="grid" x1="' + x0 + '" x2="' + x1 + '" y1="' + sy(tk) + '" y2="' + sy(tk) + '"/>' + txt(x0 - 8, sy(tk) + 4, f(tk), 'ax', 'end'); });
    var gw = (x1 - x0) / p.cats.length, bw = Math.min(60, gw * 0.6);
    p.cats.forEach(function (cat, i) {
      var x = x0 + i * gw + (gw - bw) / 2, acc = 0;
      p.series.forEach(function (se, k) { var v = se.values[i]; if (v > 0) s += '<rect class="hit" x="' + x + '" y="' + sy(acc + v) + '" width="' + bw + '" height="' + (sy(acc) - sy(acc + v) - (k ? 0 : 0)) + '" rx="' + (k === p.series.length - 1 ? 3 : 0) + '" style="fill:' + c(se.color) + '" data-tip="' + esc('<b>' + cat + ' · ' + se.name + '</b>' + f(v)) + '"/>'; acc += v; });
      if (p.totals !== false) s += txt(x + bw / 2, sy(acc) - 7, f(acc), 'val', 'middle');
      s += txt(x + bw / 2, y1 + 18, cat, 'lbl', 'middle');
    });
    (p.refs || []).forEach(function (r) { var rc = c(r.color || 'warn'); s += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + sy(r.v) + '" y2="' + sy(r.v) + '" stroke-dasharray="5 4" stroke-width="1.5" style="stroke:' + rc + '"/><text x="' + (x1 + 8) + '" y="' + (sy(r.v) - 2) + '" style="font-size:var(--fs-md, 13px);font-weight:800;fill:' + rc + '">' + r.label + '</text>' + (r.sub ? '<text x="' + (x1 + 8) + '" y="' + (sy(r.v) + 13) + '" style="font-size:var(--fs-xs-plus, 11.5px);fill:' + rc + '">' + r.sub + '</text>' : ''); });
    s += '<line class="base" x1="' + x0 + '" x2="' + x1 + '" y1="' + y1 + '" y2="' + y1 + '"/>';
    return chartWrap(t, svg(W, H, s, p.label), I.legend(p.series.map(function (se) { return { text: se.name, color: se.color, shape: 'sq' }; })) + viewData(['Period'].concat(p.series.map(function (se) { return esc(se.name); }), ['Total']), p.cats.map(function (cat, i) { return [cell_g5(cat)].concat(p.series.map(function (se) { return f(se.values[i]); }), [f(tot[i])]); })));
  };

  /* ---------------------------------------------------------------------
     CT-03 TrendLine · v1 · Charts · change over time
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  (function () {
    function trendSvg(pts, col) {
      var W = 280, H = 110, x0 = 22, x1 = W - 22, y0 = 26, y1 = H - 30, vs = pts.map(function (q) { return q.v; }), lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs);
      var sx = function (i) { return x0 + (x1 - x0) * i / (pts.length - 1); }, sy = function (v) { return y1 - (y1 - y0) * (v - lo) / ((hi - lo) || 1); }, s = '', cc = c(col);
      for (var i = 1; i < pts.length; i++) s += '<line x1="' + sx(i - 1) + '" y1="' + sy(pts[i - 1].v) + '" x2="' + sx(i) + '" y2="' + sy(pts[i].v) + '" stroke-width="2.5" ' + (pts[i].proj ? 'stroke-dasharray="5 4" ' : '') + 'style="stroke:' + cc + '"/>';
      pts.forEach(function (q, i) { s += '<circle class="hit" cx="' + sx(i) + '" cy="' + sy(q.v) + '" r="5.5" stroke-width="2.5" style="stroke:' + cc + ';fill:' + (q.proj ? 'var(--paper)' : cc) + '" data-tip="' + esc('<b>' + strip_g4(q.x) + '</b>' + strip_g4(q.label) + (q.proj ? ' · projected' : ' · actual')) + '"/>' + txt(sx(i), sy(q.v) - 11, q.label, 'val', 'middle') + txt(sx(i), H - 8, q.x, 'ax', 'middle'); });
      return svg(W, H, s, pts.map(function (q) { return q.x + ' ' + q.label + (q.proj ? ' projected' : ''); }).join(', '));
    }
    /* ---------- TrendLine (actual → projection) ----------
       props: {cards:[{title, color, points:[{x, v, label, proj}], take, source}], cols} — points evenly spaced: label that spacing isn't to scale */
    V.TrendLine = function (t, p) {
      var r0 = mount(t, '<div class="vac-grid vac-chart" style="--n:' + (p.cols || 3) + ';--g:12px">' + p.cards.map(function (k) {
        return '<div style="border:1px solid var(--line);border-top:4px solid ' + c(k.color) + ';border-radius:10px;padding:12px 14px;background:var(--paper)"><h4 style="margin:0 0 4px;font-size:var(--fs-base, 14px);color:var(--ink)">' + k.title + '</h4>' + trendSvg(k.points, k.color) + (k.take ? '<p style="margin:6px 0 0;font-size:var(--fs-md, 13px);line-height:1.4">' + k.take + '</p>' : '') + (k.source ? '<p style="margin:6px 0 0;padding-top:6px;border-top:1px dashed var(--line);font-size:var(--fs-xs-plus, 11.5px);color:var(--muted)">' + k.source + '</p>' : '') + '</div>';
      }).join('') + '</div>' + viewData(['Measure', 'Point', 'Value', 'Kind'], [].concat.apply([], p.cards.map(function (k) { return k.points.map(function (q) { return [cell_g5(k.title), cell_g5(q.x), cell_g5(q.label), q.proj ? 'Projected' : 'Actual']; }); }))));
      I.wireTips(r0); return r0;
    };
  })();

  /* ---------------------------------------------------------------------
     CT-04 SlopeCard · v1 · Charts · change over time
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- SlopeCard ----------
     props: {cards:[{title, color, badge, from:{x, v, t}, to:{x, v, t}}], cols} */
  V.SlopeCard = function (t, p) {
    return mount(t, '<div class="vac-grid vac-chart" style="--n:' + (p.cols || 2) + ';--g:14px">' + p.cards.map(function (k) {
      var W = 260, H = 130, cc = c(k.color), lo = Math.min(k.from.v, k.to.v), hi = Math.max(k.from.v, k.to.v), sy = function (v) { return 92 - 60 * (v - lo * 0.6) / ((hi - lo * 0.6) || 1); };
      var s = '<line class="grid" x1="70" x2="70" y1="20" y2="104"/><line class="grid" x1="200" x2="200" y1="20" y2="104"/><line x1="70" y1="' + sy(k.from.v) + '" x2="200" y2="' + sy(k.to.v) + '" stroke-width="3" style="stroke:' + cc + '"/><circle cx="70" cy="' + sy(k.from.v) + '" r="6" stroke-width="2.5" style="fill:var(--paper);stroke:' + cc + '"/><circle cx="200" cy="' + sy(k.to.v) + '" r="7" style="fill:' + cc + '"/>' + txt(60, sy(k.from.v) + 5, k.from.t, 'val', 'end') + txt(212, sy(k.to.v) + 5, k.to.t, 'val') + txt(70, 124, k.from.x, 'ax', 'middle') + txt(200, 124, k.to.x, 'ax', 'middle');
      return '<div style="background:var(--panel);border-radius:12px;padding:12px 14px;border-top:4px solid ' + cc + '"><h4 style="margin:0;font-size:var(--fs-base, 14px);color:var(--ink);display:flex;justify-content:space-between;align-items:center;gap:8px">' + k.title + (k.badge ? '<em style="font-style:normal;font-size:var(--fs-sm-plus, 12.5px);font-weight:800;color:' + I.onFill(k.color) + ';background:' + cc + ';border-radius:999px;padding:2px 9px">' + k.badge + '</em>' : '') + '</h4>' + svg(W, H, s, k.title + ': ' + k.from.t + ' to ' + k.to.t) + '</div>';
    }).join('') + '</div>' + viewData(['Measure', 'From', 'To'], p.cards.map(function (k) { return [cell_g5(k.title), cell_g5(k.from.x) + ': ' + cell_g5(k.from.t || k.from.v), cell_g5(k.to.x) + ': ' + cell_g5(k.to.t || k.to.v)]; })));
  };

  /* ---------------------------------------------------------------------
     CT-05 RankShift · v2 · Charts · change over time
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: variant 'bump' (rank across many periods, highlighted items in colour)
           when p.variant === 'bump'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  /* ---------- RankShift (bump between two rankings) ----------
     props: {leftTitle, rightTitle, items:[{name, a, b, color}], riseIsBad:true, width} */
  V.RankShift = layers([
    function (t, p) {
      var n = p.items.length, W = p.width || 980, RH = 30, H = n * RH + 50, xl = W * 0.36, xr = W * 0.62, s = '';
      s += txt(xl, 16, p.leftTitle, 'lbl', 'end') + txt(xr, 16, p.rightTitle, 'lbl');
      var y = function (r) { return 40 + (r - 1) * RH; };
      p.items.forEach(function (it) {
        var up = it.b < it.a, bad = p.riseIsBad !== false ? up : !up, lc = it.a === it.b ? 'var(--series-7)' : bad ? c('warn') : c('ok'), w = 1.5 + Math.abs(it.a - it.b) * 0.5;
        s += '<line x1="' + xl + '" y1="' + y(it.a) + '" x2="' + xr + '" y2="' + y(it.b) + '" stroke-width="' + w + '" style="stroke:' + lc + ';opacity:.85"/>';
      });
      p.items.forEach(function (it) {
        var d = it.a - it.b, mark = d > 0 ? ' ▲' + d : d < 0 ? ' ▼' + (-d) : '';
        var _tp = ' class="hit" data-tip="' + esc('<b>' + strip_g4(it.name) + '</b>' + strip_g4(p.leftTitle) + ' #' + it.a + ' → ' + strip_g4(p.rightTitle) + ' #' + it.b) + '"';
        s += '<circle cx="' + xl + '" cy="' + y(it.a) + '" r="5.5" style="fill:' + c(it.color) + '"' + _tp + '/><circle cx="' + xr + '" cy="' + y(it.b) + '" r="5.5" style="fill:' + c(it.color) + '"' + _tp + '/>';
        s += txt(xl - 14, y(it.a) + 4, it.a + '. ' + it.name, 'ax', 'end').replace('class="ax"', 'class="ax" style="fill:var(--ink)"') + '<text x="' + (xr + 14) + '" y="' + (y(it.b) + 4) + '" style="font-size:var(--fs-sm, 12px);fill:var(--ink)">' + it.b + '. ' + it.name + '<tspan style="font-weight:800">' + mark + '</tspan></text>';
      });
      return chartWrap(t, svg(W, H, s, p.label), viewData(['Item', esc(strip_g4(p.leftTitle)), esc(strip_g4(p.rightTitle)), 'Change'], p.items.slice().sort(function (m, n) { return m.b - n.b; }).map(function (it) { var d = it.a - it.b; return [cell_g5(it.name), '#' + it.a, '#' + it.b, d > 0 ? 'Up ' + d : d < 0 ? 'Down ' + (-d) : 'No change']; })));
    },
    /* ---------- CT-05 RankShift v2: variant 'bump' (rank over many periods) ----------
       {variant:'bump', title, caption?, periods:[labels], items:[{name, ranks:[n|null]}], highlight?:[names, up to 4], width?, source?} — highlighted items in colour, the rest grey */
    { when: function (p) { return p.variant === 'bump'; },
      render: function (t, p) {
        var np = p.periods.length, n = p.items.length, W = p.width || 1000, LW = 170, RW = 190, T = 30, RH = 34, H = T + n * RH + 6, x0 = LW, x1 = W - RW, s = '', HL = p.highlight || [], cols = ['series-1', 'series-2', 'series-3', 'series-6'];
        var X = function (i) { return x0 + (x1 - x0) * i / Math.max(1, np - 1); }, Y = function (r) { return T + (r - 0.5) * RH; };
        p.periods.forEach(function (pl, i) { s += '<line class="grid" x1="' + X(i) + '" x2="' + X(i) + '" y1="' + (T - 4) + '" y2="' + (H - 4) + '"/>' + txt(X(i), 16, esc(pl), 'lbl2', 'middle'); });
        var order = p.items.slice().sort(function (a, b) { return (HL.indexOf(a.name) >= 0) - (HL.indexOf(b.name) >= 0); });
        order.forEach(function (it) {
          var hi = HL.indexOf(it.name), col = hi >= 0 ? c(it.color || cols[hi % 4]) : 'var(--series-7)', pts = [];
          it.ranks.forEach(function (r, i) { if (r != null) pts.push([X(i), Y(r), r, i]); });
          s += '<polyline points="' + pts.map(function (q) { return q[0] + ',' + q[1]; }).join(' ') + '" style="fill:none;stroke:' + col + ';stroke-width:' + (hi >= 0 ? 3.5 : 1.6) + ';opacity:' + (hi >= 0 ? 1 : .55) + ';stroke-linejoin:round"/>';
          pts.forEach(function (q) { s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (hi >= 0 ? 10 : 5) + '" style="fill:' + (hi >= 0 ? col : 'var(--paper)') + ';stroke:' + (hi >= 0 ? 'var(--paper)' : col) + ';stroke-width:2" data-tip="' + esc('<b>' + strip_g4(it.name) + '</b>' + p.periods[q[3]] + ': #' + q[2]) + '"/>' + (hi >= 0 ? '<text x="' + q[0] + '" y="' + (q[1] + 4) + '" text-anchor="middle" style="font-size:var(--fs-2xs, 10.5px);font-weight:800;fill:' + I.onFill(it.color || cols[hi % 4]) + ';pointer-events:none">' + q[2] + '</text>' : ''); });
          var f = pts[0], l = pts[pts.length - 1], wt = hi >= 0 ? 800 : 400, tc = hi >= 0 ? 'var(--ink)' : 'var(--muted)', d = f[2] - l[2];
          s += '<text x="' + (f[0] - 16) + '" y="' + (f[1] + 4) + '" text-anchor="end" style="font-size:var(--fs-sm, 12px);font-weight:' + wt + ';fill:' + tc + '">' + esc(it.name) + '</text>';
          s += '<text x="' + (l[0] + 16) + '" y="' + (l[1] + 4) + '" style="font-size:var(--fs-sm, 12px);font-weight:' + wt + ';fill:' + tc + '">' + esc(it.name) + (d ? ' <tspan style="font-weight:800;fill:var(--ink)">' + (d > 0 ? '▲' : '▼') + Math.abs(d) + '</tspan>' : '') + '</text>';
        });
        var r0 = mount(t, '<div class="vac-chart vac-bump">' + head_g4(p) + svgOpen_g4(W, H, p.label || ('Rank over time: ' + p.items.map(function (it) { var a = it.ranks.filter(function (x) { return x != null; }); return strip_g4(it.name) + ' from #' + a[0] + ' to #' + a[a.length - 1]; }).join('; '))) + s + '</svg>' + (HL.length ? I.legend(HL.map(function (h, i) { var it = p.items.filter(function (x) { return x.name === h; })[0] || {}; return { text: h, color: it.color || cols[i % 4], shape: 'line' }; }).concat([{ text: 'Others', color: 'series-7', shape: 'line' }])) : '') + foot_g4(p, 'Rank 1 is at the top. ▲▼ = places gained or lost from first to last period.') + viewData(['Item'].concat(p.periods), p.items.map(function (it) { return [strip_g4(it.name)].concat(it.ranks.map(function (r) { return r == null ? '—' : '#' + r; })); })) + '</div>');
        I.wireTips(r0); return r0;
      } }
  ]);

  /* ---------------------------------------------------------------------
     CT-06 LineChart · v3 · Charts · change over time
     First logged from Physitrack Prep Guide, OrthoPath prototype. Layers, newest checked first:
       · gap fills, round 4: variant 'spider' (output as each input moves), 'yoy' (this year against earlier years), 'index' (rebased to 100), 'control' (control chart with signals)
           when p.variant === 'spider' | 'yoy' | 'index' | 'control'
       · gap fills, round 4, default and area edits: fan (nested forecast ranges), x.labels or an x.format function, series faint/bold; area startLabels (cohort layer cake) and measure (band thickness bracket)
       · build 9, gap fills, round 2: variant 'area' (stacked areas) {variant:'area', x:{min, max, step, format?}, y?:{max?, format?}, series:[{name,…
           when p.variant === 'area'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.LineChart = layers([
    /* ---------- CT-06 LineChart ----------
       props: {x:{min, max, step, format}, y:{min, max, ticks, format}, series:[{name, color, points:[{x, v, est, proj, label}], area, endLabel}],
               bands:[{from, to, label, color}], envelope:{lower:[{x,v}], upper:[{x,v}], label, color}, refs:[{v, label, color}], today, annotations:[{x, v, text, side}], width, height} */
    function (t, p) {
      var W = p.width || 1000, H = p.height || 380, hasBands = p.bands && p.bands.length, padL = 58, padR = p.padR != null ? p.padR : 110, padT = hasBands ? 40 : 18, padB = 32, x0 = padL, x1 = W - padR, y0 = padT, y1 = H - padB, s = '', fy, fx = function (v) { if (p.x.labels) { var lb = p.x.labels[Math.round(v - p.x.min)]; return lb != null ? lb : v; } return typeof p.x.format === 'function' ? p.x.format(v) : p.x.format ? fmt(v, p.x.format) : v; };
      fy = function (v) { return fmt(v, (p.y && p.y.format) || {}); };
      var allv = []; p.series.forEach(function (se) { se.points.forEach(function (q) { allv.push(q.v); }); }); if (p.envelope) p.envelope.upper.concat(p.envelope.lower).forEach(function (q) { allv.push(q.v); }); (p.refs || []).forEach(function (r) { allv.push(r.v); }); if (p.fan) p.fan.bands.forEach(function (fb) { fb.upper.concat(fb.lower).forEach(function (q) { allv.push(q.v); }); });
      var ymin = p.y && p.y.min != null ? p.y.min : Math.min(0, Math.min.apply(null, allv)), ymax = p.y && p.y.max != null ? p.y.max : niceMax(Math.max.apply(null, allv));
      var sx = function (v) { return x0 + (x1 - x0) * (v - p.x.min) / (p.x.max - p.x.min); }, sy = function (v) { return y1 - (y1 - y0) * (v - ymin) / (ymax - ymin); };
      (p.bands || []).forEach(function (b) { var bc = c(b.color || 'accent'); s += '<rect x="' + sx(b.from) + '" y="' + (y0 - 30) + '" width="' + (sx(b.to) - sx(b.from) - 3) + '" height="20" rx="4" style="fill:color-mix(in srgb,' + bc + ' 18%,var(--paper))"/><text x="' + (sx(b.from) + 8) + '" y="' + (y0 - 16) + '" style="font-size:var(--fs-xs-plus, 11.5px);font-weight:800;fill:color-mix(in srgb,' + bc + ' calc(70% * var(--text-mix, 1)),var(--ink))">' + b.label + '</text>'; });
      var nt = (p.y && p.y.ticks) || 5; for (var i = 0; i <= nt; i++) { var v = ymin + (ymax - ymin) * i / nt; s += '<line class="grid" x1="' + x0 + '" x2="' + x1 + '" y1="' + sy(v) + '" y2="' + sy(v) + '"/>' + txt(x0 - 8, sy(v) + 4, fy(v), 'ax', 'end'); }
      for (var xv = p.x.min; xv <= p.x.max + 1e-9; xv += (p.x.step || 1)) s += txt(sx(xv), y1 + 18, fx(xv), 'ax', 'middle');
      if (p.today != null) s += '<rect x="' + sx(p.today) + '" y="' + y0 + '" width="' + (x1 - sx(p.today)) + '" height="' + (y1 - y0) + '" style="fill:var(--panel);opacity:.7"/><line x1="' + sx(p.today) + '" x2="' + sx(p.today) + '" y1="' + y0 + '" y2="' + y1 + '" stroke-dasharray="4 3" style="stroke:var(--accent)"/>' + txt(sx(p.today) + 5, y0 + 13, p.todayLabel || 'Today', 'lbl2').replace('class="lbl2"', 'class="lbl2" style="fill:var(--accent);font-weight:700"');
      if (p.envelope) { var e = p.envelope, ec = c(e.color || 'series-7'); s += '<path d="M' + e.upper.map(function (q) { return sx(q.x) + ' ' + sy(q.v); }).join(' L') + ' L' + e.lower.slice().reverse().map(function (q) { return sx(q.x) + ' ' + sy(q.v); }).join(' L') + 'Z" style="fill:' + ec + ';opacity:.16"/>'; if (e.label) s += halo(sx(e.upper[e.upper.length - 1].x) + 8, sy(e.upper[e.upper.length - 1].v) + 4, e.label, 'font-size:var(--fs-xs-plus, 11.5px);fill:var(--muted)'); }
      /* v3: fan — nested forecast ranges (outermost first), each a band from lower to upper */
      if (p.fan) { var fc = c(p.fan.color || 'accent'), nb = p.fan.bands.length; p.fan.bands.forEach(function (fb, bi) { var op = (0.12 + 0.16 * bi / Math.max(1, nb - 1)).toFixed(2); s += '<path d="M' + fb.upper.map(function (q) { return sx(q.x) + ' ' + sy(q.v); }).join(' L') + ' L' + fb.lower.slice().reverse().map(function (q) { return sx(q.x) + ' ' + sy(q.v); }).join(' L') + 'Z" style="fill:' + fc + ';opacity:' + op + '"/>'; var lu = fb.upper[fb.upper.length - 1], ll = fb.lower[fb.lower.length - 1]; s += halo(sx(lu.x) + 8, sy(lu.v) + 4, fy(ll.v) + '–' + fy(lu.v) + ' <tspan style="font-weight:400">' + esc(fb.label) + '</tspan>', 'font-size:var(--fs-xs-plus, 11.5px);font-weight:700;fill:var(--muted)'); }); }
      (p.refs || []).forEach(function (r) { var rc = c(r.color || 'warn'); s += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + sy(r.v) + '" y2="' + sy(r.v) + '" stroke-dasharray="6 4" stroke-width="1.5" style="stroke:' + rc + '"/>' + halo(x0 + 6, sy(r.v) - 6, r.label, 'font-size:var(--fs-sm, 12px);font-weight:800;fill:' + rc); });
      var ends = [];
      p.series.forEach(function (se) {
        var col = c(se.color || 'accent'), pts = se.points;
        if (se.area) s += '<path d="M' + sx(pts[0].x) + ' ' + sy(Math.max(ymin, 0)) + ' L' + pts.map(function (q) { return sx(q.x) + ' ' + sy(q.v); }).join(' L') + ' L' + sx(pts[pts.length - 1].x) + ' ' + sy(Math.max(ymin, 0)) + 'Z" style="fill:' + col + ';opacity:.12"/>';
        for (var k = 1; k < pts.length; k++) s += '<line x1="' + sx(pts[k - 1].x) + '" y1="' + sy(pts[k - 1].v) + '" x2="' + sx(pts[k].x) + '" y2="' + sy(pts[k].v) + '" stroke-width="' + (se.bold ? 3.5 : 2.5) + '" stroke-linecap="round"' + (pts[k].proj ? ' stroke-dasharray="6 5"' : '') + ' style="stroke:' + col + (se.faint ? ';opacity:' + se.faint : '') + '"/>';
        pts.forEach(function (q) { var hollow = q.est || q.proj; if (se.dots === false && !hollow && !q.label) return; s += '<circle cx="' + sx(q.x) + '" cy="' + sy(q.v) + '" r="' + (hollow ? 5 : 4.5) + '" stroke-width="2.2" style="fill:' + (hollow ? 'var(--paper)' : col) + ';stroke:' + col + '" data-tip="' + esc('<b>' + se.name + ' · ' + fx(q.x) + '</b>' + fy(q.v) + (q.proj ? ' (projected)' : q.est ? ' (estimated)' : '')) + '"/>'; if (q.label) s += halo(sx(q.x), sy(q.v) - 11, q.label, 'font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:var(--ink)', 'middle'); });
        var lp = pts[pts.length - 1]; if (se.endLabel !== false && padR > 40) ends.push({ y: sy(lp.v), x: sx(lp.x), text: (se.endLabel || se.name), col: col });
      });
      ends.sort(function (a, b) { return a.y - b.y; }); for (var j = 1; j < ends.length; j++) if (ends[j].y - ends[j - 1].y < 16) ends[j].y = ends[j - 1].y + 16;
      /* Fix · 2026-12-20: end labels on series colours that miss 4.5:1 now use ink (the line itself still carries the colour up to the label) */
      ends.forEach(function (e2) { s += halo(e2.x + 10, e2.y + 4, e2.text, 'font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:' + (/series-/.test(e2.col) ? 'var(--ink)' : e2.col)); });
      (p.annotations || []).forEach(function (a) { s += halo(sx(a.x) + (a.side === 'left' ? -8 : 8), sy(a.v) + (a.dy || -10), a.text, 'font-size:var(--fs-xs-plus, 11.5px);fill:var(--muted)', a.side === 'left' ? 'end' : 'start'); });
      s += '<line class="base" x1="' + x0 + '" x2="' + x1 + '" y1="' + y1 + '" y2="' + y1 + '"/>';
      var xs = []; p.series.forEach(function (se) { se.points.forEach(function (q) { if (xs.indexOf(q.x) < 0) xs.push(q.x); }); }); xs.sort(function (a, b) { return a - b; });
      var fanB = p.fan ? p.fan.bands : [], fanAt = function (fb, xv2) { var lo = fb.lower.filter(function (z) { return z.x === xv2; })[0], hi = fb.upper.filter(function (z) { return z.x === xv2; })[0]; return lo && hi ? fy(lo.v) + '–' + fy(hi.v) : '—'; };
      var table = viewData([p.x.name || 'x'].concat(p.series.map(function (se) { return se.name; })).concat(fanB.map(function (fb) { return fb.label; })), xs.map(function (xv2) { return [fx(xv2)].concat(p.series.map(function (se) { var q = se.points.filter(function (z) { return z.x === xv2; })[0]; return q ? fy(q.v) + (q.proj ? ' (proj.)' : q.est ? ' (est.)' : '') : '—'; })).concat(fanB.map(function (fb) { return fanAt(fb, xv2); })); }));
      var fanLeg = fanB.map(function (fb, bi) { return { text: fb.label, color: 'color-mix(in srgb,' + c(p.fan.color || 'accent') + ' ' + Math.round(100 * (0.12 + 0.16 * bi / Math.max(1, fanB.length - 1))) + '%,var(--paper))', shape: 'sq' }; });
      var leg = p.series.length > 1 || p.legend || fanB.length ? I.legend((p.legend || []).concat(p.series.length > 1 ? p.series.map(function (se) { return { text: se.name, color: se.color, shape: 'line' }; }) : []).concat(fanLeg)) : '';
      return wrap(t, I.svg(W, H, s, p.label || 'Line chart'), leg + table);
    },
    /* ---------- CT-06 LineChart v2: variant 'area' (stacked areas) ----------
       {variant:'area', x:{min, max, step, format?}, y?:{max?, format?}, series:[{name, color, points:[{x, v, proj?}]}], total?:true, width?, height?, label?} */
    { when: function (p) { return p.variant === 'area'; },
      render: function (t, p) {
        var W = p.width || 1000, H = p.height || 360, L = 58, R = 150, T = 16, B = 32, fy = function (v) { return fmt(v, (p.y && p.y.format) || {}); }, fx = function (v) { return p.x.format ? fmt(v, p.x.format) : v; };
        var xs = []; for (var xv = p.x.min; xv <= p.x.max + 1e-9; xv += p.x.step) xs.push(+xv.toFixed(6));
        var val = function (se, x) { var q = se.points.filter(function (o) { return o.x === x; })[0]; return q ? q.v : 0; };
        var tot = xs.map(function (x) { return p.series.reduce(function (a, se) { return a + val(se, x); }, 0); });
        var ymax = (p.y && p.y.max) || I.niceMax(Math.max.apply(null, tot));
        var X = function (x) { return L + (W - L - R) * (x - p.x.min) / (p.x.max - p.x.min); }, Y = function (v) { return H - B - (H - B - T) * v / ymax; };
        var projFrom = null; p.series.forEach(function (se) { se.points.forEach(function (o) { if (o.proj && (projFrom == null || o.x < projFrom)) projFrom = o.x; }); });
        var s = '', base = xs.map(function () { return 0; }), lbls = [], bandsAt = [];
        I.ticks(ymax, 4).forEach(function (v) { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" style="stroke:var(--line)"/><text x="' + (L - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" class="ax">' + fy(v) + '</text>'; });
        xs.forEach(function (x) { s += '<text x="' + X(x) + '" y="' + (H - 10) + '" text-anchor="middle" class="ax">' + fx(x) + '</text>'; });
        p.series.forEach(function (se) {
          var top = xs.map(function (x, i) { return base[i] + val(se, x); });
          var pts = xs.map(function (x, i) { return X(x) + ',' + Y(top[i]); }), low = xs.map(function (x, i) { return X(x) + ',' + Y(base[i]); }).reverse();
          s += '<polygon points="' + pts.concat(low).join(' ') + '" style="fill:' + c(se.color) + ';opacity:.82"/>';
          var solid = [], dash = []; xs.forEach(function (x, i) { var pt = X(x) + ',' + Y(top[i]); if (projFrom == null || x <= projFrom) solid.push(pt); if (projFrom != null && x >= projFrom) dash.push(pt); });
          s += '<polyline points="' + solid.join(' ') + '" style="fill:none;stroke:var(--paper);stroke-width:1.5"/>' + (dash.length > 1 ? '<polyline points="' + dash.join(' ') + '" style="fill:none;stroke:var(--paper);stroke-width:1.5;stroke-dasharray:5 4"/>' : '');
          var li = xs.length - 1; lbls.push({ y: Y((base[li] + top[li]) / 2), text: se.name, v: val(se, xs[li]), color: se.color }); bandsAt.push({ se: se, lo: base.slice(), hi: top.slice() });
          base = top;
        });
        if (projFrom != null) { var px = X(projFrom); s += '<rect x="' + px + '" y="' + T + '" width="' + (W - R - px) + '" height="' + (H - B - T) + '" style="fill:var(--paper);opacity:.38"/><line x1="' + px + '" x2="' + px + '" y1="' + T + '" y2="' + (H - B) + '" style="stroke:var(--muted);stroke-dasharray:3 3"/><text x="' + (px + 6) + '" y="' + (T + 12) + '" class="lbl2">Projected</text>'; }
        lbls.sort(function (a, b) { return a.y - b.y; }); for (var k = 1; k < lbls.length; k++) if (lbls[k].y - lbls[k - 1].y < 15) lbls[k].y = lbls[k - 1].y + 15;
        lbls.forEach(function (l) { s += '<rect x="' + (W - R + 8) + '" y="' + (l.y - 5) + '" width="10" height="10" rx="2" style="fill:' + c(l.color) + '"/><text x="' + (W - R + 24) + '" y="' + (l.y + 4) + '" class="lbl" style="font-size:var(--fs-sm-plus, 12.5px)">' + esc(l.text) + ' <tspan class="lbl2">' + fy(l.v) + '</tspan></text>'; });
        if (p.total !== false) { var li2 = xs.length - 1; s += '<text x="' + (W - R + 8) + '" y="' + (Y(tot[li2]) - 8) + '" class="val" style="font-size:var(--fs-sm-plus, 12.5px)">Total ' + fy(tot[li2]) + '</text>'; }
        /* v3: startLabels — name each band where it begins (cohort layer cake); measure — a bracket showing how thick one or more bands are at x (work in progress in a cumulative flow) */
        if (p.startLabels) bandsAt.forEach(function (bd) { for (var i = 0; i < xs.length - 1; i++) { var th = Y(bd.lo[i + 1]) - Y(bd.hi[i + 1]); if (bd.hi[i] - bd.lo[i] > 0 || th > 0) { var f = bd.hi[i] - bd.lo[i] > 0 ? i : i + 1, thf = Y(bd.lo[f]) - Y(bd.hi[f]); if (thf >= 15) s += halo(X(xs[f]) + (f ? 6 : 8), (Y(bd.lo[f]) + Y(bd.hi[f])) / 2 + 4, esc(bd.se.startLabel || bd.se.name), 'font-size:var(--fs-xs, 11px);font-weight:800;fill:var(--ink);pointer-events:none'); return; } } });
        (p.measure || []).forEach(function (m) { var i = xs.indexOf(m.x); if (i < 0) return; var a = bandsAt[m.series[0]].lo[i], z = bandsAt[m.series[1] != null ? m.series[1] : m.series[0]].hi[i], mx = X(m.x) - 14, ya = Y(a), yz = Y(z); s += '<path d="M' + (mx + 6) + ' ' + ya + ' H' + mx + ' V' + yz + ' H' + (mx + 6) + '" style="fill:none;stroke:var(--ink);stroke-width:2"/>' + halo(mx - 6, (ya + yz) / 2 + 4, esc(m.label) + ' ' + fy(z - a), 'font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)', 'end'); });
        var cw = (W - L - R) / (xs.length - 1 || 1);
        xs.forEach(function (x, i) { s += '<rect class="hit" x="' + (X(x) - cw / 2) + '" y="' + T + '" width="' + cw + '" height="' + (H - B - T) + '" style="fill:transparent" tabindex="0" data-tip="' + esc('<b>' + fx(x) + (projFrom != null && x > projFrom ? ' (projected)' : '') + '</b>' + p.series.map(function (se) { return se.name + ': ' + fy(val(se, x)); }).join('<br>') + '<br>Total: ' + fy(tot[i])) + '" aria-label="' + esc(fx(x) + ': ' + p.series.map(function (se) { return se.name + ' ' + fy(val(se, x)); }).join(', ') + ', total ' + fy(tot[i])) + '"/>'; });
        var r = mount(t, '<div class="vac-chart vac-area">' + head_b11(p) + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Stacked area chart') + '">' + s + '</svg>' + I.legend(p.series.map(function (se) { return { text: se.name, color: se.color, shape: 'sq' }; }).concat(projFrom != null ? [{ text: 'Projected (dashed edge, shaded)', color: 'muted', shape: 'dash' }] : [])) + vd(['Period'].concat(p.series.map(function (se) { return se.name; })).concat(['Total']), xs.map(function (x, i) { return [fx(x)].concat(p.series.map(function (se) { return fy(val(se, x)); })).concat([fy(tot[i])]); })) + '</div>');
        I.wireTips(r); return r;
      } },
    /* ---------- CT-06 LineChart v3: variant 'control' (control chart / run chart) ----------
       {variant:'control', points:[{label, v, note?}], baseline?:n (points used to set the limits; default all), mean?, ucl?, lcl?, format?, unit?, title?, caption?, every?:n (x label step), width?, height?}
       Limits are mean ± 3σ, σ from the average moving range ÷ 1.128. Signals: a point beyond a limit, or a run of 8 or more on one side of the mean. */
    { when: function (p) { return p.variant === 'control'; },
      render: function (t, p) {
        var P = p.points, n = P.length, nb = Math.min(n, p.baseline || n), base = P.slice(0, nb).map(function (q) { return q.v; }), F = function (v) { return fmt(v, p.format || {}); };
        var mean = p.mean != null ? p.mean : base.reduce(function (a, v) { return a + v; }, 0) / base.length, mr = 0;
        for (var i = 1; i < base.length; i++) mr += Math.abs(base[i] - base[i - 1]);
        var sig = base.length > 1 ? mr / (base.length - 1) / 1.128 : 0, ucl = p.ucl != null ? p.ucl : mean + 3 * sig, lcl = p.lcl != null ? p.lcl : Math.max(p.floor != null ? p.floor : -Infinity, mean - 3 * sig);
        var flag = P.map(function () { return ''; }), run = [], side = 0;
        P.forEach(function (q, k) { if (q.v > ucl) flag[k] = 'above'; else if (q.v < lcl) flag[k] = 'below'; var sd = q.v > mean ? 1 : q.v < mean ? -1 : 0; if (sd && sd === side) run.push(k); else { if (run.length >= 8) run.forEach(function (j) { if (!flag[j]) flag[j] = 'run'; }); run = sd ? [k] : []; side = sd; } });
        if (run.length >= 8) run.forEach(function (j) { if (!flag[j]) flag[j] = 'run'; });
        var W = p.width || 1000, H = p.height || 340, L = 58, R = 120, T = 16, B = 34, all = P.map(function (q) { return q.v; }).concat([ucl, lcl, mean]);
        var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all), pad = (hi - lo) * 0.12 || 1; lo -= pad; hi += pad;
        var X = function (k) { return L + (W - L - R) * k / Math.max(1, n - 1); }, Y = function (v) { return T + (H - T - B) * (1 - (v - lo) / (hi - lo)); }, s = '', every = p.every || Math.ceil(n / 12);
        for (var g = 0; g <= 4; g++) { var gv = lo + (hi - lo) * g / 4; s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(gv) + '" y2="' + Y(gv) + '"/>' + txt(L - 8, Y(gv) + 4, F(gv), 'ax', 'end'); }
        if (nb < n) s += '<rect x="' + X(nb - 0.5) + '" y="' + T + '" width="' + (X(n - 1) - X(nb - 0.5) + 6) + '" height="' + (H - T - B) + '" style="fill:var(--panel);opacity:.6"/>' + txt(X(nb - 0.5) + 6, H - B - 8, 'After the limits were set', 'lbl2');
        [[ucl, 'Upper limit ' + F(ucl), 'warn', '6 4'], [mean, 'Average ' + F(mean), 'ink', ''], [lcl, 'Lower limit ' + F(lcl), 'warn', '6 4']].forEach(function (rl) { if (!isFinite(rl[0])) return; s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(rl[0]) + '" y2="' + Y(rl[0]) + '" style="stroke:' + c(rl[2]) + ';stroke-width:' + (rl[3] ? 1.5 : 2) + (rl[3] ? ';stroke-dasharray:' + rl[3] : '') + '"/>' + halo(W - R + 8, Y(rl[0]) + 4, rl[1], 'font-size:var(--fs-sm, 12px);font-weight:800;fill:' + c(rl[2])); });
        s += '<polyline points="' + P.map(function (q, k) { return X(k) + ',' + Y(q.v); }).join(' ') + '" style="fill:none;stroke:var(--accent);stroke-width:2;stroke-linejoin:round"/>';
        var sig2 = [];
        P.forEach(function (q, k) {
          var f = flag[k], tipT = '<b>' + esc(q.label) + '</b>' + F(q.v) + (p.unit ? ' ' + p.unit : '') + (f === 'above' ? ' · above the upper limit' : f === 'below' ? ' · below the lower limit' : f === 'run' ? ' · part of a run of 8+ on one side of the average' : '') + (q.note ? '<br>' + q.note : '');
          if (f === 'above' || f === 'below') { s += '<rect x="' + (X(k) - 6) + '" y="' + (Y(q.v) - 6) + '" width="12" height="12" rx="2" style="fill:var(--warn);stroke:var(--paper);stroke-width:2" data-tip="' + esc(tipT) + '"/>' + halo(X(k), Y(q.v) + (f === 'above' ? -12 : 22), esc(q.label), 'font-size:var(--fs-xs, 11px);font-weight:800;fill:var(--warn)', 'middle'); sig2.push(q.label + ' (' + F(q.v) + ', ' + f + ' the limit)'); }
          else s += '<circle cx="' + X(k) + '" cy="' + Y(q.v) + '" r="' + (f === 'run' ? 5 : 3.5) + '" style="fill:' + (f === 'run' ? 'var(--paper)' : 'var(--accent)') + ';stroke:' + (f === 'run' ? 'var(--series-4)' : 'var(--paper)') + ';stroke-width:' + (f === 'run' ? 2.5 : 1.5) + '" data-tip="' + esc(tipT) + '"/>';
          if (k % every === 0 || k === n - 1) s += txt(X(k), H - 12, esc(q.label), 'ax', 'middle');
        });
        var runs = flag.filter(function (f) { return f === 'run'; }).length; if (runs) sig2.push(runs + ' points in a run of 8 or more on one side of the average (a shift)');
        var rows = P.map(function (q, k) { return [esc(q.label), F(q.v), flag[k] === 'above' ? 'Above upper limit' : flag[k] === 'below' ? 'Below lower limit' : flag[k] === 'run' ? 'Run on one side' : '—']; });
        var leg = I.legend([{ text: 'Measured value', color: 'accent' }, { text: 'Outside the limits (named)', color: 'warn', shape: 'sq' }].concat(runs ? [{ text: 'Run of 8+ on one side', color: 'series-4', shape: 'hollow' }] : []).concat([{ text: 'Control limits: average ± 3σ', color: 'warn', shape: 'dash' }]));
        var r = mount(t, '<div class="vac-chart vac-ctl2">' + head_g4(p) + I.svg(W, H, s, p.label || ('Control chart: average ' + F(mean) + ', limits ' + F(lcl) + ' to ' + F(ucl) + '. ' + (sig2.length ? 'Signals: ' + sig2.join('; ') : 'No signals: the process is stable.'))) + leg + foot_g4(p, (sig2.length ? '<b>Signals:</b> ' + sig2.map(esc).join('; ') + '. ' : '<b>No signals:</b> every point sits inside the limits with no long runs, so the variation is routine. ') + 'Limits from ' + (nb < n ? 'the first ' + nb + ' points' : 'all ' + n + ' points') + '.') + viewData([p.xName || 'Period', p.unit || 'Value', 'Signal'], rows) + '</div>');
        I.wireTips(r); return r;
      } },
    /* ---------- CT-06 LineChart v3: variant 'index' (rebased to 100) ----------
       {variant:'index', base:x value, x:{min, max, step, format?}, series:[{name, color, points:[{x, v}]}], ...LineChart options} — every series is divided by its value at base, so different units and sizes compare on one axis */
    { when: function (p) { return p.variant === 'index'; },
      render: function (t, p, older) {
        var q = {}; Object.keys(p).forEach(function (k) { if (k !== 'variant') q[k] = p[k]; });
        var bl = p.x.format ? fmt(p.base, p.x.format) : p.base;
        q.series = p.series.map(function (se) { var b0 = (se.points.filter(function (o) { return o.x === p.base; })[0] || se.points[0]).v, pts = se.points.map(function (o) { var z = {}; Object.keys(o).forEach(function (k) { z[k] = o[k]; }); z.v = 100 * o.v / b0; return z; }), last = pts[pts.length - 1].v; return { name: se.name, color: se.color, points: pts, endLabel: se.name + ' ' + signed_g4(Math.round(last - 100)) + '%', dots: false }; });
        q.refs = (p.refs || []).concat([{ v: 100, label: '100 = ' + bl, color: 'muted' }]);
        var iv = []; q.series.forEach(function (se) { se.points.forEach(function (o) { iv.push(o.v); }); }); var nr = niceRange_g4(Math.min(80, Math.min.apply(null, iv)), Math.max.apply(null, iv), 5);
        q.y = { min: p.y && p.y.min != null ? p.y.min : nr.min, max: p.y && p.y.max != null ? p.y.max : nr.max, ticks: p.y && p.y.ticks || nr.ticks };
        q.padR = p.padR || 150; q.label = p.label || ('Indexed line chart, ' + bl + ' = 100: ' + q.series.map(function (se) { return se.endLabel; }).join(', '));
        var r = mount(t, '<div>' + head_g4(p) + '<div data-c></div>' + foot_g4(p, 'Each line is divided by its own ' + bl + ' value and multiplied by 100, so lines compare growth, not size.') + '</div>');
        older(r.querySelector('[data-c]'), q); return r;
      } },
    /* ---------- CT-06 LineChart v3: variant 'yoy' (this year against earlier years) ----------
       {variant:'yoy', periods:[labels], years:[{year, values:[n|null]}], current?:year (default the last), range?:true, format?, title?, caption?} */
    { when: function (p) { return p.variant === 'yoy'; },
      render: function (t, p, older) {
        var cur = p.current || p.years[p.years.length - 1].year, past = p.years.filter(function (y) { return y.year !== cur; }), now = p.years.filter(function (y) { return y.year === cur; })[0], n = p.periods.length;
        var pts = function (vals) { var o = []; vals.forEach(function (v, i) { if (v != null) o.push({ x: i, v: v }); }); return o; };
        var series = past.map(function (y, i) { return { name: String(y.year), color: 'series-7', points: pts(y.values), dots: false, endLabel: String(y.year), faint: 0.35 + 0.5 * (i + 1) / past.length }; });
        series.push({ name: String(cur), color: p.color || 'accent', points: pts(now.values), endLabel: String(cur), dots: false, bold: true });
        var env = null;
        if (p.range && past.length > 1) { var lo = [], hi = []; for (var i = 0; i < n; i++) { var vs = past.map(function (y) { return y.values[i]; }).filter(function (v) { return v != null; }); if (vs.length) { lo.push({ x: i, v: Math.min.apply(null, vs) }); hi.push({ x: i, v: Math.max.apply(null, vs) }); } } env = { lower: lo, upper: hi, color: 'series-7' }; }
        var q = { x: { min: 0, max: n - 1, step: 1, labels: p.periods, name: p.xName || 'Period' }, y: p.y || { format: p.format }, series: series, envelope: env, legend: env ? [{ text: 'Range ' + past[0].year + '–' + past[past.length - 1].year, color: 'color-mix(in srgb,var(--series-7) 30%,var(--paper))', shape: 'sq' }] : null, width: p.width, height: p.height, padR: p.padR || 70, label: p.label || ('Line chart comparing ' + cur + ' with ' + past.map(function (y) { return y.year; }).join(', ')) };
        if (p.format) q.y.format = p.format;
        var yv = []; p.years.forEach(function (y) { y.values.forEach(function (v) { if (v != null) yv.push(v); }); }); var yr = niceRange_g4(0, Math.max.apply(null, yv), 5); if (q.y.max == null) { q.y.min = 0; q.y.max = yr.max; q.y.ticks = yr.ticks; }
        var r = mount(t, '<div>' + head_g4(p) + '<div data-c></div>' + foot_g4(p) + '</div>');
        older(r.querySelector('[data-c]'), q);
        r.querySelectorAll('[data-c] line[style*="series-7"]').forEach(function (ln) { ln.style.strokeWidth = '1.6'; ln.style.opacity = '.7'; });
        return r;
      } },
    /* ---------- CT-06 LineChart v3: variant 'spider' (sensitivity: output as each input moves) ----------
       {variant:'spider', changes:[% steps, e.g. -30…30], inputs:[{name, values:[output at each step], color?}], base?:{value, label}, format?, outputName?, title?, caption?} — the steepest line is the input the result is most sensitive to */
    { when: function (p) { return p.variant === 'spider'; },
      render: function (t, p, older) {
        var ch = p.changes, F = function (v) { return fmt(v, p.format || {}); }, slope = function (inp) { return Math.abs(inp.values[inp.values.length - 1] - inp.values[0]); };
        var ins = p.inputs.slice().sort(function (a, b) { return slope(b) - slope(a); }), cols = ['series-1', 'series-2', 'series-3', 'series-4', 'series-5', 'series-6', 'series-7'];
        var series = ins.map(function (inp, i) { return { name: inp.name, color: inp.color || cols[p.inputs.indexOf(inp) % 7], points: ch.map(function (cx, k) { return { x: cx, v: inp.values[k] }; }), endLabel: inp.name, dots: true }; });
        var q = { x: { min: ch[0], max: ch[ch.length - 1], step: ch[1] - ch[0], format: function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%'; }, name: 'Change in input' }, y: (function () { var v = []; p.inputs.forEach(function (i) { v = v.concat(i.values); }); if (p.base) v.push(p.base.value); var nr = niceRange_g4(Math.min.apply(null, v), Math.max.apply(null, v), 5); return { min: nr.min, max: nr.max, ticks: nr.ticks, format: p.format || {} }; })(), series: series, refs: p.base ? [{ v: p.base.value, label: p.base.label || ('Base case ' + F(p.base.value)), color: 'ink' }] : [], width: p.width, height: p.height || 380, padR: p.padR || 170, today: 0, todayLabel: 'Base inputs', label: p.label || ('Sensitivity of ' + (p.outputName || 'the result') + ' to ' + ins.map(function (i) { return i.name; }).join(', ')) };
        q.today = null;
        var r = mount(t, '<div>' + head_g4(p) + '<div data-c></div>' + foot_g4(p, 'Each line moves one input from its base value while the others stay put. Steeper lines matter more; listed steepest first: ' + ins.map(function (i) { return esc(i.name) + ' (swing ' + F(slope(i)) + ')'; }).join(', ') + '.') + '</div>');
        older(r.querySelector('[data-c]'), q);
        var sv = r.querySelector('[data-c] svg'); if (sv) { var x0 = 58, x1 = (p.width || 1000) - (p.padR || 170), zx = x0 + (x1 - x0) * (0 - ch[0]) / (ch[ch.length - 1] - ch[0]), ln = document.createElementNS(SVGNS, 'line'); ln.setAttribute('x1', zx); ln.setAttribute('x2', zx); ln.setAttribute('y1', 18); ln.setAttribute('y2', (p.height || 380) - 32); ln.setAttribute('style', 'stroke:var(--ink);stroke-width:1.5'); sv.insertBefore(ln, sv.firstChild.nextSibling); }
        return r;
      } }
  ]);


  /* ---------------------------------------------------------------------
     CT-07 SmallMultiples · v1 · Charts · change over time
     First logged from gap fills, round 3.
     --------------------------------------------------------------------- */
  /* ---------- CT-07 SmallMultiples ----------
     {title, caption?, kind?:'line'|'bar', x:[labels], panels:[{name, values:[n|null], color?, note?}], projFrom?:index,
      ref?:{name, values}, seriesName?, shared?:true, cols?:4, format?, source?} */
  V.SmallMultiples = function (t, p) {
    var kind = p.kind || 'line', X = p.x, n = X.length, F = function (v) { return fmt(v, p.format || {}); };
    var cols = p.cols || 4, W = 260, H = 118, L = 4, R = 46, T = 12, B = 20, pf = p.projFrom == null ? n : p.projFrom;
    function nums(a) { return (a || []).filter(function (v) { return v != null; }); }
    var all = []; p.panels.forEach(function (pn) { all = all.concat(nums(pn.values)); }); if (p.ref) all = all.concat(nums(p.ref.values));
    var gmax = Math.max.apply(null, all), gmin = Math.min(0, Math.min.apply(null, all));
    function panel(pn, k) {
      var col = pn.color || p.color || 'accent', vals = pn.values;
      var mx = p.shared === false ? Math.max.apply(null, nums(vals).concat(p.ref ? nums(p.ref.values) : [])) : gmax, mn = p.shared === false ? Math.min(0, Math.min.apply(null, nums(vals))) : gmin;
      if (mx === mn) mx = mn + 1;
      var iw = W - L - R, ih = H - T - B, bw = iw / n;
      function x(i) { return kind === 'bar' ? L + bw * i + bw / 2 : L + (n > 1 ? i * iw / (n - 1) : iw / 2); }
      function y(v) { return T + ih * (1 - (v - mn) / (mx - mn)); }
      var s = '<line class="base" x1="' + L + '" x2="' + (W - R) + '" y1="' + y(Math.max(mn, 0)) + '" y2="' + y(Math.max(mn, 0)) + '"/>';
      if (p.shared !== false) s += '<line class="grid dash" x1="' + L + '" x2="' + (W - R) + '" y1="' + y(mx) + '" y2="' + y(mx) + '"/>';
      if (p.ref && kind === 'line') s += '<polyline points="' + p.ref.values.map(function (v, i) { return v == null ? null : x(i) + ',' + y(v); }).filter(Boolean).join(' ') + '" style="fill:none;stroke:var(--series-7);stroke-width:1.5;opacity:.75"/>';
      var last = -1; vals.forEach(function (v, i) { if (v != null) last = i; });
      if (kind === 'bar') {
        vals.forEach(function (v, i) {
          if (v == null) return; var pr = i >= pf, y0 = y(Math.max(mn, 0)), y1 = y(v);
          s += '<rect x="' + (x(i) - bw * 0.36) + '" y="' + Math.min(y0, y1) + '" width="' + (bw * 0.72) + '" height="' + Math.max(1, Math.abs(y0 - y1)) + '" rx="2" style="fill:' + (pr ? 'color-mix(in srgb,' + c(col) + ' 18%,var(--paper))' : c(col)) + (pr ? ';stroke:' + c(col) + ';stroke-width:1.5;stroke-dasharray:3 2' : '') + '"/>';
        });
        if (p.ref) s += p.ref.values.map(function (v, i) { return v == null ? '' : '<line x1="' + (x(i) - bw * 0.44) + '" x2="' + (x(i) + bw * 0.44) + '" y1="' + y(v) + '" y2="' + y(v) + '" style="stroke:var(--ink);stroke-width:2"/>'; }).join('');
      } else {
        var solid = [], dash = [];
        vals.forEach(function (v, i) { if (v == null) return; var pt = x(i) + ',' + y(v); if (i <= pf) solid.push(pt); if (i >= pf) dash.push(pt); });
        if (solid.length) s += '<polyline points="' + solid.join(' ') + '" style="fill:none;stroke:' + c(col) + ';stroke-width:2.5;stroke-linejoin:round"/>';
        if (dash.length > 1) s += '<polyline points="' + dash.join(' ') + '" style="fill:none;stroke:' + c(col) + ';stroke-width:2;stroke-dasharray:4 3"/>';
        vals.forEach(function (v, i) { if (v == null) return; var pr = i >= pf && pf < n; if (i === last || pr) s += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="3.5" style="fill:' + (pr ? 'var(--paper)' : c(col)) + ';stroke:' + c(col) + ';stroke-width:2"/>'; });
      }
      if (last >= 0) s += '<text x="' + (kind === 'bar' ? W - R + 6 : x(last) + 7) + '" y="' + (y(vals[last]) + 4) + '" class="val" style="font-size:var(--fs-sm, 12px)">' + F(vals[last]) + '</text>';
      s += txt(L, H - 5, X[0], 'ax') + txt(W - R, H - 5, X[n - 1], 'ax', 'end');
      var first = -1; vals.forEach(function (v, i) { if (v != null && first < 0) first = i; });
      var alt = pn.name + ': ' + (first >= 0 ? X[first] + ' ' + F(vals[first]) : '') + (last >= 0 ? ' to ' + X[last] + ' ' + F(vals[last]) : '') + (last >= pf && pf < n ? ' (projected from ' + X[pf] + ')' : '');
      return '<div class="vac-smp"><div class="hd"><b>' + pn.name + '</b>' + '<span>' + (pn.note || '&nbsp;') + '</span>' + '</div>' + svg(W, H, s, alt) + '</div>';
    }
    var leg = [];
    if (p.ref || pf < n) {
      leg.push({ text: p.seriesName || 'Value', color: p.color || 'accent', shape: kind === 'bar' ? 'sq' : 'line' });
      if (p.ref) leg.push({ text: p.ref.name, color: kind === 'bar' ? 'ink' : 'series-7', shape: 'line' });
      if (pf < n) leg.push({ text: 'Projected (from ' + X[pf] + ')', color: p.color || 'accent', shape: 'dash' });
    }
    var head = p.title ? '<h3 class="vac-h3">' + p.title + (p.caption ? '<small>' + p.caption + '</small>' : '') + '</h3>' : '';
    var note = '<p class="vac-note">' + (p.shared === false ? 'Each panel has its own scale: compare shapes, not heights.' : 'Every panel uses the same scale' + (gmax ? ' (dashed line = ' + F(gmax) + ')' : '') + ', so heights compare directly.') + (p.source ? ' Source: ' + p.source : '') + '</p>';
    var rows = p.panels.map(function (pn) { return [pn.name].concat(pn.values.map(function (v) { return v == null ? '–' : F(v); })); });
    if (p.ref) rows.push([p.ref.name].concat(p.ref.values.map(function (v) { return v == null ? '–' : F(v); })));
    var r = mount(t, '<div class="vac-chart vac-sm">' + head + '<div class="vac-smg" style="--n:' + cols + '">' + p.panels.map(panel).join('') + '</div>' + (leg.length ? I.legend(leg) : '') + note + I.viewData([''].concat(X), rows) + '</div>');
    return r;
  };
  /* ---------------------------------------------------------------------
     PR-01 Quadrant · v4 · Charts · position & relationship
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 6: variant 'gallery' (picture 2x2), 'framework' (2x2 of words), 'spectrum' (one judgement axis), 'kano' (Kano model)
           when p.variant === 'gallery' | 'framework' | 'spectrum' | 'kano'
       · gap fills, round 4: variant 'gap' (importance against satisfaction, midlines at the averages, Fix first listed)
           when p.variant === 'gap'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  /* ---------- Quadrant (v2) ----------
     props: {xLabel, xLeft, yLabel, corners, zone, points:[{x, y, label, color, ring, n, r, dashed, labelSide, tip}], arrows:[{x0,y0,x1,y1}], width, height} — coords 0..1
     v2 rows mode: {rows:[{label, sub}], points:[{x, row, dy, ...}], arrows:[{x0, row0, x1, row1, label}]} — categorical bands on y, judgement on x */
  V.Quadrant = layers([
    function (t, p) {
      var W = p.width || 900, nr = p.rows ? p.rows.length : 0, H = p.height || (nr ? nr * 120 + 50 : 420), x0 = nr ? 180 : 70, x1 = W - 10, y0 = 10, y1 = H - 40, s = '';
      var sx = function (v) { return x0 + (x1 - x0) * v; }, sy = function (v) { return y1 - (y1 - y0) * v; };
      var ry = function (row, dy) { return 1 - (row + 0.5 + (dy || 0) * 0.42) / nr; };
      if (nr) {
        p.rows.forEach(function (r, i) { var ya = y0 + (y1 - y0) * i / nr, h = (y1 - y0) / nr; s += '<rect x="' + x0 + '" y="' + (ya + 3) + '" width="' + (x1 - x0) + '" height="' + (h - 6) + '" rx="8" style="fill:var(--panel)"/><text x="' + (x0 - 14) + '" y="' + (ya + h / 2) + '" text-anchor="end" class="lbl">' + r.label + '</text>' + (r.sub ? '<text x="' + (x0 - 14) + '" y="' + (ya + h / 2 + 15) + '" text-anchor="end" class="lbl2">' + r.sub + '</text>' : ''); });
        if (p.yLabel) s += txt(x0 - 14, y0 - 0, '', 'lbl2');
        p.points.forEach(function (q) { if (q.row != null) q.y = ry(q.row, q.dy); });
        (p.arrows || []).forEach(function (a) { if (a.row0 != null) { a.y0 = ry(a.row0, a.dy0); a.y1 = ry(a.row1, a.dy1); } });
      } else {
        s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" rx="8" style="fill:var(--panel)"/>';
        if (p.midlines !== false) s += '<line class="grid dash" x1="' + sx(.5) + '" x2="' + sx(.5) + '" y1="' + y0 + '" y2="' + y1 + '"/><line class="grid dash" x1="' + x0 + '" x2="' + x1 + '" y1="' + sy(.5) + '" y2="' + sy(.5) + '"/>';
      }
      if (p.zone) s += '<rect x="' + sx(p.zone.x0) + '" y="' + sy(p.zone.y1) + '" width="' + (sx(p.zone.x1) - sx(p.zone.x0)) + '" height="' + (sy(p.zone.y0) - sy(p.zone.y1)) + '" rx="6" style="fill:' + c(p.zone.color || 'ok') + ';opacity:.14"/>' + '<text x="' + (sx(p.zone.x1) - 8) + '" y="' + (sy(p.zone.y1) + 16) + '" text-anchor="end" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:' + c(p.zone.color || 'ok') + '">' + p.zone.label + '</text>';
      var C = p.corners || [];
      if (C[0]) s += txt(x0 + 12, y0 + 18, C[0], 'lbl2'); if (C[1]) s += txt(x1 - 12, y0 + 18, C[1], 'lbl2', 'end'); if (C[2]) s += txt(x0 + 12, y1 - 10, C[2], 'lbl2'); if (C[3]) s += txt(x1 - 12, y1 - 10, C[3], 'lbl2', 'end');
      s += txt(x1, H - 10, p.xLabel + ' →', 'lbl2', 'end') + (p.xLeft ? txt(x0, H - 10, '← ' + p.xLeft, 'lbl2') : '');
      if (!nr) s += '<text transform="translate(' + (x0 - 16) + ',' + (y0 + (y1 - y0) / 2) + ') rotate(-90)" text-anchor="middle" class="lbl2">' + p.yLabel + ' →</text>';
      (p.arrows || []).forEach(function (a) { var mid = I.nid('ar'), ac = c(a.color || 'accent'); s += '<defs><marker id="' + mid + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:' + ac + '"/></marker></defs><line x1="' + sx(a.x0) + '" y1="' + sy(a.y0) + '" x2="' + sx(a.x1) + '" y2="' + sy(a.y1) + '" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#' + mid + ')" style="stroke:' + ac + '"/>' + (a.label ? '<text x="' + ((sx(a.x0) + sx(a.x1)) / 2) + '" y="' + ((sy(a.y0) + sy(a.y1)) / 2 + 20) + '" text-anchor="middle" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:var(--ink);paint-order:stroke;stroke:var(--panel);stroke-width:4px">' + a.label + '</text>' : ''); });
      p.points.forEach(function (q) {
        var cc = c(q.color || 'accent'), r = q.r || (q.n != null ? 16 : q.text ? 22 : 10), x = sx(q.x), y = sy(q.y);
        if (q.ring) s += '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 5) + '" fill="none" stroke-width="2.5" style="stroke:' + c(q.ring) + '"/>';
        s += '<circle class="hit" cx="' + x + '" cy="' + y + '" r="' + r + '" ' + (q.dashed ? 'stroke-width="2" stroke-dasharray="4 3" style="fill:var(--paper);stroke:' + cc + '"' : q.hollow ? 'stroke-width="2.5" style="fill:var(--paper);stroke:' + cc + '"' : 'style="fill:' + cc + ';stroke:var(--paper)" stroke-width="2"') + ((q.tip || q.label) ? ' data-tip="' + esc(q.tip || ('<b>' + strip_g4(q.label) + '</b>' + (nr && q.row != null ? strip_g4(p.rows[q.row].label) : (C.length ? strip_g4(C[(q.y < .5 ? 2 : 0) + (q.x >= .5 ? 1 : 0)] || '') : '')))) + '"' : '') + '/>';
        if (q.n != null || q.text) s += '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" style="font-size:' + (q.text ? 10.5 : 14) + 'px;font-weight:800;fill:' + (q.hollow || q.dashed ? 'var(--ink)' : I.onFill(q.color || 'accent')) + ';pointer-events:none">' + (q.text || q.n) + '</text>';
        if (q.label) { var left = q.labelSide === 'left'; s += '<text x="' + (x + (left ? -(r + 9) : r + 9)) + '" y="' + (y + 4) + '" text-anchor="' + (left ? 'end' : 'start') + '" style="font-size:var(--fs-md, 13px);font-weight:700;fill:' + (q.dashed ? cc : 'var(--ink)') + '">' + q.label + '</text>'; }
      });
      var _vr = p.points.filter(function (q) { return q.label || q.text || q.n != null; }).map(function (q) { return [cell_g5(q.label || q.text || q.n), nr && q.row != null ? cell_g5(p.rows[q.row].label) : (C.length ? cell_g5(C[(q.y < .5 ? 2 : 0) + (q.x >= .5 ? 1 : 0)] || '') : ''), q.x < 1 / 3 ? 'Low' : q.x < 2 / 3 ? 'Middle' : 'High']; });
      return chartWrap(t, svg(W, H, s, p.label), (p.legend ? I.legend(p.legend) : '') + (_vr.length ? viewData(['Item', nr ? 'Row' : 'Quadrant', esc(strip_g4(p.xLabel || 'Position'))], _vr) : ''));
    },
    /* ---------- PR-01 Quadrant v3: variant 'gap' (importance against satisfaction) ----------
       {variant:'gap', title, caption?, items:[{label, importance, satisfaction}], min?, max?, xLabel?, yLabel?, width?, source?}
       Midlines at the averages; the four quadrants are named. "Fix first" (important, low satisfaction) is coloured and listed by gap. */
    { when: function (p) { return p.variant === 'gap'; },
      render: function (t, p) {
        var it = p.items, mn = p.min != null ? p.min : 1, mxv = p.max != null ? p.max : 5, avg = function (k) { return it.reduce(function (a, x) { return a + x[k]; }, 0) / it.length; }, ai = avg('importance'), as = avg('satisfaction');
        var W = p.width || 760, H = p.height || 460, L = 56, R = 16, T = 16, B = 46, X = function (v) { return L + (W - L - R) * (v - mn) / (mxv - mn); }, Y = function (v) { return H - B - (H - B - T) * (v - mn) / (mxv - mn); }, s = '';
        var fix = fill_g4('warn', 14);
        s += '<rect x="' + X(ai) + '" y="' + Y(as) + '" width="' + (W - R - X(ai)) + '" height="' + (H - B - Y(as)) + '" style="fill:' + fix.fill + '"/>';
        for (var v = mn; v <= mxv + 1e-9; v += (p.step || 1)) s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/>' + txt(L - 8, Y(v) + 4, fmt(v), 'ax', 'end') + '<line class="grid" x1="' + X(v) + '" x2="' + X(v) + '" y1="' + T + '" y2="' + (H - B) + '"/>' + txt(X(v), H - B + 16, fmt(v), 'ax', 'middle');
        s += '<line x1="' + X(ai) + '" x2="' + X(ai) + '" y1="' + T + '" y2="' + (H - B) + '" style="stroke:var(--ink);stroke-width:1.5;stroke-dasharray:5 4"/><line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(as) + '" y2="' + Y(as) + '" style="stroke:var(--ink);stroke-width:1.5;stroke-dasharray:5 4"/>';
        [['Keep it up', W - R - 8, T + 16, 'end'], ['Fix first', W - R - 8, H - B - 10, 'end'], ['Possible overkill', L + 8, T + 16, 'start'], ['Low priority', L + 8, H - B - 10, 'start']].forEach(function (q) { s += '<text x="' + q[1] + '" y="' + q[2] + '" text-anchor="' + q[3] + '" style="font-size:var(--fs-xs, 11px);font-weight:800;letter-spacing:.06em;text-transform:uppercase;fill:' + (q[0] === 'Fix first' ? 'var(--warn)' : 'var(--muted)') + '">' + q[0] + '</text>'; });
        var labs = [];
        it.forEach(function (x) { var f = x.importance >= ai && x.satisfaction < as, cx = X(x.importance), cy = Y(x.satisfaction); x.fix = f;
          s += (f ? '<rect x="' + (cx - 6) + '" y="' + (cy - 6) + '" width="12" height="12" rx="2"' : '<circle cx="' + cx + '" cy="' + cy + '" r="6"') + ' style="fill:' + (f ? 'var(--warn)' : 'var(--series-7)') + ';stroke:var(--paper);stroke-width:2" data-tip="' + esc('<b>' + strip_g4(x.label) + '</b>Importance ' + fmt(x.importance, { decimals: 1 }) + ' · satisfaction ' + fmt(x.satisfaction, { decimals: 1 }) + (f ? '<br>Fix first' : '')) + '"/>';
          var lft = cx + 10 + tw_g4(x.label, 12) > W - R; labs.push({ x: lft ? cx - 10 : cx + 10, y: cy + 4, t: x.label, f: f, a: lft ? 'end' : 'start' }); });
        spread_g4(labs, 14).forEach(function (lb) { s += halo(lb.x, lb.y, esc(lb.t), 'font-size:var(--fs-sm, 12px);font-weight:' + (lb.f ? 800 : 500) + ';fill:' + (lb.f ? 'var(--ink)' : 'var(--text)'), lb.a); });
        s += txt((L + W - R) / 2, H - 8, esc(p.xLabel || 'Importance') + ' →', 'lbl2', 'middle') + '<text transform="translate(14 ' + ((T + H - B) / 2) + ') rotate(-90)" text-anchor="middle" class="lbl2">' + esc(p.yLabel || 'Satisfaction') + ' →</text>';
        var fixL = it.filter(function (x) { return x.fix; }).sort(function (a, b) { return (b.importance - b.satisfaction) - (a.importance - a.satisfaction); });
        var side = '<div class="vac-gapq-l"><h4>Fix first</h4>' + (fixL.length ? '<ol>' + fixL.map(function (x) { return '<li><b>' + x.label + '</b><span>gap ' + fmt(x.importance - x.satisfaction, { decimals: 1 }) + '</span></li>'; }).join('') + '</ol>' : '<p>Nothing is both above-average in importance and below-average in satisfaction.</p>') + '</div>';
        var r0 = mount(t, '<div class="vac-chart">' + head_g4(p) + '<div class="vac-gapq">' + I.svg(W, H, s, p.label || ('Importance against satisfaction. Fix first: ' + (fixL.map(function (x) { return strip_g4(x.label); }).join(', ') || 'none'))) + side + '</div>' + I.legend([{ text: 'Fix first: important, below-average satisfaction', color: 'warn', shape: 'sq' }, { text: 'Other items', color: 'series-7' }, { text: 'Averages', color: 'ink', shape: 'dash' }]) + foot_g4(p, 'Lines sit at the average importance (' + fmt(ai, { decimals: 1 }) + ') and satisfaction (' + fmt(as, { decimals: 1 }) + '). Gap = importance minus satisfaction.') + viewData(['Item', 'Importance', 'Satisfaction', 'Gap', 'Quadrant'], it.map(function (x) { return [strip_g4(x.label), fmt(x.importance, { decimals: 1 }), fmt(x.satisfaction, { decimals: 1 }), fmt(x.importance - x.satisfaction, { decimals: 1 }), x.fix ? 'Fix first' : x.importance >= ai ? 'Keep it up' : x.satisfaction >= as ? 'Possible overkill' : 'Low priority']; })) + '</div>');
        I.wireTips(r0); return r0;
      } },
    /* ---------- PR-01 Quadrant v4: variant 'gallery' (a picture 2x2: items packed into four named quadrants) ----------
       {variant:'gallery', title, caption?, axes:{xLow, xHigh, yLow, yHigh}, corners?:{tl, tr, bl, br}, zone?:'tl'|'tr'|'bl'|'br', zoneLabel?,
        items:[{label, q:'tl'|'tr'|'bl'|'br', n?, sub?, icon?, img?, color?, note?}], nLabel?:'mentions', source?}
       Position inside a quadrant means nothing: items are sorted by n, and n sets the marker size (area-true). */
    { when: function (p) { return p.variant === 'gallery'; },
      render: function (t, p) {
        var mx = Math.max.apply(null, p.items.map(function (x) { return x.n || 0; })) || 1, nl = p.nLabel || 'mentions';
        var cells = Q_ORDER_G6.map(function (q) {
          var its = p.items.filter(function (x) { return x.q === q; }).sort(function (a, b) { return (b.n || 0) - (a.n || 0); }), z = p.zone === q, zf = z ? fill_g4(p.zoneColor || 'warn', 10) : null;
          return '<section class="q6c ' + q + (z ? ' zone' : '') + '"' + (z ? ' style="background:' + zf.fill + '"' : '') + ' aria-label="' + esc(qname_g6(p, q) + ': ' + its.length + ' items') + '"><h4>' + esc(qname_g6(p, q)) + (z && p.zoneLabel ? ' <em>' + esc(p.zoneLabel) + '</em>' : '') + '</h4><ul>' + its.map(function (x) {
            var sz = x.n ? Math.round(26 + 30 * Math.sqrt(x.n / mx)) : 40;
            return '<li tabindex="0" data-tip="' + esc('<b>' + strip_g4(x.label) + '</b>' + esc(qname_g6(p, q)) + (x.n ? ' · ' + fmt(x.n) + ' ' + nl : '') + (x.note ? '<br>' + x.note : '')) + '" aria-label="' + esc(strip_g4(x.label) + ', ' + qname_g6(p, q) + (x.n ? ', ' + x.n + ' ' + nl : '')) + '">' + mono_g6(x, sz) + '<b>' + x.label + '</b>' + (x.sub || x.n ? '<small>' + (x.sub ? x.sub : fmt(x.n) + ' ' + nl) + '</small>' : '') + '</li>';
          }).join('') + '</ul></section>';
        });
        var sizes = p.items.some(function (x) { return x.n; }) ? '<p class="vac-note">Bigger marker = more ' + esc(nl) + ' (area is proportional). Items are sorted by ' + esc(nl) + ' inside each quadrant; where an item sits inside its quadrant means nothing.</p>' : '<p class="vac-note">Where an item sits inside its quadrant means nothing; only the quadrant does.</p>';
        var r0 = mount(t, '<div class="vac-chart">' + head_g4(p) + frame_g6(p, cells, 'gal') + sizes + foot_g4(p) + viewData(['Item', 'Quadrant'].concat(p.items.some(function (x) { return x.n; }) ? [nl.charAt(0).toUpperCase() + nl.slice(1)] : []), Q_ORDER_G6.reduce(function (a, q) { return a.concat(p.items.filter(function (x) { return x.q === q; }).sort(function (m, n) { return (n.n || 0) - (m.n || 0); }).map(function (x) { return [cell_g5(x.label), esc(qname_g6(p, q))].concat(p.items.some(function (y) { return y.n; }) ? [x.n ? fmt(x.n) : '—'] : []); })); }, [])) + '</div>');
        I.wireTips(r0); return r0;
      } },
    /* ---------- PR-01 Quadrant v4: variant 'framework' (a 2x2 of words: Ansoff, Eisenhower, effort and impact) ----------
       {variant:'framework', title?, caption?, axes:{xLow, xHigh, yLow, yHigh}, cells:{tl, tr, bl, br:{title, text?, items?:[text], tag?}}, focus?:'tl'|'tr'|'bl'|'br', focusLabel?, source?}
       One box per quadrant with its name, one line on what it means, and the items that fall in it. focus tints one box and names why. */
    { when: function (p) { return p.variant === 'framework'; },
      render: function (t, p) {
        var cells = Q_ORDER_G6.map(function (q) {
          var c0 = (p.cells || {})[q] || { title: '' }, f = p.focus === q, ff = f ? fill_g4(p.focusColor || 'accent', 12) : null;
          return '<section class="q6c fw ' + q + (f ? ' focus' : '') + '"' + (f ? ' style="background:' + ff.fill + '"' : '') + '><h4>' + esc(c0.title) + (f && p.focusLabel ? ' <em>' + esc(p.focusLabel) + '</em>' : '') + (c0.tag ? ' <span class="tg">' + esc(c0.tag) + '</span>' : '') + '</h4>' + (c0.text ? '<p>' + c0.text + '</p>' : '') + (c0.items && c0.items.length ? '<ul>' + c0.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') + '</section>';
        });
        return mount(t, '<div class="vac-chart">' + head_g4(p) + frame_g6(p, cells, 'fwk') + foot_g4(p) + '</div>');
      } },
    /* ---------- PR-01 Quadrant v4: variant 'spectrum' (one judgement axis: build to buy, self-guided to clinician-led) ----------
       {variant:'spectrum', title, caption?, ends:[left, right], items:[{label, x:0..1, group?, sub?, note?}], groups?:[{id, name, color}], zones?:[{from, to, label}], width?, source?} */
    { when: function (p) { return p.variant === 'spectrum'; },
      render: function (t, p) {
        var W = p.width || 1000, L = 20, R = 20, G = {}, LV = 34, lv = { up: [], dn: [] }, s = '';
        (p.groups || []).forEach(function (g) { G[g.id] = g; });
        var X = function (v) { return L + (W - L - R) * v; }, its = p.items.slice().sort(function (a, b) { return a.x - b.x; });
        var place = its.map(function (it, i) {
          var x = X(it.x), w = Math.max(tw_g4(it.label, 12.5) + 4, it.sub ? tw_g4(it.sub, 11) : 0) + 14, side = i % 2 ? 'dn' : 'up', a = Math.max(L, Math.min(x - w / 2, W - R - w)), k = 0;
          while (lv[side][k] != null && lv[side][k] > a) k++;
          lv[side][k] = a + w; return { it: it, x: x, cx: a + w / 2, side: side, k: k };
        });
        var nU = lv.up.length || 1, nD = lv.dn.length || 1, zh = (p.zones || []).length ? 24 : 0, mid = zh + 18 + nU * LV, H = mid + 26 + nD * LV + 24;
        (p.zones || []).forEach(function (z, i) { var zf = fill_g4('series-7', i % 2 ? 10 : 18); s += '<rect x="' + X(z.from) + '" y="2" width="' + (X(z.to) - X(z.from)) + '" height="' + (H - 30) + '" style="fill:' + zf.fill + '"/><text x="' + ((X(z.from) + X(z.to)) / 2) + '" y="16" text-anchor="middle" style="font-size:var(--fs-xs, 11px);font-weight:800;letter-spacing:.06em;text-transform:uppercase;fill:' + zf.text + '">' + esc(z.label) + '</text>'; });
        var mk = I.nid('sp');
        s += '<defs>' + marker_g4(mk, 'var(--ink)') + '</defs><line x1="' + (L + 4) + '" x2="' + (W - R - 4) + '" y1="' + mid + '" y2="' + mid + '" style="stroke:var(--ink);stroke-width:2" marker-end="url(#' + mk + ')" marker-start="url(#' + mk + ')"/>';
        place.forEach(function (o) {
          var up = o.side === 'up', ly = up ? mid - 26 - o.k * LV : mid + 30 + o.k * LV, it = o.it, g = G[it.group] || {}, col = c(g.color || 'accent');
          s += '<line x1="' + o.x + '" x2="' + o.x + '" y1="' + (up ? ly + 16 : mid) + '" y2="' + (up ? mid : ly - 12) + '" style="stroke:var(--line)"/>';
          if (Math.abs(o.cx - o.x) > 2) s += '<line x1="' + o.x + '" x2="' + o.cx + '" y1="' + (up ? ly + 16 : ly - 12) + '" y2="' + (up ? ly + 16 : ly - 12) + '" style="stroke:var(--line)"/>';
          s += '<circle class="hit" cx="' + o.x + '" cy="' + mid + '" r="7" style="fill:' + col + ';stroke:var(--paper);stroke-width:2" data-tip="' + esc('<b>' + strip_g4(it.label) + '</b>' + (g.name ? g.name + ' · ' : '') + Math.round(100 * it.x) + '% of the way to ' + strip_g4(p.ends[1]) + (it.note ? '<br>' + it.note : '')) + '"/>';
          s += '<text x="' + o.cx + '" y="' + ly + '" text-anchor="middle" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:var(--ink)">' + esc(strip_g4(it.label)) + '</text>' + (it.sub ? '<text x="' + o.cx + '" y="' + (ly + 13) + '" text-anchor="middle" class="lbl2">' + esc(strip_g4(it.sub)) + '</text>' : '');
        });
        s += '<text x="' + L + '" y="' + (H - 6) + '" style="font-size:var(--fs-md, 13px);font-weight:800;fill:var(--ink)">← ' + esc(p.ends[0]) + '</text><text x="' + (W - R) + '" y="' + (H - 6) + '" text-anchor="end" style="font-size:var(--fs-md, 13px);font-weight:800;fill:var(--ink)">' + esc(p.ends[1]) + ' →</text>';
        var where = function (v) { return v < 0.4 ? 'Leans ' + p.ends[0].toLowerCase() : v > 0.6 ? 'Leans ' + p.ends[1].toLowerCase() : 'In the middle'; };
        var r0 = mount(t, '<div class="vac-chart">' + head_g4(p) + svgOpen_g4(W, H, p.label || ('Spectrum from ' + p.ends[0] + ' to ' + p.ends[1] + ': ' + its.map(function (x) { return strip_g4(x.label) + ' ' + where(x.x).toLowerCase(); }).join('; '))) + s + '</svg>' + ((p.groups || []).length ? I.legend(p.groups.map(function (g) { return { text: g.name, color: g.color }; })) : '') + foot_g4(p, 'Placement is a judgement, not a measurement.') + viewData(['Item', 'Where it sits'].concat((p.groups || []).length ? ['Group'] : []), its.map(function (x) { return [cell_g5(x.label), esc(where(x.x))].concat((p.groups || []).length ? [esc((G[x.group] || {}).name || '—')] : []); })) + '</div>');
        I.wireTips(r0); return r0;
      } },
    /* ---------- PR-01 Quadrant v4: variant 'kano' (Kano model: basics, performance, delighters) ----------
       {variant:'kano', title, caption?, items:[{label, type:'basic'|'performance'|'delighter'|'indifferent', x:0..1 (how fully delivered today), note?}], width?, height?, source?} */
    { when: function (p) { return p.variant === 'kano'; },
      render: function (t, p) {
        var W = p.width || 640, H = p.height || 440, L = 16, R = 130, T = 20, B = 40, cx = (L + W - R) / 2, cy = (T + H - B) / 2, hw = (W - R - L) / 2, hh = (H - B - T) / 2;
        var K = { basic: { n: 'Basics (must-be)', c: 'series-1', f: function (x) { return -Math.exp(-3 * (x + 1)); }, say: 'Expected: missing it angers people; doing it well earns no credit' },
                  performance: { n: 'Performance', c: 'series-2', f: function (x) { return x; }, say: 'More is better, in proportion' },
                  delighter: { n: 'Delighters', c: 'series-3', f: function (x) { return Math.exp(3 * (x - 1)); }, say: 'Unexpected: absence costs nothing; presence delights' },
                  indifferent: { n: 'Indifferent', c: 'series-7', f: function () { return 0; }, say: 'Nobody notices either way' } };
        var PX = function (x) { return cx + hw * x; }, PY = function (y) { return cy - hh * y; }, s = '', ty = { basic: 0, performance: 0, delighter: 0, indifferent: 0 };
        p.items.forEach(function (it) { ty[it.type] = 1; });
        s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + cy + '" y2="' + cy + '" style="stroke:var(--ink);stroke-width:1.5"/><line x1="' + cx + '" x2="' + cx + '" y1="' + T + '" y2="' + (H - B) + '" style="stroke:var(--ink);stroke-width:1.5"/>';
        s += txt(cx + 8, T + 12, 'Delighted', 'lbl2') + txt(cx + 8, H - B - 4, 'Dissatisfied', 'lbl2') + txt(L, H - 10, '← Not delivered', 'lbl2') + txt(W - R, H - 10, 'Fully delivered →', 'lbl2', 'end');
        Object.keys(K).forEach(function (k) {
          if (!ty[k] && k === 'indifferent') return; var o = K[k], pts = []; for (var i = 0; i <= 40; i++) { var x = -1 + i / 20; pts.push(PX(x) + ',' + PY(o.f(x))); }
          s += '<polyline points="' + pts.join(' ') + '" fill="none" style="stroke:' + c(o.c) + ';stroke-width:' + (k === 'indifferent' ? 2 : 2.5) + (k === 'indifferent' ? ';stroke-dasharray:5 4' : '') + '"/>';
        });
        var ends = Object.keys(K).filter(function (k) { return ty[k] || k !== 'indifferent'; }).map(function (k) { return { x: W - R + 10, y: PY(K[k].f(1)) + 4, t: K[k].n, k: k }; });
        spread_g4(ends, 16).forEach(function (e) { s += '<text x="' + e.x + '" y="' + e.y + '" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:var(--ink)"><tspan style="fill:' + c(K[e.k].c) + '">━</tspan> ' + esc(e.t) + '</text>'; });
        var num = 0, order = ['basic', 'performance', 'delighter', 'indifferent'], listed = [];
        order.forEach(function (k) { p.items.forEach(function (it) { if ((K[it.type] ? it.type : 'indifferent') === k) listed.push(it); }); });
        listed.forEach(function (it) { var o = K[it.type] || K.indifferent, xx = 2 * it.x - 1, x = PX(xx), y = PY(o.f(xx)); it._n = ++num;
          s += '<g class="hit" tabindex="0" data-tip="' + esc('<b>' + it._n + '. ' + strip_g4(it.label) + '</b>' + o.n + ' · ' + Math.round(100 * it.x) + '% delivered today' + (it.note ? '<br>' + it.note : '')) + '" aria-label="' + esc(it._n + '. ' + strip_g4(it.label) + ', ' + o.n) + '"><circle cx="' + x + '" cy="' + y + '" r="10" style="fill:' + c(o.c) + ';stroke:var(--paper);stroke-width:2"/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:' + I.onFill(o.c) + ';pointer-events:none">' + it._n + '</text></g>'; });
        var side = '<div class="vac-kano-l">' + order.filter(function (k) { return listed.some(function (it) { return (K[it.type] ? it.type : 'indifferent') === k; }); }).map(function (k) { var o = K[k]; return '<section><h4><i style="background:' + c(o.c) + '"></i>' + esc(o.n) + '</h4><p>' + esc(o.say) + '</p><ol>' + listed.filter(function (it) { return (K[it.type] ? it.type : 'indifferent') === k; }).map(function (it) { return '<li value="' + it._n + '"><b>' + it.label + '</b> <span>' + Math.round(100 * it.x) + '% delivered</span></li>'; }).join('') + '</ol></section>'; }).join('') + '</div>';
        var r0 = mount(t, '<div class="vac-chart">' + head_g4(p) + '<div class="vac-kano">' + svgOpen_g4(W, H, p.label || ('Kano chart: ' + p.items.map(function (x) { return strip_g4(x.label) + ' is ' + (K[x.type] || K.indifferent).n.toLowerCase(); }).join('; '))) + s + '</svg>' + side + '</div>' + foot_g4(p, 'Across: how fully the feature is delivered. Up: how members feel. Each numbered feature sits on the curve for its type, at how far it is delivered today.') + viewData(['Feature', 'Type', 'What that means', 'Delivered today'], p.items.map(function (x) { var o = K[x.type] || K.indifferent; return [cell_g5(x.label), esc(o.n), esc(o.say), Math.round(100 * x.x) + '%']; })) + '</div>');
        I.wireTips(r0); return r0;
      } }
  ]);

  /* ---------------------------------------------------------------------
     PR-02 BubbleTimeline · v2 · Charts · position & relationship
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 11, ST Product Marketing Hub: variant 'lanes' {variant:'lanes', lanes:[name], types:[{id, name, color}], min, max, ticks:[{at, label}],…
           when p.variant === 'lanes'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.BubbleTimeline = layers([
    /* ---------- BubbleTimeline (sized marks on a time or value axis) ----------
       props: {min, max, step, tickFormat, items:[{x, n, label, sub, color, shape:'circle'|'diamond', side:'up'|'down', lift}], maxN, maxR, width, height} */
    function (t, p) {
      var W = p.width || 1000, H = p.height || 290, x0 = 40, x1 = W - 40, mid = H * 0.48, s = '';
      var sx = function (v) { return x0 + (x1 - x0) * (v - p.min) / (p.max - p.min); }, maxN = p.maxN || Math.max.apply(null, p.items.map(function (i) { return i.n || 0; })), R = p.maxR || 30;
      for (var v = p.min; v <= p.max; v += (p.step || 1)) s += '<line class="grid dash" x1="' + sx(v) + '" x2="' + sx(v) + '" y1="20" y2="' + (H - 34) + '"/>' + txt(sx(v), H - 12, p.tickFormat ? p.tickFormat(v) : v, 'lbl', 'middle');
      s += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + mid + '" y2="' + mid + '" stroke-width="2" style="stroke:var(--ink)"/>';
      p.items.forEach(function (it) {
        var x = sx(it.x), cc = c(it.color || 'accent'), r = it.n ? Math.max(9, R * Math.sqrt(it.n / maxN)) : 8, up = it.side !== 'down', ly = up ? mid - r - 16 - (it.lift || 0) : mid + r + 22 + (it.lift || 0);
        s += '<line x1="' + x + '" x2="' + x + '" y1="' + (up ? ly + 6 : mid + r) + '" y2="' + (up ? mid - r : ly - 14) + '" style="stroke:var(--muted)" stroke-width="1"/>';
        if (it.shape === 'diamond') s += '<rect class="hit" x="' + (x - 7) + '" y="' + (mid - 7) + '" width="14" height="14" transform="rotate(45 ' + x + ' ' + mid + ')" stroke-width="2.5" style="fill:var(--paper);stroke:' + cc + '" data-tip="' + esc(it.tip || ('<b>' + strip_g4(it.label) + '</b>' + strip_g4(it.sub || ''))) + '"/>';
        else s += '<circle class="hit" cx="' + x + '" cy="' + mid + '" r="' + r + '" stroke-width="2" style="fill:' + cc + ';stroke:var(--paper);opacity:.92" data-tip="' + esc(it.tip || ('<b>' + strip_g4(it.label) + '</b>' + strip_g4(it.sub || '') + (it.n ? ' · ' + fmt(it.n) : ''))) + '"/>' + (it.n && r > 13 ? '<text x="' + x + '" y="' + (mid + 4) + '" text-anchor="middle" style="font-size:var(--fs-xs-plus, 11.5px);font-weight:800;fill:' + I.onFill(it.color || 'accent') + ';pointer-events:none">' + it.n + '</text>' : '');
        var hw = Math.max(String(strip_g4(it.label)).length * 6.9, String(strip_g4(it.sub || '')).length * 6.2) / 2, lx = Math.max(hw + 4, Math.min(W - hw - 4, x));
        s += txt(lx, ly, it.label, 'lbl', 'middle') + (it.sub ? txt(lx, ly + 14, it.sub, 'lbl2', 'middle') : '');
      });
      return chartWrap(t, svg(W, H, s, p.label), viewData(['When', 'Item', 'Detail'].concat(p.items.some(function (it) { return it.n; }) ? ['Size'] : []), p.items.map(function (it) { return [p.tickFormat ? cell_g5(p.tickFormat(it.x)) : cell_g5(it.x), cell_g5(it.label), cell_g5(it.sub || '')].concat(p.items.some(function (q) { return q.n; }) ? [it.n ? fmt(it.n) : '—'] : []); })));
    },
    /* ---------- PR-02 BubbleTimeline v2: variant 'lanes' ----------
       {variant:'lanes', lanes:[name], types:[{id, name, color}], min, max, ticks:[{at, label}], items:[{lane, at, type, amount?, amountText?, label, tip?}], maxR?, width?, title?, label?} — one row per lane; dots sized by amount, coloured by type */
    { when: function (p) { return p.variant === 'lanes'; },
      render: function (t, p) {
        var W = p.width || 1000, L = 130, R = 30, RH = 30, T = 26, H = T + p.lanes.length * RH + 14, TY = {}, s = '';
        p.types.forEach(function (k) { TY[k.id] = k; });
        var mxA = Math.max.apply(null, p.items.map(function (i) { return i.amount || 0; })) || 1, maxR = p.maxR || 12;
        var X = function (v) { return L + (W - L - R) * (v - p.min) / (p.max - p.min); };
        (p.ticks || []).forEach(function (k) { s += '<line x1="' + X(k.at) + '" x2="' + X(k.at) + '" y1="' + (T - 6) + '" y2="' + (H - 10) + '" style="stroke:var(--line)"/><text x="' + X(k.at) + '" y="' + (T - 12) + '" text-anchor="middle" class="ax">' + k.label + '</text>'; });
        p.lanes.forEach(function (ln, i) { var y = T + i * RH + RH / 2; s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" style="stroke:var(--line);stroke-dasharray:2 4"/><text x="' + (L - 10) + '" y="' + (y + 4) + '" text-anchor="end" class="lbl" style="font-weight:700">' + esc(ln) + '</text>'; });
        var rows = [];
        p.items.slice().sort(function (a, b) { return (b.amount || 0) - (a.amount || 0); }).forEach(function (it) {
          var i = p.lanes.indexOf(it.lane), y = T + i * RH + RH / 2, r = it.amount ? 4 + (maxR - 4) * Math.sqrt(it.amount / mxA) : 4, ty = TY[it.type] || {};
          s += '<circle cx="' + X(it.at) + '" cy="' + y + '" r="' + r + '" tabindex="0" style="fill:' + c(ty.color || 'accent') + ';stroke:var(--paper);stroke-width:1.5" data-tip="' + esc('<b>' + it.label + '</b>' + it.lane + ' · ' + (ty.name || it.type) + (it.amountText ? ' · ' + it.amountText : '') + (it.tip ? '<br>' + it.tip : '')) + '" aria-label="' + esc(it.lane + ', ' + (ty.name || it.type) + ': ' + strip_b13(it.label) + (it.amountText ? ', ' + it.amountText : '')) + '"/>';
          rows.push([it.lane, ty.name || it.type, strip_b13(it.label), it.amountText || '']);
        });
        var r0 = mount(t, '<div class="vac-chart">' + (p.title ? '<h3 class="vac-h3">' + p.title + '</h3>' : '') + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Events by lane over time') + '">' + s + '</svg>' + I.legend(p.types.map(function (k) { return { text: k.name, color: k.color }; })) + '<p class="vac-note">Each dot is one event, coloured by type; larger dots carry a disclosed amount. Hover or focus a dot for the details.</p>' + (I.viewData ? I.viewData(['Lane', 'Type', 'Event', 'Amount'], rows) : '') + '</div>');
        I.wireTips(r0); return r0;
      } }
  ]);

  /* ---------------------------------------------------------------------
     PR-03 Butterfly · v2 · Charts · position & relationship
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- Butterfly (two-sided ranked pills) ----------
     props: {left:{title, color, items:[{text, w}]}, right:{...}} — w 0..1 prominence; rows pair up
     v2 variant:'pips' {left:{title, sub, color}, right:{...}, of:4, rows:[{label, a, b, aNote, bNote, tip}], showDiff:true, note} */
  V.Butterfly = function (t, p) {
    if (p.variant === 'pips') {
      var of = p.of || 4, lc = c(p.left.color || 'warn'), rc = c(p.right.color || 'accent');
      function pp(n, col, rev) { var a = []; for (var i = 0; i < of; i++) a.push('<i style="' + (i < n ? 'background:' + col : '') + '"></i>'); if (rev) a.reverse(); return '<span class="pp" role="img" aria-label="' + n + ' of ' + of + '">' + a.join('') + '</span>'; }
      var h = '<div class="vac-bfp"><div class="hd l" style="color:' + lc + '"><b>' + p.left.title + '</b>' + (p.left.sub ? '<small>' + p.left.sub + '</small>' : '') + '</div><div></div><div class="hd r" style="color:' + rc + '"><b>' + p.right.title + '</b>' + (p.right.sub ? '<small>' + p.right.sub + '</small>' : '') + '</div>';
      p.rows.forEach(function (r) { var d = r.a - r.b; h += '<div class="sd l">' + (r.aNote ? '<span class="nt">' + r.aNote + '</span>' : '') + (p.showDiff !== false && d > 0 ? '<em style="color:' + lc + '">+' + d + '</em>' : '<em></em>') + pp(r.a, lc, true) + '</div><div class="lb"' + (r.tip ? ' data-tip="' + esc(r.tip) + '"' : '') + '>' + r.label + '</div><div class="sd r">' + pp(r.b, rc, false) + (p.showDiff !== false && d < 0 ? '<em style="color:' + rc + '">+' + (-d) + '</em>' : '<em></em>') + (r.bNote ? '<span class="nt">' + r.bNote + '</span>' : '') + '</div>'; });
      var rb = mount(t, h + '</div>' + (p.note ? '<p class="vac-note" style="text-align:center">' + p.note + '</p>' : '')); I.wireTips(rb); return rb;
    }
    var n = Math.max(p.left.items.length, p.right.items.length), W = 620, mid = W / 2, RH = 42, H = n * RH + 30, s = '', MW = mid - 20;
    s += '<line x1="' + mid + '" x2="' + mid + '" y1="0" y2="' + (n * RH) + '" stroke-width="2" style="stroke:var(--ink)"/>';
    function side(items, col, left) { items.forEach(function (it, i) { var w = 90 + (MW - 90) * it.w, y = i * RH + 6, x = left ? mid - 6 - w : mid + 6; s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="30" rx="15" stroke-width="1.5" style="fill:color-mix(in srgb,' + c(col) + ' 18%,var(--paper));stroke:' + c(col) + '"/>' + txt(x + w / 2, y + 19, it.text, 'lbl', 'middle').replace('class="lbl"', 'class="lbl" style="font-size:var(--fs-sm, 12px)"'); }); }
    side(p.left.items, p.left.color || 'warn', true); side(p.right.items, p.right.color || 'ok', false);
    s += '<text x="' + (mid - 10) + '" y="' + (H - 6) + '" text-anchor="end" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:' + c(p.left.color || 'warn') + '">← ' + p.left.title + '</text><text x="' + (mid + 10) + '" y="' + (H - 6) + '" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:' + c(p.right.color || 'ok') + '">' + p.right.title + ' →</text>';
    return chartWrap(t, svg(W, H, s, p.label));
  };

  /* ---------------------------------------------------------------------
     PR-04 Staircase · v2 · Charts · position & relationship
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: variant 'pyramid' (levels of a hierarchy, narrow at the top, words beside each level)
           when p.variant === 'pyramid'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  /* ---------- Staircase (rising evidence ladder) ----------
     props: {steps:[{year, title, text, tip}], color, width, height, note} */
  V.Staircase = layers([
    function (t, p) {
      var W = p.width || 1000, H = p.height || 240, n = p.steps.length, gap = 10, bw = (W - gap * (n - 1)) / n, s = '';
      p.steps.forEach(function (st, i) {
        var h = 96 + (H - 100) * i / (n - 1), x = i * (bw + gap), y = H - h, op = 0.3 + 0.7 * i / (n - 1), col = c(p.color || 'accent');
        s += '<g class="hit"' + (st.tip ? ' data-tip="' + esc(st.tip) + '"' : '') + '><rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="6" style="fill:color-mix(in srgb,' + col + ' ' + tint(p.color || 'accent', Math.round(op * 100))[0] + '%,var(--paper))"/>';
        var tm = tint(p.color || 'accent', Math.round(op * 100)), tc = tm[1];
        s += '<text x="' + (x + 10) + '" y="' + (y + 18) + '" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:' + tc + '">' + st.year + '</text><text x="' + (x + 10) + '" y="' + (y + 34) + '" style="font-size:var(--fs-md, 13px);font-weight:800;fill:' + tc + '">' + st.title + '</text>';
        I.wrapLines(st.text, Math.floor(bw / 6.4)).slice(0, 3).forEach(function (l, k) { s += '<text x="' + (x + 10) + '" y="' + (y + 50 + k * 13) + '" style="font-size:var(--fs-xs, 11px);fill:' + tc + '">' + l + '</text>'; });
        s += '</g>';
      });
      return chartWrap(t, svg(W, H, s, p.label), p.note ? '<p class="vac-note">' + p.note + '</p>' : '');
    },
    /* ---------- PR-04 Staircase v2: variant 'pyramid' (levels of a hierarchy) ----------
       {variant:'pyramid', title?, caption?, levels:[{title, text?, n?}] (top first), current?:index, color?, nLabel?, source?} — narrow at the top; the words sit beside each level so nothing has to squeeze into the point */
    { when: function (p) { return p.variant === 'pyramid'; },
      render: function (t, p) {
        var L = p.levels, n = L.length, W = p.width || 1000, PW = 380, LH = 58, G = 4, T = 6, H = T + n * (LH + G) + 4, col = p.color || 'accent', s = '', cx = PW / 2 + 10;
        L.forEach(function (lv, i) {
          var y = T + i * (LH + G), wt = 70 + (PW - 70) * i / n, wb = 70 + (PW - 70) * (i + 1) / n, op = Math.round(100 - 62 * i / Math.max(1, n - 1)), f = fill_g4(col, op), cur = p.current === i;
          s += '<g tabindex="0" aria-label="' + esc('Level ' + (i + 1) + ' of ' + n + ': ' + strip_g4(lv.title) + (lv.n != null ? ', ' + fmt(lv.n) + (p.nLabel ? ' ' + p.nLabel : '') : '') + (lv.text ? '. ' + strip_g4(lv.text) : '') + (cur ? '. You are here.' : '')) + '"><polygon points="' + (cx - wt / 2) + ',' + y + ' ' + (cx + wt / 2) + ',' + y + ' ' + (cx + wb / 2) + ',' + (y + LH) + ' ' + (cx - wb / 2) + ',' + (y + LH) + '" style="fill:' + f.fill + (cur ? ';stroke:var(--ink);stroke-width:3' : '') + '"/>';
          if (lv.n != null) s += '<text x="' + cx + '" y="' + (y + LH / 2 + 5) + '" text-anchor="middle" style="font-size:var(--fs-md, 13px);font-weight:800;fill:' + f.text + '">' + fmt(lv.n) + '</text>';
          var tx = cx + PW / 2 + 40; s += '<line x1="' + (cx + wb / 2 - 4) + '" x2="' + (tx - 8) + '" y1="' + (y + LH / 2) + '" y2="' + (y + LH / 2) + '" style="stroke:var(--line);stroke-width:1.5"/>';
          s += '<text x="' + tx + '" y="' + (y + (lv.text ? 22 : 34)) + '" style="font-size:var(--fs-md, 13px);font-weight:800;fill:var(--ink)">' + esc(lv.title) + (cur ? ' <tspan style="font-size:var(--fs-xs, 11px);fill:var(--accent)">◀ YOU ARE HERE</tspan>' : '') + '</text>';
          if (lv.text) I.wrapLines(lv.text, Math.floor((W - tx - 10) / 6.4)).slice(0, 2).forEach(function (l, k) { s += '<text x="' + tx + '" y="' + (y + 39 + k * 14) + '" style="font-size:var(--fs-sm, 12px);fill:var(--text)">' + esc(l) + '</text>'; });
          s += '</g>';
        });
        return mount(t, '<div class="vac-chart vac-pyr">' + head_g4(p) + svgOpen_g4(W, H, p.label || ('Pyramid, top to bottom: ' + L.map(function (l) { return strip_g4(l.title); }).join(', '))) + s + '</svg>' + foot_g4(p, p.nLabel ? 'Numbers inside are ' + esc(p.nLabel) + ' at each level.' : '') + viewData(['Level', 'Name'].concat(L.some(function (l) { return l.n != null; }) ? [p.nLabel || 'Count'] : []).concat(['What it means']), L.map(function (l, i) { return [String(i + 1), strip_g4(l.title)].concat(L.some(function (x) { return x.n != null; }) ? [l.n != null ? fmt(l.n) : '—'] : []).concat([strip_g4(l.text || '')]); })) + '</div>');
      } }
  ]);

  /* ---------------------------------------------------------------------
     PR-05 Venn · v1 · Charts · position & relationship
     First logged from Physitrack Prep Guide, OrthoPath prototype.
     --------------------------------------------------------------------- */
  /* ---------- PR-05 Venn ----------
     props: {panels:[{title, caption, mode:'separate'|'overlap', a:{label, color, items}, b:{label, color, items}, both:{label, items}, inner:{label, color, items}}]} */
  V.Venn = function (t, p) {
    function pill(x, y, text, col, warm) { var w = Math.max(70, text.length * 6.6 + 22); return '<rect x="' + (x - w / 2) + '" y="' + (y - 12) + '" width="' + w + '" height="24" rx="12" stroke-width="1.5" style="fill:var(--paper);stroke:' + c(warm ? 'warn' : col) + '"/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);font-weight:700;fill:var(--ink)">' + text + '</text>'; }
    function col(items, x, y0, colr, warm) { return items.map(function (it, i) { return pill(x, y0 + i * 32, it, colr, warm); }).join(''); }
    function one(pn) {
      var W = 580, H = 330, R = 140, cy = 170, s = '', a = pn.a, b = pn.b, aid = I.nid('vn'), ca = c(a.color || 'ok'), cb = c(b.color || 'accent');
      if (pn.mode === 'overlap') {
        var ax = 200, bx = 380;
        s += '<circle cx="' + ax + '" cy="' + cy + '" r="' + R + '" stroke-width="2" style="fill:' + ca + ';fill-opacity:.1;stroke:' + ca + '"/><circle cx="' + bx + '" cy="' + cy + '" r="' + R + '" stroke-width="2" style="fill:' + cb + ';fill-opacity:.1;stroke:' + cb + '"/>';
        s += '<text x="' + (ax - 70) + '" y="' + (cy - R + 30) + '" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:color-mix(in srgb,' + ca + ' calc(70% * var(--text-mix, 1)),var(--ink))">' + a.label + '</text><text x="' + (bx + 70) + '" y="' + (cy - R + 30) + '" text-anchor="end" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:color-mix(in srgb,' + cb + ' calc(70% * var(--text-mix, 1)),var(--ink))">' + b.label + '</text>';
        var bothY = cy - ((pn.both.items.length - 1) * 32) / 2;
        s += halo(290, cy - R + 8, (pn.both.label || 'Overlap').toUpperCase(), 'font-size:var(--fs-2xs, 10.5px);font-weight:800;letter-spacing:.08em;fill:var(--warn)', 'middle');
        s += col(a.items, ax - 62, cy - ((a.items.length - 1) * 32) / 2, a.color || 'ok') + col(pn.both.items, 290, bothY, 'warn', true);
        if (pn.inner) { var iy = cy - 30 - ((pn.inner.items.length - 1) * 30) / 2; s += '<rect x="' + (bx - 30) + '" y="' + (iy - 34) + '" width="170" height="' + (pn.inner.items.length * 30 + 44) + '" rx="20" stroke-width="1.8" stroke-dasharray="5 4" style="fill:' + c(pn.inner.color || 'ok') + ';fill-opacity:.08;stroke:' + c(pn.inner.color || 'ok') + '"/><text x="' + (bx + 55) + '" y="' + (iy - 16) + '" text-anchor="middle" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:color-mix(in srgb,' + c(pn.inner.color || 'ok') + ' calc(70% * var(--text-mix, 1)),var(--ink))">' + pn.inner.label + '</text>' + col(pn.inner.items, bx + 55, iy + 6, pn.inner.color || 'ok'); s += col(b.items, bx + 55, iy + pn.inner.items.length * 30 + 34, b.color || 'accent'); }
        else s += col(b.items, bx + 62, cy - ((b.items.length - 1) * 32) / 2, b.color || 'accent');
      } else {
        var ax2 = 170, bx2 = 450, r2 = 130;
        s += arrowDef(aid) + '<circle cx="' + ax2 + '" cy="' + cy + '" r="' + (R + 10) + '" stroke-width="2" style="fill:' + ca + ';fill-opacity:.1;stroke:' + ca + '"/><circle cx="' + bx2 + '" cy="' + cy + '" r="' + (r2 - 20) + '" stroke-width="2" style="fill:' + cb + ';fill-opacity:.1;stroke:' + cb + '"/><line x1="' + (ax2 + R + 14) + '" x2="' + (bx2 - r2 + 14) + '" y1="' + cy + '" y2="' + cy + '" stroke-width="2" marker-end="url(#' + aid + ')" style="stroke:var(--muted)"/>';
        s += '<text x="' + ax2 + '" y="' + (cy - R + 18) + '" text-anchor="middle" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:color-mix(in srgb,' + ca + ' calc(70% * var(--text-mix, 1)),var(--ink))">' + a.label + '</text><text x="' + bx2 + '" y="' + (cy - r2 + 44) + '" text-anchor="middle" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:color-mix(in srgb,' + cb + ' calc(70% * var(--text-mix, 1)),var(--ink))">' + b.label + '</text>';
        s += col(a.items, ax2, cy + 8 - ((a.items.length - 1) * 32) / 2, a.color || 'ok') + col(b.items, bx2, cy + 14 - ((b.items.length - 1) * 32) / 2, b.color || 'accent');
      }
      return '<figure class="vac-venn"><figcaption><b>' + pn.title + '</b></figcaption><div class="vac-chart">' + I.svg(W, H, s, pn.title + ': ' + a.label + ' and ' + b.label) + '</div>' + (pn.caption ? '<p class="vac-note" style="text-align:center;margin-top:0">' + pn.caption + '</p>' : '') + '</figure>';
    }
    return mount(t, '<div class="vac-grid" style="--n:' + p.panels.length + ';--g:28px">' + p.panels.map(one).join('') + '</div>' + (p.legend ? I.legend(p.legend) : ''));
  };

  /* ---------------------------------------------------------------------
     PR-06 ScatterPlot · v3 · Charts · position & relationship
     First logged from Physitrack Prep Guide, OrthoPath prototype. Layers, newest checked first:
       · gap fills, round 4: variant 'connected' (two measures over time, joined in order with arrows); default gains fit:'linear' and bubble size
           when p.variant === 'connected'
       · build 10, Growth Planning Asset Library: variant 'accuracy' (estimated vs actual) {variant:'accuracy', max, tolerance?:0.25, format?, points:[{label, est,…
           when p.variant === 'accuracy'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.ScatterPlot = layers([
    /* ---------- PR-06 ScatterPlot ----------
       props: {x:{min, max, step, format, label}, y:{...}, series:[{name, color, points:[{x, y, label, r, tip}], connect, endLabel}], diagonal:{label}, width, height, note} */
    function (t, p) {
      var W = p.width || 560, H = p.height || 380, padL = 56, padR = 70, padT = 16, padB = 48, x0 = padL, x1 = W - padR, y0 = padT, y1 = H - padB, s = '';
      var fx = function (v) { return fmt(v, p.x.format || {}); }, fy = function (v) { return fmt(v, p.y.format || {}); };
      var sx = function (v) { return x0 + (x1 - x0) * (v - p.x.min) / (p.x.max - p.x.min); }, sy = function (v) { return y1 - (y1 - y0) * (v - p.y.min) / (p.y.max - p.y.min); };
      for (var v = p.y.min; v <= p.y.max + 1e-9; v += p.y.step) s += '<line class="grid" x1="' + x0 + '" x2="' + x1 + '" y1="' + sy(v) + '" y2="' + sy(v) + '"/>' + txt(x0 - 8, sy(v) + 4, fy(v), 'ax', 'end');
      for (var u = p.x.min; u <= p.x.max + 1e-9; u += p.x.step) s += '<line class="grid dash" x1="' + sx(u) + '" x2="' + sx(u) + '" y1="' + y0 + '" y2="' + y1 + '"/>' + txt(sx(u), y1 + 17, fx(u), 'ax', 'middle');
      if (p.x.label) s += txt((x0 + x1) / 2, H - 6, p.x.label, 'lbl2', 'middle'); if (p.y.label) s += '<text transform="translate(14,' + ((y0 + y1) / 2) + ') rotate(-90)" text-anchor="middle" class="lbl2">' + p.y.label + '</text>';
      if (p.diagonal) { var lo = Math.max(p.x.min, p.y.min), hi = Math.min(p.x.max, p.y.max); s += '<line x1="' + sx(lo) + '" y1="' + sy(lo) + '" x2="' + sx(hi) + '" y2="' + sy(hi) + '" stroke-width="1.5" stroke-dasharray="5 4" style="stroke:var(--series-7)"/>' + halo(sx(hi) - 4, sy(hi) + 18, p.diagonal.label || 'Perfect', 'font-size:var(--fs-xs-plus, 11.5px);fill:var(--muted)', 'end'); }
      /* v3: bubble size — points with s (a third measure) get an area-scaled radius; size:{label, format?, max? px, legend?:[values]} */
      var smax = 0; p.series.forEach(function (se) { se.points.forEach(function (q) { if (q.s != null) smax = Math.max(smax, q.s); }); });
      var rad = function (q) { return q.s != null && p.size ? 4 + ((p.size.max || 26) - 4) * Math.sqrt(q.s / (smax || 1)) : q.r || 5; };
      /* v3: fit:'linear' — least-squares line over every point, with r, R² and the slope in words; points more than 2 SD off the line are ringed */
      var fitTxt = '';
      if (p.fit === 'linear') {
        var A = []; p.series.forEach(function (se) { se.points.forEach(function (q) { A.push(q); }); });
        var nn = A.length, mx2 = A.reduce(function (a, q) { return a + q.x; }, 0) / nn, my2 = A.reduce(function (a, q) { return a + q.y; }, 0) / nn, sxy = 0, sxx = 0, syy = 0;
        A.forEach(function (q) { sxy += (q.x - mx2) * (q.y - my2); sxx += (q.x - mx2) * (q.x - mx2); syy += (q.y - my2) * (q.y - my2); });
        var sl = sxx ? sxy / sxx : 0, ic = my2 - sl * mx2, rr = sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0, res = A.map(function (q) { return q.y - (ic + sl * q.x); }), sd = Math.sqrt(res.reduce(function (a, v) { return a + v * v; }, 0) / Math.max(1, nn - 2));
        var fx0 = p.x.min, fx1 = p.x.max, fy0 = ic + sl * fx0, fy1 = ic + sl * fx1;
        if (fy0 < p.y.min) { fx0 = (p.y.min - ic) / sl; fy0 = p.y.min; } if (fy0 > p.y.max) { fx0 = (p.y.max - ic) / sl; fy0 = p.y.max; } if (fy1 > p.y.max) { fx1 = (p.y.max - ic) / sl; fy1 = p.y.max; } if (fy1 < p.y.min) { fx1 = (p.y.min - ic) / sl; fy1 = p.y.min; }
        s += '<line x1="' + sx(fx0) + '" y1="' + sy(fy0) + '" x2="' + sx(fx1) + '" y2="' + sy(fy1) + '" style="stroke:var(--ink);stroke-width:2"/>';
        var strength = Math.abs(rr) >= 0.7 ? 'strong' : Math.abs(rr) >= 0.4 ? 'moderate' : Math.abs(rr) >= 0.2 ? 'weak' : 'little or no';
        fitTxt = '<b>Best-fit line:</b> r = ' + rr.toFixed(2) + ' (' + strength + (Math.abs(rr) >= 0.2 ? (rr > 0 ? ' positive' : ' negative') : '') + ' relationship), R² = ' + (rr * rr).toFixed(2) + ', n = ' + nn + '. Each ' + (p.fitUnit ? p.fitUnit.x : '1 more on x') + ' goes with ' + (sl >= 0 ? '+' : '−') + fy(Math.abs(sl * (p.fitUnit ? p.fitUnit.dx || 1 : 1))) + ' on y. Correlation, not cause.';
        A.forEach(function (q, k) { q._out = sd && Math.abs(res[k]) > 2 * sd; });
      }
      p.series.forEach(function (se) {
        var col = c(se.color || 'accent'), pts = se.points;
        if (se.connect) s += '<polyline points="' + pts.map(function (q) { return sx(q.x) + ',' + sy(q.y); }).join(' ') + '" fill="none" stroke-width="2" style="stroke:' + col + '"/>';
        pts.forEach(function (q) { var rq = rad(q); s += (q._out ? '<circle cx="' + sx(q.x) + '" cy="' + sy(q.y) + '" r="' + (rq + 5) + '" style="fill:none;stroke:var(--series-4);stroke-width:2.5"/>' : '') + '<circle cx="' + sx(q.x) + '" cy="' + sy(q.y) + '" r="' + rq + '" stroke-width="1.5" style="fill:' + col + ';fill-opacity:' + (se.connect ? 1 : q.s != null && p.size ? .55 : .8) + ';stroke:' + (q.s != null && p.size ? col : 'var(--paper)') + '" data-tip="' + esc(q.tip || ('<b>' + (q.label || se.name) + '</b>' + (p.x.name || 'x') + ' ' + fx(q.x) + ' · ' + (p.y.name || 'y') + ' ' + fy(q.y) + (q.s != null && p.size ? ' · ' + (p.size.label || 'size') + ' ' + fmt(q.s, p.size.format || {}) : '') + (q._out ? '<br>Far from the line' : ''))) + '"/>'; if (q.label && se.labels !== false && (se.labels || !p.size || q.s > smax * 0.25 || q._out)) s += halo(sx(q.x) + rq + 5, sy(q.y) + 4, q.label, 'font-size:var(--fs-sm, 12px);font-weight:700;fill:var(--ink)'); });
        if (se.endLabel) { var lp = pts[pts.length - 1]; s += halo(sx(lp.x) + 9, sy(lp.y) + 4, se.endLabel, 'font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:' + col); }
      });
      var hasS = !!p.size && smax > 0, table = viewData(['Series', p.x.name || 'x', p.y.name || 'y'].concat(hasS ? [p.size.label || 'Size'] : []), [].concat.apply([], p.series.map(function (se) { return se.points.map(function (q) { return [q.label || se.name, fx(q.x), fy(q.y)].concat(hasS ? [q.s != null ? fmt(q.s, p.size.format || {}) : '—'] : []); }); })));
      var li = p.series.length > 1 ? p.series.map(function (se) { return { text: se.name, color: se.color }; }) : [];
      if (p.fit === 'linear') li.push({ text: 'Best-fit line', color: 'ink', shape: 'line' });
      if (p.fit === 'linear' && p.series.some(function (se) { return se.points.some(function (q) { return q._out; }); })) li.push({ text: 'Far from the line (more than 2 SD)', color: 'series-4', shape: 'hollow' });
      var sizeLeg = hasS ? '<div class="vac-legend" aria-label="Size key">' + (p.size.legend || [smax / 4, smax]).map(function (v) { var rv = 4 + ((p.size.max || 26) - 4) * Math.sqrt(v / smax); return '<span><svg width="' + (2 * rv + 2) + '" height="' + (2 * rv + 2) + '" aria-hidden="true"><circle cx="' + (rv + 1) + '" cy="' + (rv + 1) + '" r="' + rv + '" style="fill:none;stroke:var(--muted);stroke-width:1.5"/></svg>' + fmt(v, p.size.format || {}) + ' ' + esc(p.size.label || '') + '</span>'; }).join('') + '</div>' : '';
      return wrap(t, (p.title ? head_g4(p) : '') + I.svg(W, H, s, p.label || 'Scatter plot'), (li.length ? I.legend(li) : '') + sizeLeg + (fitTxt ? '<p class="vac-note">' + fitTxt + '</p>' : '') + table + (p.note ? '<p class="vac-note">' + p.note + '</p>' : '') + (p.source ? '<p class="vac-note">Source: ' + p.source + '</p>' : ''));
    },
    /* ---------- PR-06 ScatterPlot v2: variant 'accuracy' (estimated vs actual) ----------
       {variant:'accuracy', max, tolerance?:0.25, format?, points:[{label, est, act}], xLabel?, yLabel?, title?, label?} — points beyond the tolerance band are flagged and named */
    { when: function (p) { return p.variant === 'accuracy'; },
      render: function (t, p) {
        var W = p.width || 560, H = p.height || 420, L = 56, B = 48, T = 14, R = 24, tol = p.tolerance != null ? p.tolerance : 0.25, F = function (v) { return fmt(v, p.format || {}); };
        var X = function (v) { return L + (W - L - R) * v / p.max; }, Y = function (v) { return H - B - (H - B - T) * v / p.max; }, s = '', st = p.step || p.max / 4;
        for (var v = 0; v <= p.max + 1e-9; v += st) s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="' + T + '" y2="' + (H - B) + '" style="stroke:var(--line)"/><line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" style="stroke:var(--line)"/><text x="' + X(v) + '" y="' + (H - B + 18) + '" text-anchor="middle" class="ax">' + F(v) + '</text><text x="' + (L - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" class="ax">' + F(v) + '</text>';
        var hi = Math.min(p.max, p.max / (1 + tol));
        s += '<polygon points="' + X(0) + ',' + Y(0) + ' ' + X(hi) + ',' + Y(hi * (1 + tol)) + ' ' + X(p.max) + ',' + Y(p.max) + ' ' + X(p.max) + ',' + Y(p.max * (1 - tol)) + '" style="fill:var(--accent);opacity:.12"/><line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(p.max) + '" y2="' + Y(p.max) + '" style="stroke:var(--muted);stroke-width:1.5"/><text x="' + (X(p.max) - 6) + '" y="' + (Y(p.max) + 16) + '" text-anchor="end" class="lbl2">on estimate</text>';
        var rows = [], over = 0, ratios = [];
        p.points.forEach(function (pt) {
          var ratio = pt.act / pt.est, off = ratio > 1 + tol ? 'over' : ratio < 1 - tol ? 'under' : '', col = off ? 'var(--warn)' : 'var(--accent)'; ratios.push(ratio); if (off) over++;
          s += (off ? '<rect x="' + (X(pt.est) - 6) + '" y="' + (Y(pt.act) - 6) + '" width="12" height="12" rx="2"' : '<circle cx="' + X(pt.est) + '" cy="' + Y(pt.act) + '" r="6"') + ' tabindex="0" style="fill:' + col + ';stroke:var(--paper);stroke-width:1.5" data-tip="' + esc('<b>' + pt.label + '</b>Estimated ' + F(pt.est) + ' · actual ' + F(pt.act) + ' (' + (ratio >= 1 ? '+' : '') + Math.round((ratio - 1) * 100) + '%)') + '" aria-label="' + esc(pt.label + ': estimated ' + F(pt.est) + ', actual ' + F(pt.act) + (off ? ', more than ' + Math.round(tol * 100) + '% ' + off : ', within tolerance')) + '"/>';
          if (off) s += '<text x="' + (X(pt.est) - 11) + '" y="' + (Y(pt.act) + 4) + '" text-anchor="end" class="lbl" style="font-size:var(--fs-sm, 12px);paint-order:stroke;stroke:var(--paper);stroke-width:4px">' + esc(pt.label) + '</text>';
          rows.push([pt.label, F(pt.est), F(pt.act), (ratio >= 1 ? '+' : '') + Math.round((ratio - 1) * 100) + '%']);
        });
        ratios.sort(function (a, b) { return a - b; }); var med = ratios.length % 2 ? ratios[(ratios.length - 1) / 2] : (ratios[ratios.length / 2 - 1] + ratios[ratios.length / 2]) / 2;
        s += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 8) + '" text-anchor="middle" class="lbl2">' + esc(p.xLabel || 'Estimated') + '</text><text transform="translate(14 ' + ((T + H - B) / 2) + ') rotate(-90)" text-anchor="middle" class="lbl2">' + esc(p.yLabel || 'Actual') + '</text>';
        var r = mount(t, '<div class="vac-chart">' + head_b12(p) + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Estimated versus actual') + '">' + s + '</svg>' + I.legend([{ text: 'Within ' + Math.round(tol * 100) + '% of estimate', color: 'accent' }, { text: 'More than ' + Math.round(tol * 100) + '% off (square, named)', color: 'warn', shape: 'sq' }, { text: 'Tolerance band', color: 'accent', shape: 'sq' }]) + '<p class="vac-note">Median actual vs estimate: ' + (med >= 1 ? '+' : '') + Math.round((med - 1) * 100) + '%. ' + over + ' of ' + p.points.length + ' outside the band.</p>' + vd(['Item', 'Estimated', 'Actual', 'Difference'], rows) + '</div>');
        I.wireTips(r); return r;
      } },
    /* ---------- PR-06 ScatterPlot v3: variant 'connected' (two measures moving together over time) ----------
       {variant:'connected', title, caption?, x:{min, max, step, format?, label, name?}, y:{...}, series:[{name, color?, points:[{t (period label), x, y, mark?}]}], width?, height?, source?}
       Points join in time order with arrows; the first, last and marked points are named by period. */
    { when: function (p) { return p.variant === 'connected'; },
      render: function (t, p) {
        var W = p.width || 760, H = p.height || 460, L = 64, R = 30, T = 16, B = 52, s = '', u = I.nid('cs'), fx = function (v) { return fmt(v, p.x.format || {}); }, fy = function (v) { return fmt(v, p.y.format || {}); };
        var X = function (v) { return L + (W - L - R) * (v - p.x.min) / (p.x.max - p.x.min); }, Y = function (v) { return H - B - (H - B - T) * (v - p.y.min) / (p.y.max - p.y.min); }, cols = ['accent', 'series-2', 'series-3', 'series-6'];
        for (var v = p.y.min; v <= p.y.max + 1e-9; v += p.y.step) s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/>' + txt(L - 8, Y(v) + 4, fy(v), 'ax', 'end');
        for (var x = p.x.min; x <= p.x.max + 1e-9; x += p.x.step) s += '<line class="grid" x1="' + X(x) + '" x2="' + X(x) + '" y1="' + T + '" y2="' + (H - B) + '"/>' + txt(X(x), H - B + 17, fx(x), 'ax', 'middle');
        s += txt((L + W - R) / 2, H - 8, esc(p.x.label || ''), 'lbl2', 'middle') + '<text transform="translate(14 ' + ((T + H - B) / 2) + ') rotate(-90)" text-anchor="middle" class="lbl2">' + esc(p.y.label || '') + '</text>';
        var rows = [];
        p.series.forEach(function (se, si) {
          var col = c(se.color || cols[si % 4]), pts = se.points;
          s += '<defs>' + marker_g4(u + si, col, false, 10) + '</defs>';
          for (var k = 1; k < pts.length; k++) { var a = pts[k - 1], b2 = pts[k], x0 = X(a.x), y0 = Y(a.y), x1 = X(b2.x), y1 = Y(b2.y), d = Math.hypot(x1 - x0, y1 - y0) || 1, sh = Math.min(9, d / 3); s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x1 - (x1 - x0) / d * sh) + '" y2="' + (y1 - (y1 - y0) / d * sh) + '" marker-end="url(#' + u + si + ')" style="stroke:' + col + ';stroke-width:2"/>'; }
          var lab = [];
          pts.forEach(function (q, k) { var first = k === 0, last = k === pts.length - 1; s += '<circle cx="' + X(q.x) + '" cy="' + Y(q.y) + '" r="' + (first || last ? 6 : 4) + '" style="fill:' + (first ? 'var(--paper)' : col) + ';stroke:' + (first ? col : 'var(--paper)') + ';stroke-width:2" data-tip="' + esc('<b>' + strip_g4(se.name) + ' · ' + q.t + '</b>' + (p.x.name || 'x') + ' ' + fx(q.x) + ' · ' + (p.y.name || 'y') + ' ' + fy(q.y)) + '"/>'; if (first || last || q.mark) lab.push({ x: X(q.x), y: Y(q.y) - 10, t: q.t + (last && p.series.length > 1 ? ' · ' + se.name : '') }); rows.push([strip_g4(se.name), q.t, fx(q.x), fy(q.y)]); });
          lab.forEach(function (lb) { s += halo(lb.x + 8, lb.y, esc(lb.t), 'font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)'); });
        });
        var r0 = mount(t, '<div class="vac-chart">' + head_g4(p) + I.svg(W, H, s, p.label || ('Connected scatter: ' + p.series.map(function (se) { var a = se.points[0], z = se.points[se.points.length - 1]; return strip_g4(se.name) + ' from ' + a.t + ' (' + fx(a.x) + ', ' + fy(a.y) + ') to ' + z.t + ' (' + fx(z.x) + ', ' + fy(z.y) + ')'; }).join('; '))) + I.legend((p.series.length > 1 ? p.series.map(function (se, si) { return { text: se.name, color: se.color || cols[si % 4], shape: 'line' }; }) : []).concat([{ text: 'Start (hollow); arrows show the order in time', color: p.series[0].color || 'accent', shape: 'hollow' }])) + foot_g4(p) + viewData(['Series', 'Period', p.x.name || 'x', p.y.name || 'y'], rows) + '</div>');
        I.wireTips(r0); return r0;
      } }
  ]);

  /* ---------------------------------------------------------------------
     PR-07 DotGrid · v1 · Charts · position & relationship
     First logged from Job Lead Tracker.
     --------------------------------------------------------------------- */
  /* ---------- PR-07 DotGrid ----------
     props: {rows:[label] (top→bottom), cols:[label], points:[{row, col, group, label, tip?}], groups:[{id, name, color}],
             xLabel?, filter?:true, summary?(pts, colIndex) → {value, label}} */
  V.DotGrid = function (t, p) {
    var G = {}; p.groups.forEach(function (g) { G[g.id] = g; });
    var root = I.el(t), sel = 'all';
    function draw() {
      var pts = p.points.filter(function (d) { return sel === 'all' || d.group === sel; });
      var h = (p.filter !== false ? chipRow([{ id: 'all', text: 'All' }].concat(p.groups.map(function (g) { return { id: g.id, text: g.name, color: g.color, count: p.points.filter(function (d) { return d.group === g.id; }).length }; })), sel, 'Filter dots') : '');
      h += '<div class="vac-dg" style="grid-template-columns:' + (p.rowW || 110) + 'px repeat(' + p.cols.length + ',minmax(0,1fr))" role="table" aria-label="' + esc(p.label || 'Dot grid') + '">';
      p.rows.forEach(function (r, ri) {
        h += '<div class="rl" role="rowheader">' + r + '</div>';
        p.cols.forEach(function (k, ci) {
          var here = p.points.filter(function (d) { return d.row === ri && d.col === ci; });
          h += '<div class="cell' + (ri % 2 ? '' : ' alt') + '" role="cell" aria-label="' + esc(r + ', ' + k + ': ' + here.filter(function (d) { return sel === 'all' || d.group === sel; }).length) + '">' + here.map(function (d) { var g = G[d.group] || {}, on = sel === 'all' || d.group === sel; return '<i class="dot' + (on ? '' : ' off') + '" tabindex="' + (on ? 0 : -1) + '" style="background:' + c(g.color || 'accent') + '" data-tip="' + esc('<b>' + d.label + '</b>' + (g.name || '') + (d.tip ? ' · ' + d.tip : '')) + '" aria-label="' + esc(d.label + ', ' + (g.name || '')) + '"></i>'; }).join('') + '</div>';
        });
      });
      h += '<div></div>' + p.cols.map(function (k) { return '<div class="cl">' + k + '</div>'; }).join('') + '</div>';
      if (p.xLabel) h += '<p class="vac-dg-x">' + p.xLabel + ' →</p>';
      if (p.summary) h += '<div class="vac-dg-sum" style="grid-template-columns:' + (p.rowW || 110) + 'px repeat(' + p.cols.length + ',minmax(0,1fr))"><div></div>' + p.cols.map(function (k, ci) { var s = p.summary(pts.filter(function (d) { return d.col === ci; }), ci); return '<div><b>' + s.value + '</b><small>' + s.label + '</small></div>'; }).join('') + '</div>';
      mount(root, h + (p.filter !== false ? '' : I.legend(p.groups.map(function (g) { return { text: g.name, color: g.color }; }))));
      I.wireTips(root);
    }
    wireChips(root, function (f) { sel = f; draw(); var b = root.querySelector('[data-f="' + f + '"]'); if (b) b.focus(); });
    draw(); return root;
  };

  /* ---------------------------------------------------------------------
     PR-08 TileMap · v1 · Charts · position & relationship
     First logged from gap fills, round 1.
     --------------------------------------------------------------------- */
  (function () {
    var US = 'AK,0,0|ME,0,11|VT,1,10|NH,1,11|WA,2,1|ID,2,2|MT,2,3|ND,2,4|MN,2,5|IL,2,6|WI,2,7|MI,2,8|NY,2,9|RI,2,10|MA,2,11|OR,3,1|NV,3,2|WY,3,3|SD,3,4|IA,3,5|IN,3,6|OH,3,7|PA,3,8|NJ,3,9|CT,3,10|CA,4,1|UT,4,2|CO,4,3|NE,4,4|MO,4,5|KY,4,6|WV,4,7|VA,4,8|MD,4,9|DE,4,10|AZ,5,2|NM,5,3|KS,5,4|AR,5,5|TN,5,6|NC,5,7|SC,5,8|DC,5,9|OK,6,4|LA,6,5|MS,6,6|AL,6,7|GA,6,8|HI,7,0|TX,7,4|FL,7,9'.split('|').map(function (s) { var a = s.split(','); return { k: a[0], r: +a[1], c: +a[2] }; });
    /* ---------- PR-08 TileMap ----------
       props: {data:{XX: number|null}, bands:[{max, label, color}], format?, title?, label?, onSelect?(code)} — US states as equal tiles (no projection) */
    V.TileMap = function (t, p) {
      var F = function (v) { return fmt(v, p.format || {}); }, S = 52, G = 4;
      function band(v) { if (v == null) return null; for (var i = 0; i < p.bands.length; i++) if (v <= p.bands[i].max) return p.bands[i]; return p.bands[p.bands.length - 1]; }
      var s = '', rows = [];
      US.forEach(function (st) { var v = p.data[st.k], b = band(v), x = st.c * (S + G), y = st.r * (S + G), col = b ? b.color : 'panel';
        s += '<g class="tl" tabindex="0" role="button" aria-pressed="false" data-k="' + st.k + '" aria-label="' + esc(st.k + ': ' + (v == null ? 'no data' : F(v) + ', ' + b.label)) + '" data-tip="' + esc('<b>' + st.k + '</b>' + (v == null ? 'No data' : F(v) + ' · ' + b.label)) + '"><rect x="' + x + '" y="' + y + '" width="' + S + '" height="' + S + '" rx="6" style="fill:' + c(col) + (v == null ? ';stroke:var(--line);stroke-dasharray:3 3' : '') + '"/><text x="' + (x + S / 2) + '" y="' + (y + 22) + '" text-anchor="middle" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:' + (v == null ? 'var(--muted)' : I.onFill(col)) + '">' + st.k + '</text>' + (v != null ? '<text x="' + (x + S / 2) + '" y="' + (y + 39) + '" text-anchor="middle" style="font-size:var(--fs-2xs, 10.5px);fill:' + I.onFill(col) + '">' + F(v) + '</text>' : '') + '</g>';
        rows.push([st.k, v == null ? '—' : F(v), b ? b.label : 'No data']); });
      var W = 12 * (S + G), H = 8 * (S + G);
      var leg = I.legend(p.bands.map(function (b) { return { text: b.label, color: b.color, shape: 'sq' }; }).concat(US.some(function (st) { return p.data[st.k] == null; }) ? [{ text: 'No data', color: 'panel', shape: 'sq' }] : []));
      var r = mount(t, '<div class="vac-chart vac-tmap2">' + (p.title ? '<h3 class="vac-h3">' + p.title + '</h3>' : '') + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Map of US states') + '">' + s + '</svg>' + leg + (I.viewData ? I.viewData(['State', 'Value', 'Band'], rows.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; })) : '') + '</div>');
      function pick(g) { var on = g.getAttribute('aria-pressed') !== 'true'; r.querySelectorAll('.tl').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); g.setAttribute('aria-pressed', on); p.onSelect && p.onSelect(on ? g.dataset.k : null); }
      r.addEventListener('click', function (e) { var g = e.target.closest('.tl'); if (g) pick(g); });
      r.addEventListener('keydown', function (e) { var g = e.target.closest('.tl'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(g); } });
      I.wireTips(r); return r;
    };
  })();

  /* ---------------------------------------------------------------------
     PR-09 TierList · v1 · Charts · position & relationship
     First logged from gap fills, round 6.
     --------------------------------------------------------------------- */
  /* ---------- PR-09 TierList ----------
     {title, caption?, tiers:[{label:'S', name?, items:[{label, sub?, icon?, img?, color?, note?}]}], color?, source?, note?}
     Rows from best to worst; the tier letter sits on a single-hue ramp, strongest at the top. Order inside a row is left to right by rank. */
  V.TierList = function (t, p) {
    var n = p.tiers.length, col = p.color || 'accent';
    var rows = p.tiers.map(function (tr, i) {
      var f = fill_g4(col, Math.round(100 - 78 * i / Math.max(1, n - 1)));
      return '<div class="vac-tl-r"><div class="vac-tl-h" style="background:' + f.fill + ';color:' + f.text + '"><b>' + esc(tr.label) + '</b>' + (tr.name ? '<small>' + esc(tr.name) + '</small>' : '') + '</div><ul aria-label="' + esc('Tier ' + tr.label + (tr.name ? ', ' + tr.name : '')) + '">' + (tr.items.length ? tr.items.map(function (it) {
        return '<li tabindex="0" data-tip="' + esc('<b>' + strip_g4(it.label) + '</b>Tier ' + tr.label + (tr.name ? ' · ' + tr.name : '') + (it.note ? '<br>' + it.note : '')) + '">' + mono_g6(it, 34) + '<span><b>' + it.label + '</b>' + (it.sub ? '<small>' + it.sub + '</small>' : '') + '</span></li>';
      }).join('') : '<li class="none">None yet</li>') + '</ul></div>';
    }).join('');
    var r0 = mount(t, '<div class="vac-chart">' + head_g4(p) + '<div class="vac-tl">' + rows + '</div>' + foot_g4(p, 'Rows run from best to worst; inside a row, left to right by rank.') + viewData(['Tier', 'Item', 'Detail'], [].concat.apply([], p.tiers.map(function (tr) { return tr.items.map(function (it) { return [esc(tr.label) + (tr.name ? ' · ' + esc(tr.name) : ''), cell_g5(it.label), cell_g5(it.sub || '')]; }); }))) + '</div>');
    I.wireTips(r0); return r0;
  };

  /* ---------------------------------------------------------------------
     MX-01 HeatMatrix · v6 · Matrices
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: mode 'sens' (two-input sensitivity table, diverging around a threshold, base case outlined) and mode 'risk' (likelihood × impact matrix with a ranked list)
           when p.mode === 'sens' || p.mode === 'risk'
       · build 9, gap fills, round 2: mode 'calendar' and mode 'cohort'
           when p.mode === 'calendar' || p.mode === 'cohort'
       · build 5, Job Lead Tracker: mode 'columns' — mixed measures, each column shaded on its own low→high scale
           when p.mode === 'columns'
       · build 4, Utilization Intelligence prototype: mode 'bands' (named threshold bands, n/a cells, clickable rows) and mode 'corr' (−1…+1 correlation)
           when p.mode === 'bands' || p.mode === 'corr'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  (function () {
    function lvl(v, max, n) { if (v == null) return -1; if (v <= 0) return 0; return Math.min(n - 1, 1 + Math.floor((n - 1) * v / (max + 1e-9) * 0.9999)); }
    var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    V.HeatMatrix = layers([
      /* ---------- HeatMatrix (v2) ----------
         props: {cols:[{name, color}], rows:[{name, sub, color, meta}], cells:[[...]], mode:'count'|'rating'|'diverging', scale, rowW, colW, color, metaLabel, totals, totalsLabel}
         diverging: cells are −2…+2 (or {v, tip}); + glyphs on ok, − glyphs on warn; totals:true adds a net-effect row */
      function (t, p) {
        var rw = p.rowW || 180, cw = p.colW || 80, mode = p.mode || 'count', mx = 0, meta = p.rows.some(function (r) { return r.meta != null; });
        if (mode === 'count') p.cells.forEach(function (r) { r.forEach(function (v) { mx = Math.max(mx, v || 0); }); });
        var sc = p.scale || { Strong: 3, Partial: 2, Gap: 1 }, top = Math.max.apply(null, Object.keys(sc).map(function (k) { return sc[k]; }));
        var words = { '2': 'lifts strongly', '1': 'lifts', '0': 'no effect', '-1': 'adds risk', '-2': 'conflicts' };
        var h = '<div class="vac-mx" role="table" style="grid-template-columns:minmax(' + rw + 'px,1.6fr)' + (meta ? ' 80px' : '') + ' repeat(' + p.cols.length + ',minmax(' + cw + 'px,1fr))"><div class="h"></div>' + (meta ? '<div class="h" role="columnheader" style="color:var(--muted)">' + (p.metaLabel || '') + '</div>' : '') + p.cols.map(function (k) { return '<div class="h' + (k.color ? ' c' : '') + '" role="columnheader"' + (k.color ? ' style="--hc:' + c(k.color) + '"' : '') + '>' + k.name + '</div>'; }).join('');
        var sums = p.cols.map(function () { return 0; });
        p.rows.forEach(function (r, i) {
          h += '<div class="r" role="rowheader">' + (r.color ? '<i style="--sw:' + c(r.color) + '"></i>' : '') + '<span>' + r.name + (r.sub ? '<small>' + r.sub + '</small>' : '') + '</span></div>' + (meta ? '<div class="c" role="cell" style="background:none;color:var(--muted);font-size:var(--fs-sm, 12px)">' + (r.meta || '') + '</div>' : '');
          p.cells[i].forEach(function (v, j) {
            var col = c(p.cols[j].color || p.color || 'ok');
            if (mode === 'diverging') { var o = typeof v === 'object' && v ? v : { v: v }, n = o.v || 0; sums[j] += n; var bg = n >= 2 ? 'var(--ok)' : n === 1 ? 'var(--ok-soft)' : n === -1 ? 'var(--warn-soft)' : n <= -2 ? 'var(--warn)' : 'var(--panel)', fg = n >= 2 ? I.onFill('ok') : n <= -2 ? I.onFill('warn') : n > 0 ? 'var(--ok)' : 'var(--warn)', g = n > 0 ? Array(n + 1).join('+') : n < 0 ? Array(-n + 1).join('−') : ''; h += '<div class="c dv" role="cell" style="background:' + bg + ';color:' + fg + '" aria-label="' + esc(words[String(n)] || '') + '"' + (o.tip ? ' data-tip="' + esc(o.tip) + '"' : '') + '>' + g + '</div>'; }
            else if (mode === 'count') { var al = v ? Math.round(25 + 65 * v / mx) : 0; h += '<div class="c" role="cell" style="' + (v ? 'background:color-mix(in srgb,' + col + ' ' + tint(col, al)[0] + '%,var(--panel));color:' + tint(col, al)[1] : '') + '">' + (v || '') + '</div>'; }
            else { var lv = sc[v] || 0, al2 = lv <= 1 ? 0 : Math.round(12 + 30 * (lv - 1) / (top - 1)); h += '<div class="c" role="cell" style="font-weight:' + (lv === top ? 800 : 600) + ';' + (al2 ? 'background:color-mix(in srgb,' + col + ' ' + al2 + '%,var(--panel));' : 'color:var(--muted);') + '">' + v + '</div>'; }
          });
        });
        if (mode === 'diverging' && p.totals) { var am = Math.max.apply(null, sums.map(Math.abs)) || 1; h += '<div class="r tot" role="rowheader"><span>' + (p.totalsLabel || 'Net effect') + '</span></div>' + (meta ? '<div class="tot"></div>' : '') + sums.map(function (sm) { return '<div class="c tot" role="cell"><i style="width:' + Math.max(6, 64 * Math.abs(sm) / am) + '%;background:' + (sm >= 0 ? 'var(--ok)' : 'var(--warn)') + '"></i><b>' + (sm > 0 ? '+' : sm < 0 ? '−' : '') + Math.abs(sm) + '</b></div>'; }).join(''); }
        var rr = mount(t, h + '</div>' + (mode === 'diverging' ? I.legend([{ text: '++ lifts strongly', color: 'ok', shape: 'sq' }, { text: '+ lifts', color: 'ok-soft', shape: 'sq' }, { text: '− adds risk', color: 'warn-soft', shape: 'sq' }, { text: '−− conflicts', color: 'warn', shape: 'sq' }]) : ''));
        I.wireTips(rr); return rr;
      },
      /* MX-01 HeatMatrix v3: mode 'bands' (named threshold bands, n/a cells, clickable rows) and mode 'corr' (−1…+1 correlation) */
      { when: function (p) { return p.mode === 'bands' || p.mode === 'corr'; },
        render: function (t, p) {
          var rw = p.rowW || 180, cw = p.colW || 84, F = function (v) { return fmt(v, p.format || {}); };
          var h = '<div class="vac-mx' + (p.mode === 'corr' ? ' corr' : ' bands') + '" role="table" style="grid-template-columns:minmax(' + rw + 'px,1.6fr) repeat(' + p.cols.length + ',minmax(' + cw + 'px,1fr))"><div class="h"></div>' + p.cols.map(function (k) { return '<div class="h" role="columnheader">' + (k.name || k) + '</div>'; }).join('');
          function band(v) { for (var i = 0; i < p.bands.length; i++) if (v <= p.bands[i].max) return p.bands[i]; return p.bands[p.bands.length - 1]; }
          var neg = c((p.colors || [])[0] || 'series-2'), pos = c((p.colors || [])[1] || 'series-1');
          p.rows.forEach(function (r, i) {
            var ro = typeof r === 'object' ? r : { name: r }, nm = ro.name;
            h += '<div class="r" role="rowheader">' + (p.onRow ? '<button type="button" class="rb" aria-pressed="false" data-row="' + esc(nm) + '">' + nm + '</button>' : '<span>' + nm + (ro.sub ? '<small>' + ro.sub + '</small>' : '') + '</span>') + '</div>';
            p.cells[i].forEach(function (v, j) {
              if (v == null) { h += '<div class="c na" role="cell" aria-label="' + esc(p.naLabel || 'Not applicable') + '">' + (p.naText || '—') + '</div>'; return; }
              if (p.mode === 'bands') { var b = band(v), col = b.color; h += '<div class="c" role="cell" style="background:' + c(col) + ';color:' + I.onFill(col) + '" aria-label="' + esc(F(v) + ', ' + b.label) + '" data-tip="' + esc(nm + ' · ' + (p.cols[j].name || p.cols[j]) + ': ' + F(v) + ' (' + b.label + ')') + '" tabindex="0">' + F(v) + '</div>'; return; }
              var diag = p.rows.length === p.cols.length && i === j, a = Math.abs(v), al = Math.round(10 + 80 * a), cc = v >= 0 ? pos : neg;
              var word = a >= 0.7 ? 'strong' : a >= 0.4 ? 'moderate' : a >= 0.2 ? 'weak' : 'negligible';
              h += '<div class="c' + (diag ? ' dg' : '') + '" role="cell" style="' + (diag ? '' : 'background:color-mix(in srgb,' + cc + ' ' + tint(cc, al)[0] + '%,var(--paper));color:' + tint(cc, al)[1]) + '" aria-label="' + esc((v < 0 ? '−' : '') + a.toFixed(2) + (diag ? '' : ', ' + word + (v < 0 ? ' negative' : ' positive'))) + '">' + (v < 0 ? '−' : '') + a.toFixed(2) + '</div>';
            });
          });
          var leg = p.mode === 'bands' ? I.legend(p.bands.map(function (b) { return { text: b.label, color: b.color, shape: 'sq' }; }).concat(p.cells.some(function (r) { return r.some(function (v) { return v == null; }); }) ? [{ text: p.naLabel || 'Not applicable', color: 'panel', shape: 'sq' }] : []))
            : '<div class="vac-grad" aria-hidden="true"><span>−1.0 ' + (p.negLabel || 'strong negative') + '</span><i style="background:linear-gradient(90deg,' + neg + ',var(--paper),' + pos + ')"></i><span>+1.0 ' + (p.posLabel || 'strong positive') + '</span></div>';
          var root = mount(t, h + '</div>' + leg);
          if (p.onRow) root.addEventListener('click', function (e) { var b = e.target.closest('.rb'); if (!b) return; var on = b.getAttribute('aria-pressed') !== 'true'; root.querySelectorAll('.rb').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', on); p.onRow(on ? b.dataset.row : null); });
          I.wireTips(root); return root;
        } },
      /* MX-01 HeatMatrix v4: mode 'columns' — mixed measures, each column shaded on its own low→high scale */
      { when: function (p) { return p.mode === 'columns'; },
        render: function (t, p) {
          var rw = p.rowW || 200, cw = p.colW || 84, col = c(p.color || 'accent');
          var rng = p.cols.map(function (k, j) { var vs = p.cells.map(function (r) { return r[j]; }).filter(function (v) { return v != null; }); return [Math.min.apply(null, vs), Math.max.apply(null, vs)]; });
          var h = '<div class="vac-mx cols" role="table" style="grid-template-columns:minmax(' + rw + 'px,1.6fr) repeat(' + p.cols.length + ',minmax(' + cw + 'px,1fr))"><div class="h"></div>' + p.cols.map(function (k) { return '<div class="h" role="columnheader">' + k.name + '</div>'; }).join('');
          p.rows.forEach(function (r, i) {
            h += '<div class="r" role="rowheader"><span>' + (r.name || r) + '</span></div>';
            p.cells[i].forEach(function (v, j) {
              var k = p.cols[j]; if (v == null) { h += '<div class="c na" role="cell">—</div>'; return; }
              var f = rng[j][1] > rng[j][0] ? (v - rng[j][0]) / (rng[j][1] - rng[j][0]) : 0.5; if (k.invert) f = 1 - f;
              var al = Math.round(8 + 82 * f);
              h += '<div class="c" role="cell" style="background:color-mix(in srgb,' + col + ' ' + tint(col, al)[0] + '%,var(--paper));color:' + tint(col, al)[1] + '">' + fmt(v, k.format || {}) + '</div>';
            });
          });
          var root = mount(t, h + '</div><div class="vac-grad" aria-hidden="true"><span>Lower</span><i style="background:linear-gradient(90deg,color-mix(in srgb,' + col + ' 8%,var(--paper)),' + col + ')"></i><span>Higher, within each column</span></div>');
          return root;
        } },
      /* ---------- MX-01 HeatMatrix v5: mode 'calendar' and mode 'cohort' ---------- */
      { when: function (p) { return p.mode === 'calendar' || p.mode === 'cohort'; },
        render: function (t, p, older) {
          if (p.mode === 'calendar') {
            /* {mode:'calendar', start:'YYYY-MM-DD', values:[n per day], max?, format?, unit?, title?, label?} */
            var d0 = new Date(p.start + 'T00:00:00'), n = p.values.length, max = p.max || Math.max.apply(null, p.values), F = function (v) { return fmt(v, p.format || {}); }, S = 15, G = 3, L = 34, T = 22;
            var off = (d0.getDay() + 6) % 7, weeks = Math.ceil((n + off) / 7), s = '', lastM = -1, total = 0, active = 0;
            ['Mon', '', 'Wed', '', 'Fri', '', ''].forEach(function (d, i) { if (d) s += '<text x="' + (L - 6) + '" y="' + (T + i * (S + G) + 11) + '" text-anchor="end" class="ax" style="font-size:var(--fs-2xs, 10.5px)">' + d + '</text>'; });
            p.values.forEach(function (v, i) {
              var dt = new Date(d0); dt.setDate(d0.getDate() + i);
              var k = i + off, wk = Math.floor(k / 7), dy = k % 7, x = L + wk * (S + G), y = T + dy * (S + G), lv = lvl(v, max, 5);
              if (dt.getMonth() !== lastM && dy <= 3) { lastM = dt.getMonth(); s += '<text x="' + x + '" y="' + (T - 8) + '" class="ax" style="font-size:var(--fs-xs, 11px)">' + MON[lastM] + '</text>'; }
              total += v || 0; if (v > 0) active++;
              var ds = MON[dt.getMonth()] + ' ' + dt.getDate() + ', ' + dt.getFullYear();
              s += '<rect class="hm-c t' + Math.max(0, lv) + (v == null ? ' nd' : '') + '" x="' + x + '" y="' + y + '" width="' + S + '" height="' + S + '" rx="3" tabindex="0" data-tip="' + esc('<b>' + ds + '</b>' + (v == null ? 'No data' : F(v) + ' ' + (p.unit || ''))) + '" aria-label="' + esc(ds + ': ' + (v == null ? 'no data' : F(v) + ' ' + (p.unit || ''))) + '"/>';
            });
            var Wd = L + weeks * (S + G) + 10, Hd = T + 7 * (S + G) + 6;
            var key = '<div class="vac-hmkey"><span>Less</span>' + [0, 1, 2, 3, 4].map(function (i) { return '<i class="t' + i + '"></i>'; }).join('') + '<span>More</span><span class="sum">' + F(total) + ' ' + (p.unit || '') + ' over ' + n + ' days · ' + active + ' active days</span></div>';
            var r = mount(t, '<div class="vac-chart vac-cal">' + head_b11(p) + '<svg class="vac-svg" viewBox="0 0 ' + Wd + ' ' + Hd + '" style="max-width:' + Wd + 'px" role="group" aria-label="' + esc(p.label || 'Calendar heat map') + '">' + s + '</svg>' + key + '</div>');
            I.wireTips(r); return r;
          }
          if (p.mode === 'cohort') {
            /* {mode:'cohort', periods:[label], cohorts:[{label, size?, values:[pct 0-100 | null]}], format?, title?, label?, sizeLabel?} */
            var F2 = function (v) { return fmt(v, p.format || { suffix: '%' }); }, rows = [];
            var h = '<div class="vac-chart vac-coh">' + head_b11(p) + '<div class="vac-cohort-wrap"><table class="vac-cohort"><caption class="vac-sr">' + esc(p.label || 'Cohort table') + '</caption><thead><tr><th scope="col">Cohort</th>' + (p.cohorts[0].size != null ? '<th scope="col" class="n">' + (p.sizeLabel || 'Size') + '</th>' : '') + p.periods.map(function (x) { return '<th scope="col">' + x + '</th>'; }).join('') + '</tr></thead><tbody>' +
              p.cohorts.map(function (co) {
                rows.push([co.label].concat(co.values.map(function (v) { return v == null ? '—' : F2(v); })));
                return '<tr><th scope="row">' + co.label + '</th>' + (co.size != null ? '<td class="n">' + fmt(co.size, { compact: co.size >= 10000 }) + '</td>' : '') + p.periods.map(function (x, i) { var v = co.values[i]; if (v == null) return '<td class="na" aria-label="Not yet reached"></td>'; return '<td class="t' + lvl(v, 100, 6) + '" tabindex="0" data-tip="' + esc('<b>' + co.label + ' · ' + x + '</b>' + F2(v) + ' still active') + '">' + F2(v) + '</td>'; }).join('') + '</tr>';
              }).join('') + '</tbody></table></div><div class="vac-hmkey"><span>0%</span>' + [1, 2, 3, 4, 5].map(function (i) { return '<i class="t' + i + '"></i>'; }).join('') + '<span>100%</span><span class="sum">Blank cells: the cohort has not reached that period yet.</span></div></div>';
            var r2 = mount(t, h); I.wireTips(r2); return r2;
          }
        } },
      /* ---------- MX-01 HeatMatrix v6: mode 'sens' (two-input sensitivity table) ----------
         {mode:'sens', title, caption?, rowName, colName, rows:[labels], cols:[labels], cells:[[n]], base:[rowIndex, colIndex], threshold?:{value, label}, goodIs?:'higher'|'lower', format?, source?}
         Diverging around the threshold (break-even, target): two hues and a grey middle, darker the further a cell sits from it. The base case is outlined. */
      { when: function (p) { return p.mode === 'sens'; },
        render: function (t, p) {
          var F = function (v) { return fmt(v, p.format || {}); }, thr = p.threshold ? p.threshold.value : 0, hi = p.goodIs !== 'lower', mx = 0;
          p.cells.forEach(function (r) { r.forEach(function (v) { mx = Math.max(mx, Math.abs(v - thr)); }); });
          var band = function (v) { var d = (v - thr) / (mx || 1), a = Math.abs(d); return a < 0.06 ? 0 : (d > 0 ? 1 : -1) * (a < 0.35 ? 1 : a < 0.7 ? 2 : 3); };
          var shade = function (b) { if (!b) return fill_g4('series-7', 22); var col = (b > 0) === hi ? 'series-1' : 'series-2', k = Math.abs(b); return fill_g4(col, k === 3 ? 100 : k === 2 ? 55 : 25); };
          var nc = p.cols.length, h = '<div class="vac-sens" role="table" aria-label="' + esc(p.label || ((p.title ? strip_g4(p.title) + '. ' : '') + p.rowName + ' by ' + p.colName)) + '" style="grid-template-columns:150px repeat(' + nc + ',minmax(72px,1fr))">';
          h += '<div class="cn" role="presentation"></div><div class="ch" style="grid-column:span ' + nc + '">' + esc(p.colName) + ' →</div>';
          h += '<div class="rn" role="columnheader">' + esc(p.rowName) + ' ↓</div>' + p.cols.map(function (cl) { return '<div class="h" role="columnheader">' + cl + '</div>'; }).join('');
          p.rows.forEach(function (rl, i) {
            h += '<div class="r" role="rowheader">' + rl + '</div>';
            p.cells[i].forEach(function (v, j) { var b = band(v), f = shade(b), isB = p.base && p.base[0] === i && p.base[1] === j, word = b === 0 ? 'about ' + (p.threshold ? p.threshold.label || 'the threshold' : 'zero') : ((b > 0) === hi ? 'better' : 'worse');
              h += '<div class="c' + (isB ? ' base' : '') + '" role="cell" style="background:' + f.fill + ';color:' + f.text + '" data-tip="' + esc('<b>' + strip_g4(p.rowName) + ' ' + strip_g4(rl) + ' · ' + strip_g4(p.colName) + ' ' + strip_g4(p.cols[j]) + '</b>' + F(v) + (isB ? ' (base case)' : '')) + '" aria-label="' + esc(strip_g4(rl) + ', ' + strip_g4(p.cols[j]) + ': ' + F(v) + ', ' + word + (isB ? ', base case' : '')) + '">' + F(v) + (isB ? '<small>Base</small>' : '') + '</div>'; });
          });
          h += '</div>';
          var leg = I.legend([{ text: 'Worse than ' + (p.threshold ? esc(p.threshold.label || F(thr)) : 'zero') + ' (darker = further)', color: shade(hi ? -3 : 3).fill, shape: 'sq' }, { text: 'Near ' + (p.threshold ? esc(p.threshold.label || F(thr)) : 'zero'), color: shade(0).fill, shape: 'sq' }, { text: 'Better', color: shade(hi ? 3 : -3).fill, shape: 'sq' }, { text: 'Base case (outlined)', color: 'ink', shape: 'hollow' }]);
          var r0 = mount(t, '<div class="vac-chart">' + head_g4(p) + h + leg + foot_g4(p, 'Each cell is the result with both inputs set as labelled; everything else stays at base.') + '</div>');
          I.wireTips(r0); return r0;
        } },
      /* ---------- MX-01 HeatMatrix v6: mode 'risk' (likelihood × impact risk matrix) ----------
         {mode:'risk', title, caption?, likelihood:[5 labels, low→high], impact:[5 labels, low→high], risks:[{id, name, l:1–5, i:1–5, owner?, was?:{l, i}, note?}], source?}
         Zones by score (likelihood × impact): low ≤4, medium 5–9, high 10–16, critical 20–25, named in words. Risks sit in their cells as numbered chips and are listed by score beside the grid. */
      { when: function (p) { return p.mode === 'risk'; },
        render: function (t, p) {
          var L = p.likelihood, M = p.impact, zone = function (sc) { return sc >= 20 ? ['Critical', fill_g4('warn', 100)] : sc >= 10 ? ['High', fill_g4('warn', 38)] : sc >= 5 ? ['Medium', fill_g4('series-4', 28)] : ['Low', { fill: 'var(--panel)', text: 'var(--muted)' }]; };
          var cell = {}; p.risks.forEach(function (rk) { var k = rk.l + '-' + rk.i; (cell[k] = cell[k] || []).push(rk); });
          var g = '<div class="vac-risk" role="table" aria-label="' + esc(p.label || 'Risk matrix, likelihood by impact') + '"><div class="ax-y" aria-hidden="true">Likelihood →</div><div class="gr">';
          for (var l = 5; l >= 1; l--) { g += '<div class="yl" role="rowheader">' + L[l - 1] + '</div>'; for (var i = 1; i <= 5; i++) { var z = zone(l * i), rs = cell[l + '-' + i] || []; g += '<div class="c" role="cell" style="background:' + z[1].fill + ';color:' + z[1].text + '" aria-label="' + esc(L[l - 1] + ' and ' + M[i - 1] + ': ' + z[0] + (rs.length ? '; ' + rs.map(function (r) { return r.id + ' ' + strip_g4(r.name); }).join(', ') : '')) + '">' + rs.map(function (r) { return '<b class="chip" tabindex="0" data-tip="' + esc('<b>' + r.id + ' · ' + strip_g4(r.name) + '</b>' + L[r.l - 1] + ' × ' + M[r.i - 1] + ' = ' + (r.l * r.i) + ' (' + zone(r.l * r.i)[0] + ')' + (r.owner ? '<br>Owner: ' + r.owner : '') + (r.note ? '<br>' + r.note : '')) + '">' + r.id + '</b>'; }).join('') + '</div>'; } }
          g += '<div></div>' + M.map(function (m) { return '<div class="xl" role="columnheader">' + m + '</div>'; }).join('') + '</div><div class="ax-x" aria-hidden="true">Impact →</div></div>';
          var list = p.risks.slice().sort(function (a, b) { return b.l * b.i - a.l * a.i; }).map(function (r) { var sc = r.l * r.i, z = zone(sc), was = r.was ? r.was.l * r.was.i : null; return '<li><b class="chip">' + r.id + '</b><div><p class="nm">' + r.name + '</p><p class="mt"><span class="zn" style="background:' + z[1].fill + ';color:' + z[1].text + '">' + z[0] + ' ' + sc + '</span>' + L[r.l - 1] + ' × ' + M[r.i - 1] + (was != null && was !== sc ? ' · ' + (sc > was ? '▲ up' : '▼ down') + ' from ' + was : '') + (r.owner ? ' · ' + r.owner : '') + '</p></div></li>'; }).join('');
          var r0 = mount(t, '<div class="vac-chart">' + head_g4(p) + '<div class="vac-riskw">' + g + '<ol class="vac-risk-l">' + list + '</ol></div>' + I.legend([['Low', 1], ['Medium', 6], ['High', 12], ['Critical', 25]].map(function (z) { return { text: z[0] + (z[0] === 'Low' ? ' (score 1–4)' : z[0] === 'Medium' ? ' (5–9)' : z[0] === 'High' ? ' (10–16)' : ' (20–25)'), color: zone(z[1])[1].fill, shape: 'sq' }; })) + foot_g4(p, 'Score = likelihood × impact, each rated 1 to 5.') + viewData(['Risk', 'Likelihood', 'Impact', 'Score', 'Zone', 'Owner'], p.risks.map(function (r) { return [r.id + ' ' + strip_g4(r.name), L[r.l - 1], M[r.i - 1], String(r.l * r.i), zone(r.l * r.i)[0], strip_g4(r.owner || '')]; })) + '</div>');
          I.wireTips(r0); return r0;
        } }
  ]);
  })();

  /* ---------------------------------------------------------------------
     MX-02 DotMatrix · v4 · Matrices
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 11, ST Product Marketing Hub: variant 'coverage' (who offers what) {variant:'coverage', cols:[{name}|string], rows:[{name, sub?, us?:true, color?,…
           when p.variant === 'coverage'
       · build 9, gap fills, round 2: variant 'raci' {variant:'raci', roles:[name], tasks:[{label, sub?, cells:['R'|'A'|'C'|'I'|'A/R'|'']}], check?:true}
           when p.variant === 'raci'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  (function () {
    var RACI = { R: 'Responsible', A: 'Accountable', C: 'Consulted', I: 'Informed' };
    V.DotMatrix = layers([
      /* ---------- DotMatrix (v2) ----------
         props: {cols:[...], rows:[{name, sub, color}], cells:[[0|1|2|3|'h'|'p']] (0 empty, 1 ring, 2 filled, 3 lead, h half, p planned), rowW, colW, legend}
         v2 layout:'links' {rows:[{name, sub, color}], cols:[{name, sub}|string], cells:[[0|1|2]] (1 helpful = dashed, 2 core = thick), width, height, legend} — click or Enter on a row isolates its links */
      function (t, p) {
        if (p.layout === 'links') {
          var W = p.width || 1100, nr = p.rows.length, nc = p.cols.length, H = p.height || Math.max(nr * 70, nc * 52) + 20, bw = 240, rx = W - 380, s = '';
          var ry = function (i) { return 10 + (H - 20) * (i + 0.5) / nr; }, cy = function (j) { return 10 + (H - 20) * (j + 0.5) / nc; };
          p.rows.forEach(function (r, i) { p.cells[i].forEach(function (v, j) { if (!v) return; var col = c(r.color || 'accent'); s += '<path class="lk" data-r="' + i + '" d="M' + bw + ' ' + ry(i) + ' C' + (bw + 200) + ' ' + ry(i) + ' ' + (rx - 200) + ' ' + cy(j) + ' ' + rx + ' ' + cy(j) + '" fill="none" stroke-width="' + (v >= 2 ? 4 : 1.5) + '"' + (v >= 2 ? '' : ' stroke-dasharray="4 4"') + ' style="stroke:' + col + ';opacity:' + (v >= 2 ? .8 : .5) + '"/>'; }); });
          p.rows.forEach(function (r, i) { var core = p.cells[i].filter(function (v) { return v >= 2; }).length, col = c(r.color || 'accent'); s += '<g class="vac-lrow" role="button" tabindex="0" aria-pressed="false" data-r="' + i + '"><rect x="0" y="' + (ry(i) - 24) + '" width="' + bw + '" height="48" rx="8" stroke-width="2" style="fill:var(--paper);stroke:' + col + '"/><circle cx="18" cy="' + (ry(i) - 4) + '" r="6" style="fill:' + col + '"/><text x="32" y="' + (ry(i)) + '" style="font-size:var(--fs-md-plus, 13.5px);font-weight:800;fill:var(--ink)">' + r.name + '</text><text x="32" y="' + (ry(i) + 15) + '" style="font-size:var(--fs-xs-plus, 11.5px);fill:var(--muted)">' + (r.sub || core + ' core need' + (core === 1 ? '' : 's')) + '</text></g>'; });
          p.cols.forEach(function (k, j) { var nm = typeof k === 'string' ? k : k.name, sb = typeof k === 'string' ? '' : (k.sub || ''), core = p.cells.filter(function (row) { return row[j] >= 2; }).length; s += '<rect x="' + rx + '" y="' + (cy(j) - 20) + '" width="380" height="40" rx="6" style="fill:var(--panel)"/><rect x="' + rx + '" y="' + (cy(j) - 20) + '" width="5" height="40" rx="2" style="fill:var(--accent)"/><text x="' + (rx + 16) + '" y="' + (cy(j) - 3) + '" style="font-size:var(--fs-md-plus, 13.5px);font-weight:800;fill:var(--ink)">' + nm + '</text><text x="' + (rx + 16) + '" y="' + (cy(j) + 12) + '" style="font-size:var(--fs-xs-plus, 11.5px);fill:var(--muted)">' + sb + '</text><text x="' + (W - 10) + '" y="' + (cy(j) + 4) + '" text-anchor="end" style="font-size:var(--fs-xs-plus, 11.5px);font-weight:800;fill:var(--accent)">' + core + ' core</text>'; });
          var rl = mount(t, '<div class="vac-chart">' + '<svg class="vac-svg" style="max-width:' + W + 'px" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="' + esc(p.label || 'Links between rows and columns') + '">' + s + '</svg></div>' + I.legend(p.legend || [{ text: 'Core need', color: 'accent', shape: 'line' }, { text: 'Helpful (dashed)', color: 'accent', shape: 'dash' }]) + '<p class="vac-note">Click a row to isolate its links; click it again to show all.</p>');
          var sel = null;
          function iso(i) { sel = sel === i ? null : i; rl.querySelectorAll('.lk').forEach(function (l) { l.classList.toggle('dim', sel != null && +l.dataset.r !== sel); }); rl.querySelectorAll('.vac-lrow').forEach(function (g) { g.setAttribute('aria-pressed', +g.dataset.r === sel); g.classList.toggle('dim', sel != null && +g.dataset.r !== sel); }); }
          rl.querySelectorAll('.vac-lrow').forEach(function (g) { g.addEventListener('click', function () { iso(+g.dataset.r); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); iso(+g.dataset.r); } }); });
          return rl;
        }
        var h = '<div class="vac-mx" role="table" style="grid-template-columns:minmax(' + (p.rowW || 160) + 'px,1.4fr) repeat(' + p.cols.length + ',minmax(' + (p.colW || 34) + 'px,1fr))"><div class="h"></div>' + p.cols.map(function (k) { return '<div class="h" role="columnheader" style="border-bottom-width:0;color:var(--muted)">' + k + '</div>'; }).join('');
        p.rows.forEach(function (r, i) {
          h += '<div class="r" role="rowheader">' + (r.color ? '<i style="--sw:' + c(r.color) + '"></i>' : '') + '<span>' + r.name + (r.sub ? '<small>' + r.sub + '</small>' : '') + '</span></div>';
          p.cells[i].forEach(function (v) { var st = r.color && (v === 'h' || v === 'p') ? ' style="--dc:' + c(r.color) + '"' : ''; h += '<div class="c dot" role="cell">' + (v === 1 ? '<b class="ring" aria-label="supporting"' + st + '></b>' : v === 2 ? '<b aria-label="primary"' + st + '></b>' : v === 3 ? '<b class="lg" aria-label="lead"' + st + '></b>' : v === 'h' ? '<b class="half" aria-label="partly"' + st + '></b>' : v === 'p' ? '<b class="plan" aria-label="planned"' + st + '></b>' : '') + '</div>'; });
        });
        return mount(t, h + '</div>' + (p.legend ? I.legend(p.legend) : ''));
      },
      /* ---------- MX-02 DotMatrix v3: variant 'raci' ----------
         {variant:'raci', roles:[name], tasks:[{label, sub?, cells:['R'|'A'|'C'|'I'|'A/R'|'']}], check?:true} */
      { when: function (p) { return p.variant === 'raci'; },
        render: function (t, p) {
          var chk = p.check !== false, issues = 0;
          var h = '<div class="vac-raci-wrap"><table class="vac-raci"><thead><tr><th scope="col">Task</th>' + p.roles.map(function (r) { return '<th scope="col">' + r + '</th>'; }).join('') + (chk ? '<th scope="col">Check</th>' : '') + '</tr></thead><tbody>' +
            p.tasks.map(function (tk) {
              var a = 0, rr = 0;
              var cells = tk.cells.map(function (v, i) { v = v || ''; var parts = v.split('/').filter(Boolean); parts.forEach(function (x) { if (x === 'A') a++; if (x === 'R') rr++; }); return '<td>' + (parts.length ? '<span class="rc" aria-label="' + esc(p.roles[i] + ': ' + parts.map(function (x) { return RACI[x]; }).join(' and ')) + '">' + parts.map(function (x) { return '<i class="' + x + '" aria-hidden="true">' + x + '</i>'; }).join('') + '</span>' : '<span class="vac-sr">' + esc(p.roles[i]) + ': none</span>') + '</td>'; }).join('');
              var msg = a === 0 ? 'No one accountable' : a > 1 ? a + ' people accountable' : rr === 0 ? 'No one responsible' : '';
              if (msg) issues++;
              return '<tr' + (msg ? ' class="bad"' : '') + '><th scope="row">' + tk.label + (tk.sub ? '<small>' + tk.sub + '</small>' : '') + '</th>' + cells + (chk ? '<td class="ck">' + (msg ? '<span class="vac-pill out">' + msg + '</span>' : '<span class="ok" aria-label="OK">✓</span>') + '</td>' : '') + '</tr>';
            }).join('') + '</tbody></table></div>';
          var leg = '<p class="vac-note vac-raci-key">' + ['R', 'A', 'C', 'I'].map(function (k) { return '<span><i class="' + k + '" aria-hidden="true">' + k + '</i>' + RACI[k] + '</span>'; }).join('') + (chk ? '<span class="sum">' + (issues ? issues + ' task' + (issues > 1 ? 's need' : ' needs') + ' fixing: each task needs exactly one A and at least one R.' : 'Every task has one A and at least one R.') + '</span>' : '') + '</p>';
          return mount(t, '<div class="vac-chart">' + head_b11(p) + h + leg + '</div>');
        } },
      /* ---------- MX-02 DotMatrix v4: variant 'coverage' (who offers what) ----------
         {variant:'coverage', cols:[{name}|string], rows:[{name, sub?, us?:true, color?, cells:[1|0|'h'], tips?:[text]}], totals?:{label, of?:'rivals'|'all'}, best?:true, title?} — the us row is highlighted; totals count rivals per column */
      { when: function (p) { return p.variant === 'coverage'; },
        render: function (t, p) {
          var cols = p.cols.map(function (k) { return typeof k === 'string' ? { name: k } : k; }), rivals = p.rows.filter(function (r) { return !r.us; }), nR = p.totals && p.totals.of === 'all' ? p.rows.length : rivals.length;
          var tot = cols.map(function (k, j) { return (p.totals && p.totals.of === 'all' ? p.rows : rivals).filter(function (r) { return r.cells[j] === 1 || r.cells[j] === 'h'; }).length; });
          var mn = Math.min.apply(null, tot);
          var h = '<div class="vac-cov-wrap"><table class="vac-cov"><thead><tr><th scope="col">Company</th>' + cols.map(function (k) { return '<th scope="col">' + k.name + '</th>'; }).join('') + '</tr></thead><tbody>' + p.rows.map(function (r) {
            return '<tr' + (r.us ? ' class="us"' : '') + '><th scope="row"><i style="--c:' + c(r.color || (r.us ? 'accent' : 'ink')) + '"></i>' + r.name + (r.sub ? '<small>' + r.sub + '</small>' : '') + '</th>' + r.cells.map(function (v, j) { var lab = r.name + ', ' + cols[j].name + ': ' + (v === 1 ? 'stated' : v === 'h' ? 'partly stated' : 'not found'); return '<td' + (r.tips && r.tips[j] ? ' tabindex="0" data-tip="' + esc('<b>' + r.name + ' · ' + cols[j].name + '</b>' + r.tips[j]) + '"' : '') + '><span class="d ' + (v === 1 ? 'on' : v === 'h' ? 'half' : 'off') + '" role="img" aria-label="' + esc(lab) + '"></span></td>'; }).join('') + '</tr>';
          }).join('') + (p.totals ? '<tr class="tot"><th scope="row">' + p.totals.label + '</th>' + tot.map(function (n) { return '<td' + (p.best !== false && n === mn ? ' class="best"' : '') + '>' + n + ' of ' + nR + '</td>'; }).join('') + '</tr>' : '') + '</tbody></table></div>';
          var leg = '<p class="vac-note vac-cov-key"><span><span class="d on" aria-hidden="true"></span> Stated in a source we read</span><span><span class="d half" aria-hidden="true"></span> Partly stated</span><span><span class="d off" aria-hidden="true"></span> Not found (not proof it is missing)</span>' + (p.totals && p.best !== false ? '<span><b class="bk">bold</b> fewest rivals: the widest lane</span>' : '') + '</p>';
          var r0 = mount(t, '<div class="vac-chart">' + (p.title ? '<h3 class="vac-h3">' + p.title + '</h3>' : '') + h + leg + '</div>'); I.wireTips(r0); return r0;
        } }
    ]);
  })();

  /* ---------------------------------------------------------------------
     MX-03 JourneyGrid · v3 · Matrices
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: variant 'blueprint' (service blueprint: member actions to support systems, split by the lines of interaction and visibility, fail points named)
           when p.variant === 'blueprint'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  /* ---------- JourneyGrid ----------
     props: {phases:[{name, sub}], views:[{id, name, color, head:[{k, v}], rows:[{name, color, cells:[{status, text}|null]}]}], current}
     v2 variant:'lanes' {products:[{id, name, color}], stepLabel:'Step', lanes:[{kicker, title, color, steps:[{text, products:[ids]}], outcome:{value, text}}]} */
  V.JourneyGrid = layers([
    function (t, p) {
      if (p.variant === 'lanes') {
        var P = {}; p.products.forEach(function (x) { P[x.id] = x; }); var ns = Math.max.apply(null, p.lanes.map(function (l) { return l.steps.length; }));
        var hd = '<div class="vac-jl" style="--ns:' + ns + '"><div></div>' + Array.apply(null, Array(ns)).map(function (_, i) { return '<div class="sh">' + (p.stepLabel || 'Step') + ' ' + (i + 1) + '</div>'; }).join('') + '<div class="sh">Outcome</div>';
        p.lanes.forEach(function (l) {
          var col = c(l.color || 'accent'), used = []; l.steps.forEach(function (st) { (st.products || []).forEach(function (id) { if (used.indexOf(id) < 0) used.push(id); }); });
          hd += '<div class="ln" style="--c:' + col + '"><p class="k">' + l.kicker + '</p><h4>' + l.title + '</h4><p class="u">' + used.map(function (id) { return '<i style="background:' + c(P[id].color) + '"></i>'; }).join('') + ' ' + used.length + ' product' + (used.length === 1 ? '' : 's') + '</p></div>';
          for (var i = 0; i < ns; i++) { var st = l.steps[i]; hd += '<div class="st" style="--c:' + col + '">' + (st ? '<span class="n" style="color:' + I.onFill(l.color || 'accent') + '">' + (i + 1) + '</span><p>' + st.text + '</p><div class="pl">' + (st.products || []).map(function (id) { return '<span style="background:' + c(P[id].color) + ';color:' + I.onFill(P[id].color) + '">' + P[id].name + '</span>'; }).join('') + '</div>' : '') + '</div>'; }
          hd += '<div class="oc" style="--c:' + col + '"><b>' + l.outcome.value + '</b><span>' + l.outcome.text + '</span></div>';
        });
        return mount(t, I.legend(p.products.map(function (x) { return { text: x.name, color: x.color }; })) + '<div style="height:10px"></div>' + hd + '</div>');
      }
      var cur = p.current || p.views[0].id, root = I.el(t);
      function draw() {
        var v = p.views.filter(function (x) { return x.id === cur; })[0];
        var bar = '<div class="vac-chips" role="group" aria-label="Choose a view">' + p.views.map(function (x) { return '<button type="button" class="vac-chip sw" data-id="' + x.id + '" aria-pressed="' + (x.id === cur) + '" style="--sw:' + c(x.color) + ';--swt:' + I.onFill(x.color) + ';font-weight:600">' + x.name + '</button>'; }).join('') + '</div>';
        var head = v.head ? '<div class="vac-grid" style="--n:' + v.head.length + ';margin:14px 0 16px">' + v.head.map(function (hh, i) { return '<div style="background:var(--panel);border-radius:8px;padding:10px 12px"><div style="font-size:var(--fs-2xs, 10.5px);font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)">' + hh.k + '</div><div style="font-size:' + (hh.big ? '20px;font-weight:800;color:color-mix(in srgb,' + c(v.color) + ' calc(65% * var(--text-mix, 1)),var(--ink))' : '14px;color:var(--ink)') + ';line-height:1.3">' + hh.v + '</div></div>'; }).join('') + '</div>' : '<div style="height:12px"></div>';
        var g = '<div class="vac-jg" role="table" style="grid-template-columns:120px repeat(' + p.phases.length + ',minmax(110px,1fr))"><div></div>' + p.phases.map(function (ph) { return '<div class="h" role="columnheader">' + ph.name + '<small>' + (ph.sub || '') + '</small></div>'; }).join('');
        v.rows.forEach(function (r) { g += '<div class="r" role="rowheader"><i style="--sw:' + c(r.color) + '"></i>' + r.name + '</div>' + r.cells.map(function (cl) { return cl ? '<div class="c" role="cell">' + (cl.status ? badge(cl.status, { live: 'Live', building: 'Building', open: 'Open', gap: 'Gap', partial: 'Partner' }[cl.status] || cl.status) : '') + '<span>' + cl.text + '</span></div>' : '<div class="c none" role="cell">—</div>'; }).join(''); });
        mount(root, bar + head + g + '</div>' + I.legend([{ text: 'Live today', color: 'ok' }, { text: 'Being built', color: 'warn' }, { text: 'Open question', color: 'muted', shape: 'hollow' }, { text: 'Not part of this view', color: 'line', shape: 'hollow' }]));
        root.querySelector('.vac-chips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { cur = b.dataset.id; draw(); } });
      }
      draw(); return root;
    },
    /* ---------- MX-03 JourneyGrid v3: variant 'blueprint' (service blueprint) ----------
       {variant:'blueprint', title?, caption?, steps:[{name, time?, evidence?, customer, front?, back?, support?, fail?:'customer'|'front'|'back'|'support', failText?}], source?}
       Columns are the member's steps; rows run from what the member sees down to the systems behind it, split by the lines of interaction, visibility and internal interaction. Fail points are marked in words. */
    { when: function (p) { return p.variant === 'blueprint'; },
      render: function (t, p) {
        var R = [['evidence', 'What they see', 'Physical or digital evidence'], ['customer', 'Member actions', ''], ['__1', 'Line of interaction'], ['front', 'Frontstage', 'People and screens the member meets'], ['__2', 'Line of visibility'], ['back', 'Backstage', 'Work the member does not see'], ['__3', 'Line of internal interaction'], ['support', 'Support systems', 'Tools, data and partners']], n = p.steps.length;
        var h = '<div class="vac-bp" role="table" style="--n:' + n + '"><div class="hc" role="columnheader"></div>' + p.steps.map(function (st, i) { return '<div class="hs" role="columnheader"><em>' + (i + 1) + '</em><b>' + st.name + '</b>' + (st.time ? '<small>' + st.time + '</small>' : '') + '</div>'; }).join('');
        R.forEach(function (row) {
          if (row[0].slice(0, 2) === '__') { h += '<div class="ln" role="presentation"><span>' + row[1] + '</span></div>'; return; }
          if (!p.steps.some(function (st) { return st[row[0]]; })) return;
          h += '<div class="rh rh-' + row[0] + '" role="rowheader"><b>' + row[1] + '</b>' + (row[2] ? '<small>' + row[2] + '</small>' : '') + '</div>' + p.steps.map(function (st) { var f = st.fail === row[0]; return '<div class="c c-' + row[0] + (f ? ' fail' : '') + '" role="cell">' + (st[row[0]] || '') + (f ? '<span class="fp">! Fail point' + (st.failText ? ': ' + st.failText : '') + '</span>' : '') + '</div>'; }).join('');
        });
        h += '</div>';
        var nf = p.steps.filter(function (st) { return st.fail; }).length;
        return mount(t, '<div class="vac-chart">' + head_g4(p) + h + foot_g4(p, nf ? nf + ' fail point' + (nf > 1 ? 's' : '') + ' marked: where the step most often breaks.' : '') + '</div>');
      } }
  ]);

  /* ---------------------------------------------------------------------
     MX-04 MeasureLanes · v1 · Matrices
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- MeasureLanes ----------
     props: {lanes:[{name, color, items:[{w, wColor, name, meta, note, tags:[...]}]}], filters:[{id, text}], cols} */
  V.MeasureLanes = function (t, p) {
    var html = (p.filters ? '<div class="vac-chips" role="group" aria-label="Filter items" style="margin-bottom:10px">' + p.filters.map(function (f, i) { return '<button type="button" class="vac-chip" data-id="' + f.id + '" aria-pressed="' + (i === 0) + '">' + f.text + '</button>'; }).join('') + '</div>' : '') +
      '<div class="vac-lanes" style="--n:' + (p.cols || p.lanes.length) + '">' + p.lanes.map(function (l) {
        return '<section class="vac-lane" style="--c:' + c(l.color) + '"><h4>' + l.name + '<span class="ct">' + l.items.length + '</span></h4><div class="its">' + l.items.map(function (it) { return '<div class="vac-it" data-tags="' + esc((it.tags || []).join(' ')) + '"><span class="wb" style="--wc:' + c(it.wColor || 'series-7') + ';color:' + I.onFill(it.wColor || 'series-7') + '">' + it.w + '</span><div><b>' + it.name + '<small>' + (it.meta || '') + '</small></b>' + (it.note ? '<p>' + it.note + '</p>' : '') + '</div></div>'; }).join('') + '</div></section>';
      }).join('') + '</div>';
    var r = mount(t, html), bar = r.querySelector('.vac-chips');
    if (bar) bar.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); var id = b.dataset.id; r.querySelectorAll('.vac-it').forEach(function (it) { it.classList.toggle('off', id !== 'all' && (' ' + it.dataset.tags + ' ').indexOf(' ' + id + ' ') < 0); }); });
    return r;
  };

  /* ---------------------------------------------------------------------
     MX-05 CompareGrid · v1 · Matrices
     First logged from Physitrack Prep Guide, OrthoPath prototype.
     --------------------------------------------------------------------- */
  /* ---------- MX-05 CompareGrid ----------
     props: {cols:[{name, sub, color}], rows:[{name, sub, tone, cells:[{text, tone, meter:{n, of, label}, bars, tip}]}], totals:{label, values:[{n, of, text}]}, rowW, colW, legend, onColumn(i)} */
  V.CompareGrid = function (t, p) {
    var rw = p.rowW || 200, cw = p.colW || 150, toneName = { ok: 'ok', warn: 'warn', accent: 'accent', none: '' };
    var h = '<div class="vac-cg" role="table" style="grid-template-columns:minmax(' + rw + 'px,1.2fr) repeat(' + p.cols.length + ',minmax(' + cw + 'px,1fr))"><div></div>' + p.cols.map(function (k, i) { var inner = '<i style="--sw:' + c(k.color || 'ink') + '"></i><span>' + k.name + (k.sub ? '<small>' + k.sub + '</small>' : '') + '</span>'; return p.onColumn ? '<button type="button" class="h" role="columnheader" data-i="' + i + '" style="--hc:' + c(k.color || 'ink') + '">' + inner + '<em>›</em></button>' : '<div class="h" role="columnheader" style="--hc:' + c(k.color || 'ink') + '">' + inner + '</div>'; }).join('');
    p.rows.forEach(function (r) {
      h += '<div class="r' + (r.tone ? ' ' + toneName[r.tone] : '') + '" role="rowheader"><b>' + r.name + '</b>' + (r.sub ? '<small>' + r.sub + '</small>' : '') + '</div>';
      r.cells.forEach(function (cl) {
        cl = typeof cl === 'string' ? { text: cl } : cl; var tone = cl.tone || r.tone || 'none';
        var bars = cl.bars ? '<span class="bars" role="img" aria-label="Difficulty ' + cl.bars + ' of 3">' + [1, 2, 3].map(function (k) { return '<i class="' + (k <= cl.bars ? 'on' : '') + '" style="height:' + (4 + k * 4) + 'px"></i>'; }).join('') + '</span>' : '';
        h += '<div class="c ' + toneName[tone] + '" role="cell"' + (cl.tip ? ' data-tip="' + esc(cl.tip) + '"' : '') + '><p>' + cl.text + '</p>' + bars + (cl.meter ? '<span class="m">' + (cl.meter.label || '') + ' ' + pips(cl.meter.n, cl.meter.of || 5, { color: 'ink' }) + '</span>' : '') + '</div>';
      });
    });
    if (p.totals) h += '<div class="r tot"><b>' + p.totals.label + '</b></div>' + p.totals.values.map(function (v, i) { return '<div class="c tot" role="cell"><span class="tb"><i style="width:' + (100 * v.n / v.of) + '%;background:' + c(p.cols[i].color || 'accent') + '"></i></span><b>' + (v.text || v.n + ' / ' + v.of) + '</b></div>'; }).join('');
    var r0 = mount(t, h + '</div>' + (p.legend ? I.legend(p.legend) : ''));
    I.wireTips(r0);
    if (p.onColumn) r0.addEventListener('click', function (e) { var b = e.target.closest('button.h'); if (b) { r0.querySelectorAll('button.h').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); p.onColumn(+b.dataset.i); } });
    return r0;
  };

  /* ---------------------------------------------------------------------
     DF-01 FlowSteps · v2 · Diagrams & flows
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 7, SimpleTherapy decks: step status pills and a row of open issues linked to the steps they affect
           when p.issues || p.steps.some(function (s) { return s.status; })
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  (function () {
    var ST = { ok: ['ok', 'Approved'], pending: ['mid', 'Pending'], gap: ['out', 'Gap'] };
    V.FlowSteps = layers([
      /* props: {steps:[{when, title, text, color}], arrows:true, footer} */
      function (t, p) {
        var h = '<div class="vac-flow">' + p.steps.map(function (s, i) { return (i ? '<span class="ar" aria-hidden="true"><svg width="20" height="14" viewBox="0 0 20 14"><path d="M0 7h15M11 2l6 5-6 5" fill="none" stroke="currentColor" stroke-width="2"/></svg></span>' : '') + '<div class="bx" style="--c:' + c(s.color || 'accent') + '"><b style="color:' + I.onFill(s.color || 'accent') + '">' + s.when + '</b><div><h5>' + s.title + '</h5>' + s.text + '</div></div>'; }).join('') + '</div>';
        return mount(t, h + (p.footer ? '<p style="margin:12px 0 0;font-size:var(--fs-md-plus, 13.5px);font-weight:700;color:var(--ink)">' + p.footer + '</p>' : ''));
      },
      /* DF-01 FlowSteps v2: step status pills and a row of open issues linked to the steps they affect */
      { when: function (p) { return p.issues || p.steps.some(function (s) { return s.status; }); },
        render: function (t, p, older) {
          var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; });
          q.steps = p.steps.map(function (s) { var o = {}; Object.keys(s).forEach(function (k) { o[k] = s[k]; }); if (s.status) { var st = ST[s.status] || [s.status, s.status]; o.text = '<span class="vac-pill ' + st[0] + '" style="margin:0 0 6px;display:inline-block">' + (s.statusText || st[1]) + '</span><br>' + (s.text || ''); } return o; });
          var root = I.el(t); mount(root, '<div class="vac-fsi"><div data-f></div>' + (p.issues ? '<svg class="ln" aria-hidden="true"></svg><div class="iss" style="--n:' + p.issues.length + '">' + p.issues.map(function (k, i) { var st = ST[k.status] || ST.pending; return '<div class="is ' + k.status + '" data-i="' + i + '"><span class="vac-pill ' + st[0] + '">' + (k.statusText || st[1]) + '</span><b>' + k.title + '</b>' + (k.text ? '<small>' + k.text + '</small>' : '') + '<span class="vac-sr">Affects: ' + esc(p.steps[k.step].title) + '</span></div>'; }).join('') + '</div>' : '') + (p.note ? '<p class="vac-note">' + p.note + '</p>' : '') + '</div>');
          older(root.querySelector('[data-f]'), q);
          if (p.issues) {
            var draw = function () {
              var w = root.querySelector('.vac-fsi'), svg = w.querySelector('.ln'), bx = w.querySelectorAll('.vac-flow .bx'), is = w.querySelectorAll('.is'), s = '';
              svg.setAttribute('width', w.offsetWidth); svg.setAttribute('height', w.offsetHeight);
              is.forEach(function (el, i) { var k = p.issues[i], b = bx[k.step]; if (!b) return; var x1 = b.offsetLeft + b.offsetWidth / 2, y1 = b.offsetTop + b.offsetHeight, x2 = el.offsetLeft + el.offsetWidth / 2, y2 = el.offsetTop, my = (y1 + y2) / 2; s += '<path d="M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + my + ' ' + x2 + ' ' + my + ' ' + x2 + ' ' + y2 + '" style="fill:none;stroke:' + (k.status === 'gap' ? 'var(--ink)' : 'var(--series-4)') + ';stroke-width:2;stroke-dasharray:5 5"/>'; });
              svg.innerHTML = s;
            };
            requestAnimationFrame(draw); setTimeout(draw, 300);
          }
          return root;
        } }
    ]);
  })();

  /* ---------------------------------------------------------------------
     DF-02 StepCards · v1 · Diagrams & flows
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {steps:[{title, text, say}], color, label:'Step'} */
  V.StepCards = function (t, p) { return mount(t, '<ol class="vac-steps" style="--n:' + p.steps.length + ';list-style:none;margin:0;padding:0' + (p.color ? ';--c:' + c(p.color) : '') + '">' + p.steps.map(function (s, i) { return '<li class="vac-step"><em>' + (p.label || 'Step') + ' ' + (i + 1) + '</em><h4>' + s.title + '</h4><p>' + s.text + '</p>' + (s.say ? '<p class="say">' + s.say + '</p>' : '') + '</li>'; }).join('') + '</ol>'); };

  /* ---------------------------------------------------------------------
     DF-03 StageChevrons · v1 · Diagrams & flows
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {stages:[{tag, title, sub, text, on}]} */
  V.StageChevrons = function (t, p) { return mount(t, '<ol class="vac-chev" style="list-style:none;margin:0;padding:0">' + p.stages.map(function (s) { return '<li class="' + (s.on ? 'on' : '') + '"><p class="tag' + (s.on ? ' on' : '') + '">' + s.tag + '</p><div class="sh"><b>' + s.title + '</b><small>' + (s.sub || '') + '</small></div><p>' + (s.text || '') + '</p></li>'; }).join('') + '</ol>'); };

  /* ---------------------------------------------------------------------
     DF-04 BranchFlow · v1 · Diagrams & flows
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- BranchFlow ----------
     props: {root:{title, text}, branches:[{color, nodes:[{title, text, tint, muted, solid}]}], width} */
  V.BranchFlow = function (t, p) {
    var W = p.width || 1100, nb = p.branches.length, BH = 70, gapY = 50, H = nb * BH + (nb - 1) * gapY + 20, rw = 160, s = '', aid = I.nid('a'); s += arrowDefs(aid);
    var ry = (H - BH) / 2; s += box(0, ry, rw, BH, { title: p.root.title, text: p.root.text, color: 'ink', solid: true });
    var cols = Math.max.apply(null, p.branches.map(function (b) { return b.nodes.length; })), nx = rw + 50, nw = (W - nx - (cols - 1) * 34) / cols;
    p.branches.forEach(function (b, bi) {
      var y = 10 + bi * (BH + gapY);
      s += '<path d="M' + rw + ' ' + (ry + BH / 2) + ' C' + (rw + 30) + ' ' + (ry + BH / 2) + ' ' + (rw + 20) + ' ' + (y + BH / 2) + ' ' + nx + ' ' + (y + BH / 2) + '" fill="none" stroke-width="2" marker-end="url(#' + aid + ')" style="stroke:var(--muted)"/>';
      b.nodes.forEach(function (n, k) {
        var x = nx + k * (nw + 34); if (k) s += '<line x1="' + (x - 32) + '" x2="' + (x - 3) + '" y1="' + (y + BH / 2) + '" y2="' + (y + BH / 2) + '" stroke-width="2" marker-end="url(#' + aid + ')" style="stroke:var(--muted)"/>';
        s += box(x, y, nw, BH, { title: n.title, text: n.text, color: n.color || b.color, solid: k === 0 || n.solid, tint: n.tint, muted: n.muted });
      });
    });
    return mount(t, '<div class="vac-chart">' + svg(W, H, s, p.label) + '</div>');
  };

  /* ---------------------------------------------------------------------
     DF-05 SystemMap · v3 · Diagrams & flows
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: variant 'stack' (platform stack: layers, components with status, shared services down the side)
           when p.variant === 'stack'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  /* ---------- SystemMap (v2) ----------
     props: {nodes:[{id, x, y, w, h, title, text, color, badge, thick, status, dashed, detail}], edges:[{from, to, label, path, dx, dy, flow}], width, height, current,
             zones:[{x, w, label}], flows:[{id, text}], flow, focus:true} */
  V.SystemMap = layers([
    function (t, p) {
      var W = p.width || 1000, H = p.height || 300, aid = I.nid('a'), mid2 = I.nid('m'), N = {}, root = I.el(t), flow = p.flow || (p.flows ? p.flows[0].id : null), cur = p.current || p.nodes[0].id;
      p.nodes.forEach(function (n) { N[n.id] = n; });
      function draw() {
        var s = arrowDefs(aid) + '<defs><marker id="' + mid2 + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--ok)"/></marker></defs>';
        (p.zones || []).forEach(function (z) { s += '<rect x="' + z.x + '" y="0" width="' + z.w + '" height="' + H + '" rx="12" style="fill:' + (z.tint ? 'var(--panel)' : 'none') + '"/><text x="' + (z.x + 12) + '" y="20" style="font-size:var(--fs-xs, 11px);font-weight:800;letter-spacing:.07em;fill:var(--muted)">' + z.label.toUpperCase() + '</text>'; });
        var labels = '';
        p.edges.forEach(function (e) {
          if (flow && flow !== 'both' && (e.flow || 'data') !== flow) return;
          var a = N[e.from], b = N[e.to], ax, ay, bx, by, d, money = e.flow === 'money', on = !p.focus || e.from === cur || e.to === cur;
          if (Math.abs((a.x + a.w / 2) - (b.x + b.w / 2)) < 20) { ax = a.x + a.w / 2; bx = ax; if (a.y < b.y) { ay = a.y + a.h; by = b.y; } else { ay = a.y; by = b.y + b.h; } d = 'M' + ax + ' ' + ay + ' L' + bx + ' ' + (by + (a.y < b.y ? -2 : 2)); }
          else { ax = a.x + a.w; ay = a.y + a.h / 2; bx = b.x; by = b.y + b.h / 2; if (bx < ax) { ax = a.x; bx = b.x + b.w; } var mx = (ax + bx) / 2; d = 'M' + ax + ' ' + ay + ' C' + mx + ' ' + ay + ' ' + mx + ' ' + by + ' ' + (bx - (bx > ax ? 2 : -2)) + ' ' + by; }
          s += '<path class="vac-edge' + (on ? '' : ' dim') + '" d="' + (e.path || d) + '" fill="none" stroke-width="' + (on && p.focus ? 2.4 : 1.8) + '"' + (money ? ' stroke-dasharray="6 4"' : '') + ' marker-end="url(#' + (money ? mid2 : aid) + ')" style="stroke:' + (money ? 'var(--ok)' : on && p.focus ? 'var(--ink)' : 'var(--muted)') + '"/>';
          var _gap = Math.abs(bx - ax) - 10, _ll = e.label && ax !== bx && String(strip_g4(e.label)).length * 6.4 > _gap && _gap > 40 ? I.wrapLines(e.label, Math.max(6, Math.floor(_gap / 6.4))) : null;
          if (e.label && _ll) labels += '<text class="' + (on ? '' : 'dim') + '" x="' + ((ax + bx) / 2 + (e.dx || 0)) + '" y="' + ((ay + by) / 2 - 6 - 13 * (_ll.length - 1) + (e.dy || 0)) + '" text-anchor="middle" style="font-size:var(--fs-xs-plus, 11.5px);font-weight:600;fill:' + (money ? 'var(--ok)' : 'var(--text)') + ';paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round">' + _ll.map(function (l, k) { return '<tspan x="' + ((ax + bx) / 2 + (e.dx || 0)) + '"' + (k ? ' dy="13"' : '') + '>' + l + '</tspan>'; }).join('') + '</text>';
          else if (e.label) labels += '<text class="' + (on ? '' : 'dim') + '" x="' + ((ax + bx) / 2 + (e.dx || 0)) + '" y="' + ((ay + by) / 2 - 6 + (e.dy || 0)) + '" text-anchor="middle" style="font-size:var(--fs-xs-plus, 11.5px);font-weight:600;fill:' + (money ? 'var(--ok)' : 'var(--text)') + ';paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round">' + e.label + '</text>';
        });
        p.nodes.forEach(function (n) {
          var adj = !p.focus || n.id === cur || p.edges.some(function (e) { return (e.from === cur && e.to === n.id) || (e.to === cur && e.from === n.id); });
          s += '<g class="vac-node' + (adj ? '' : ' dim') + (n.id === cur ? ' on' : '') + '" tabindex="0" role="button" aria-pressed="' + (n.id === cur) + '" data-id="' + n.id + '" aria-label="' + esc(n.title) + '">' + box(n.x, n.y, n.w, n.h, { title: n.title, text: n.text, color: n.color, badge: n.badge, bar: true, thick: n.thick || n.id === cur }) + (n.status ? '<text x="' + (n.x + n.w - 10) + '" y="' + (n.y + 20) + '" text-anchor="end" style="font-size:var(--fs-2xs, 10.5px);font-weight:800;letter-spacing:.05em;fill:' + c(n.statusColor || 'ok') + '">' + n.status + '</text>' : '') + '</g>';
        });
        s += labels;
        var chips = p.flows ? '<div class="vac-chips" role="group" aria-label="Choose which flow to show" style="justify-content:flex-end;margin-bottom:8px">' + p.flows.map(function (f) { return '<button type="button" class="vac-chip" data-f="' + f.id + '" aria-pressed="' + (f.id === flow) + '">' + f.text + '</button>'; }).join('') + '</div>' : '';
        mount(root, chips + '<div class="vac-chart">' + '<svg class="vac-svg" style="max-width:' + W + 'px" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="' + esc(p.label || 'System map') + '">' + s + '</svg></div>' + (p.flows ? I.legend([{ text: 'Data flow', color: 'ink', shape: 'line' }, { text: 'Money flow (dashed)', color: 'ok', shape: 'dash' }]) : '') + '<div data-panel style="margin-top:14px" aria-live="polite"></div>');
        var n = N[cur]; if (n && n.detail) root.querySelector('[data-panel]').innerHTML = panel(Object.assign({ title: n.title, color: n.color }, n.detail));
        root.querySelectorAll('.vac-node').forEach(function (g) { g.addEventListener('click', function () { pick(g.dataset.id); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g.dataset.id); } }); });
        if (p.flows) root.querySelector('.vac-chips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { flow = b.dataset.f; draw(); } });
      }
      function pick(id) { cur = id; draw(); var g = root.querySelector('.vac-node[data-id="' + id + '"]'); if (g) g.focus(); }
      draw(); return root;
    },
    /* ---------- DF-05 SystemMap v3: variant 'stack' (platform stack: layers, what sits in each, shared services down the side) ----------
       {variant:'stack', title?, caption?, layers:[{name, sub?, items:[{name, status?:'live'|'building'|'planned', note?}]}] (top layer first), rails?:[{name, sub?}], source?}
       Planned items are dashed outlines; building items carry the word. Rails are services every layer uses (security, data, identity). */
    { when: function (p) { return p.variant === 'stack'; },
      render: function (t, p) {
        var ST = { live: '', building: 'Building', planned: 'Planned' }, nr = (p.rails || []).length;
        var html = '<div class="vac-stk" style="--nr:' + nr + '"><div class="ly">' + p.layers.map(function (l, i) {
          return '<section aria-label="' + esc(strip_g4(l.name)) + '"><header><b>' + l.name + '</b>' + (l.sub ? '<small>' + l.sub + '</small>' : '') + '</header><ul>' + l.items.map(function (it) { var st = it.status || 'live'; return '<li class="' + st + '"' + (it.note ? ' tabindex="0" data-tip="' + esc('<b>' + strip_g4(it.name) + '</b>' + it.note) + '"' : '') + '>' + it.name + (ST[st] ? '<em>' + ST[st] + '</em>' : '') + '</li>'; }).join('') + '</ul></section>';
        }).join('') + '</div>' + (nr ? '<div class="rl">' + p.rails.map(function (rl) { return '<div class="rail"><b>' + rl.name + '</b>' + (rl.sub ? '<small>' + rl.sub + '</small>' : '') + '</div>'; }).join('') + '</div>' : '') + '</div>';
        var leg = I.legend([{ text: 'Live', color: 'accent', shape: 'sq' }, { text: 'Building (named)', color: 'series-4', shape: 'sq' }, { text: 'Planned (dashed)', color: 'muted', shape: 'dash' }].concat(nr ? [{ text: 'Shared by every layer', color: 'ink', shape: 'sq' }] : []));
        var r0 = mount(t, '<div class="vac-chart">' + head_g4(p) + html + leg + foot_g4(p, 'Top layer is what people touch; each layer relies on the ones below it.') + viewData(['Layer', 'Component', 'Status'], [].concat.apply([], p.layers.map(function (l) { return l.items.map(function (it) { return [strip_g4(l.name), strip_g4(it.name), ST[it.status || 'live'] || 'Live']; }); })).concat((p.rails || []).map(function (rl) { return ['All layers', strip_g4(rl.name), 'Shared']; }))) + '</div>');
        I.wireTips(r0); return r0;
      } }
  ]);

  /* ---------------------------------------------------------------------
     DF-06 FanFlow · v2 · Diagrams & flows
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- FanFlow (many inputs → hub(s) → many outputs) ----------
     props: {colTitles:[a,b,c,d], inputs:[{title, sub, color, dashed}], hubs:[{title, text, solid, note}], outputs:[{title, sub, color}], back:{label}, width, height}
     v2 variant:'columns' {columns:[{title, n, color, dark, items:[{title, sub, color, status:{kind, text}, pips:{n, of, color}, dashed, tag}]}], joins:['→' | {label}], aligned} */
  V.FanFlow = function (t, p) {
    if (p.variant === 'columns') {
      var cols = p.columns, tpl = cols.map(function (k) { return (k.w || '1fr'); }).join(' 46px ');
      var h = '<div class="vac-fcols" style="grid-template-columns:' + tpl + '">';
      cols.forEach(function (k, i) {
        if (i) { var j = (p.joins || [])[i - 1]; h += '<div class="jn" aria-hidden="true"><span>→</span>' + (j && j.label ? '<small>' + j.label + '</small>' : '') + '</div>'; }
        h += '<section class="col' + (k.dark ? ' dark' : '') + '"' + (k.color ? ' style="--c:' + c(k.color) + '"' : '') + '><h5>' + (k.n ? '<em>' + k.n + '</em>' : '') + k.title + '</h5><div class="its">' + k.items.map(function (it) { return '<div class="it' + (it.dashed ? ' dsh' : '') + '" style="--ic:' + c(it.color || k.color || 'accent') + '"><div class="t"><b>' + it.title + '</b>' + (it.status ? badge(it.status.kind, it.status.text) : '') + (it.tag ? '<span class="tg">' + it.tag + '</span>' : '') + '</div>' + (it.sub ? '<small>' + it.sub + '</small>' : '') + (it.pips ? '<span class="px"><span>' + (it.pips.label || 'Complexity') + '</span>' + I.pips(it.pips.n, it.pips.of || 5, { color: it.pips.color || it.color || k.color, shape: 'sq' }) + '</span>' : '') + '</div>'; }).join('') + '</div>' + (k.foot ? '<p class="ft">' + k.foot + '</p>' : '') + '</section>';
      });
      return mount(t, h + '</div>');
    }
    var W = p.width || 1100, ni = p.inputs.length, no = p.outputs.length, IH = 36, IG = 10, H = Math.max(ni * (IH + IG), no * (IH + 22)) + 40, s = '', aid = I.nid('a'); s += arrowDefs(aid);
    var iw = 190, ow = 200, hx = 270, hw = 160, h2x = 490, h2w = 230, ox = W - ow, top = 28, hy = top + (H - top) / 2;
    (p.colTitles || []).forEach(function (ct, i) { s += txt([0, hx, h2x, ox][i], 12, ct.toUpperCase(), 'lbl2').replace('class="lbl2"', 'class="lbl2" style="font-weight:800;letter-spacing:.06em;font-size:var(--fs-2xs, 10.5px)"'); });
    p.inputs.forEach(function (n, i) { var y = top + i * (IH + IG); s += '<path d="M' + iw + ' ' + (y + IH / 2) + ' C' + (iw + 50) + ' ' + (y + IH / 2) + ' ' + (hx - 40) + ' ' + hy + ' ' + (hx - 2) + ' ' + hy + '" fill="none" stroke-width="1.6" ' + (n.dashed ? 'stroke-dasharray="4 3" ' : '') + 'style="stroke:' + c(n.color) + ';opacity:.8"/><rect x="0" y="' + y + '" width="' + iw + '" height="' + IH + '" rx="6" stroke-width="2" style="fill:var(--paper);stroke:' + c(n.color) + '"/><rect x="0" y="' + y + '" width="5" height="' + IH + '" rx="2" style="fill:' + c(n.color) + '"/><text x="14" y="' + (y + 15) + '" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:var(--ink)">' + n.title + '</text><text x="14" y="' + (y + 29) + '" style="font-size:var(--fs-2xs, 10.5px);fill:var(--muted)">' + (n.sub || '') + '</text>'; });
    var hb = p.hubs[0], h2 = p.hubs[1];
    s += '<rect x="' + hx + '" y="' + (hy - 60) + '" width="' + hw + '" height="120" rx="14" stroke-width="7" style="fill:var(--paper);stroke:var(--ink)"/><text x="' + (hx + hw / 2) + '" y="' + (hy - 20) + '" text-anchor="middle" style="font-size:var(--fs-md, 13px);font-weight:800;fill:var(--ink)">' + hb.title + '</text>';
    I.wrapLines(hb.text, 24).forEach(function (l, k) { s += '<text x="' + (hx + hw / 2) + '" y="' + (hy - 2 + k * 13) + '" text-anchor="middle" style="font-size:var(--fs-2xs, 10.5px);fill:var(--muted)">' + l + '</text>'; });
    if (hb.note) s += '<text x="' + (hx + hw / 2) + '" y="' + (hy + 40) + '" text-anchor="middle" style="font-size:var(--fs-2xs, 10.5px);font-weight:700;fill:var(--warn)">' + hb.note + '</text>';
    s += '<line x1="' + (hx + hw + 4) + '" x2="' + (h2x - 3) + '" y1="' + hy + '" y2="' + hy + '" stroke-width="2" marker-end="url(#' + aid + ')" style="stroke:var(--muted)"/><text x="' + ((hx + hw + h2x) / 2) + '" y="' + (hy - 6) + '" text-anchor="middle" style="font-size:var(--fs-2xs, 10.5px);fill:var(--muted)">sync</text>';
    s += '<rect x="' + h2x + '" y="' + (hy - 50) + '" width="' + h2w + '" height="100" rx="10" style="fill:var(--accent)"/><text x="' + (h2x + h2w / 2) + '" y="' + (hy - 22) + '" text-anchor="middle" style="font-size:var(--fs-base, 14px);font-weight:800;fill:' + I.onFill('accent') + '">' + h2.title + '</text>';
    I.wrapLines(h2.text, 36).slice(0, 4).forEach(function (l, k) { s += '<text x="' + (h2x + h2w / 2) + '" y="' + (hy - 4 + k * 13) + '" text-anchor="middle" style="font-size:var(--fs-2xs, 10.5px);fill:' + I.onFill('accent') + '">' + l + '</text>'; });
    if (p.back) s += '<path d="M' + (ox - 10) + ' ' + (top + 30) + ' C' + (h2x + h2w) + ' ' + (top - 20) + ' ' + (hx + hw) + ' ' + (top - 10) + ' ' + (hx + hw / 2 + 20) + ' ' + (hy - 64) + '" fill="none" stroke-width="1.6" stroke-dasharray="4 4" marker-end="url(#' + aid + ')" style="stroke:var(--series-6)"/><text x="' + ((h2x + ox) / 2) + '" y="' + (top + 2) + '" text-anchor="middle" style="font-size:var(--fs-2xs, 10.5px);fill:var(--muted)">' + p.back.label + '</text>';
    var og = (H - top - no * IH) / (no + 1);
    p.outputs.forEach(function (n, i) { var y = top + og + i * (IH + og); s += '<path d="M' + (h2x + h2w) + ' ' + hy + ' C' + (h2x + h2w + 40) + ' ' + hy + ' ' + (ox - 50) + ' ' + (y + IH / 2) + ' ' + (ox - 3) + ' ' + (y + IH / 2) + '" fill="none" stroke-width="1.6" marker-end="url(#' + aid + ')" style="stroke:' + c(n.color) + ';opacity:.85"/><rect x="' + ox + '" y="' + y + '" width="' + ow + '" height="' + IH + '" rx="6" style="fill:var(--panel)"/><rect x="' + ox + '" y="' + y + '" width="4" height="' + IH + '" rx="2" style="fill:' + c(n.color) + '"/><text x="' + (ox + 12) + '" y="' + (y + 15) + '" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)">' + n.title + '</text><text x="' + (ox + 12) + '" y="' + (y + 29) + '" style="font-size:var(--fs-2xs, 10.5px);fill:var(--muted)">' + (n.sub || '') + '</text>'; });
    return mount(t, '<div class="vac-chart">' + svg(W, H, s, p.label) + '</div>');
  };

  /* ---------------------------------------------------------------------
     DF-07 HubSpoke · v2 · Diagrams & flows
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- HubSpoke ----------
     props: {hub:{title, sub}, mode:'groups'|'radial'|'cards', left, right, spokes, width, height}
     v2 mode:'cards' {hub:{kicker, title, lines:[...], note}, cards:[{title, tag, color, bar:{pct, text}, rows:[[k, v]]}]} — up to 4 cards, two each side, dashed connectors */
  V.HubSpoke = function (t, p) {
    if (p.mode === 'cards') {
      function card(k) { var col = c(k.color || 'accent'); return '<article class="hc" style="--c:' + col + '"><header style="color:' + I.onFill(k.color || 'accent') + '"><b>' + k.title + '</b>' + (k.tag ? '<span>' + k.tag + '</span>' : '') + '</header><div class="bd">' + (k.bar ? '<i class="br"><b style="width:' + k.bar.pct + '%"></b></i><small>' + k.bar.text + '</small>' : '') + '<dl>' + (k.rows || []).map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl></div></article>'; }
      var L = p.cards.slice(0, 2), R = p.cards.slice(2, 4);
      var rc = mount(t, '<div class="vac-hubc"><div class="sd">' + L.map(card).join('') + '</div><div class="hub"><svg class="ln" aria-hidden="true"></svg><div class="core">' + (p.hub.kicker ? '<p class="k">' + p.hub.kicker + '</p>' : '') + (p.hub.title ? '<b>' + p.hub.title + '</b>' : '') + (p.hub.lines || []).map(function (l) { return '<span>' + l + '</span>'; }).join('') + (p.hub.note ? '<small>' + p.hub.note + '</small>' : '') + '</div></div><div class="sd">' + R.map(card).join('') + '</div></div>');
      function lines() { var hub = rc.querySelector('.hub'), core = rc.querySelector('.core'), svgl = rc.querySelector('.ln'), hb = hub.getBoundingClientRect(), cb = core.getBoundingClientRect(), s = ''; svgl.setAttribute('viewBox', '0 0 ' + hb.width + ' ' + hb.height); rc.querySelectorAll('.hc').forEach(function (k, i) { var kb = k.getBoundingClientRect(), left = kb.right <= hb.left + 2, x1 = left ? 0 : hb.width, y1 = kb.top + kb.height / 2 - hb.top, x2 = (left ? cb.left : cb.right) - hb.left, y2 = cb.top + cb.height / 2 - hb.top + (y1 < cb.top - hb.top + cb.height / 2 ? -12 : 12); s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke-width="2" stroke-dasharray="5 4" style="stroke:' + getComputedStyle(k).getPropertyValue('--c') + '"/>'; }); svgl.innerHTML = s; }
      lines(); if (window.ResizeObserver) new ResizeObserver(lines).observe(rc); return rc;
    }
    var W = p.width || 1000, H = p.height || 420, cx = W / 2, cy = H / 2, s = '', R = p.hubR || 78;
    if (p.mode === 'radial') {
      var n = p.spokes.length, rx = W * 0.4, ry = H * 0.42;
      p.spokes.forEach(function (sp, i) { var a = -Math.PI / 2 + 2 * Math.PI * i / n, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a), w = 150, h = 40; s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '" stroke-width="' + (sp.solid ? 2 : 1.5) + '" ' + (sp.solid ? '' : 'stroke-dasharray="4 4" ') + 'style="stroke:' + (sp.solid ? 'var(--accent)' : 'var(--muted)') + '"/><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="20" stroke-width="1.5" ' + (sp.solid ? '' : 'stroke-dasharray="4 3" ') + 'style="fill:' + (sp.solid ? 'var(--accent-soft)' : 'var(--paper)') + ';stroke:' + (sp.solid ? 'var(--accent)' : 'var(--muted)') + '"/><text x="' + x + '" y="' + (y - 2) + '" text-anchor="middle" style="font-size:var(--fs-sm-plus, 12.5px);font-weight:800;fill:var(--ink)">' + sp.title + '</text><text x="' + x + '" y="' + (y + 12) + '" text-anchor="middle" style="font-size:var(--fs-2xs, 10.5px);fill:var(--muted)">' + (sp.sub || '') + '</text>'; });
    } else {
      function side(groups, left) {
        var all = []; groups.forEach(function (g) { all.push({ label: g.label, color: g.color }); g.items.forEach(function (it) { all.push({ item: it, color: g.color }); }); });
        var step = (H - 20) / all.length, y = 10, w = 210, x = left ? 0 : W - w;
        all.forEach(function (r) {
          if (r.label) s += '<text x="' + x + '" y="' + (y + step * 0.7) + '" style="font-size:var(--fs-2xs, 10.5px);font-weight:800;letter-spacing:.07em;fill:' + c(r.color) + '">' + r.label.toUpperCase() + '</text>';
          else { var bh = Math.min(34, step - 6), by = y + (step - bh) / 2, ex = left ? x + w : x; s += '<path d="M' + ex + ' ' + (by + bh / 2) + ' C' + (left ? ex + 110 : ex - 110) + ' ' + (by + bh / 2) + ' ' + (left ? cx - 140 : cx + 140) + ' ' + cy + ' ' + (left ? cx - R : cx + R) + ' ' + cy + '" fill="none" stroke-width="1.5" style="stroke:' + c(r.color) + ';opacity:.55"/><rect x="' + x + '" y="' + by + '" width="' + w + '" height="' + bh + '" rx="6" stroke-width="1.5" style="fill:var(--paper);stroke:' + c(r.color) + '"/><rect x="' + (left ? x : x) + '" y="' + by + '" width="5" height="' + bh + '" rx="2" style="fill:' + c(r.color) + '"/><text x="' + (x + 12) + '" y="' + (by + bh / 2 - 1) + '" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)">' + r.item.title + '</text><text x="' + (x + 12) + '" y="' + (by + bh / 2 + 11) + '" style="font-size:var(--fs-2xs, 10.5px);fill:var(--muted)">' + (r.item.sub || '') + '</text>'; }
          y += step;
        });
      }
      side(p.left || [], true); side(p.right || [], false);
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" style="fill:' + (p.mode === 'radial' ? 'var(--ink)' : 'var(--accent)') + '"/><text x="' + cx + '" y="' + (cy + 2) + '" text-anchor="middle" style="font-size:var(--fs-lg, 16px);font-weight:800;fill:' + (p.mode === 'radial' ? 'var(--paper)' : I.onFill('accent')) + '">' + p.hub.title + '</text><text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" style="font-size:var(--fs-2xs, 10.5px);fill:' + (p.mode === 'radial' ? 'var(--paper)' : I.onFill('accent')) + ';opacity:.85">' + (p.hub.sub || '') + '</text>';
    return mount(t, '<div class="vac-chart">' + svg(W, H, s, p.label) + '</div>');
  };

  /* ---------------------------------------------------------------------
     DF-08 DetailPanel · v2 · Diagrams & flows
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {title, badge, meta, color, cols:[{h, p}], foot}
     v2 variant:'modal' {trigger, kicker, title, body (html) | cols, actions:[{text, primary}], open} — a real dialog: focus moves in, Esc closes, focus returns to the trigger */
  V.DetailPanel = function (t, p) {
    if (p.variant === 'modal') {
      var id = I.nid('dlg'), rm = mount(t, '<button type="button" class="vac-btn" aria-haspopup="dialog" aria-controls="' + id + '">' + (p.trigger || 'Why?') + ' →</button><dialog class="vac-dlg" id="' + id + '" aria-labelledby="' + id + 'h"><header>' + (p.kicker ? '<p class="k">' + p.kicker + '</p>' : '') + '<h3 id="' + id + 'h">' + p.title + '</h3><button type="button" class="x" aria-label="Close">×</button></header><div class="bd">' + (p.body || panel(p)) + '</div>' + (p.actions ? '<footer>' + p.actions.map(function (a) { return '<button type="button" class="vac-btn' + (a.primary ? ' solid' : '') + '" data-close>' + a.text + '</button>'; }).join('') + '</footer>' : '') + '</dialog>');
      var dlg = rm.querySelector('dialog'), trig = rm.querySelector('[aria-haspopup]');
      function open() { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); var f = dlg.querySelector('.x'); if (f) f.focus(); }
      function close() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
      trig.addEventListener('click', open); dlg.addEventListener('close', function () { trig.focus(); });
      dlg.addEventListener('click', function (e) { if (e.target.closest('.x,[data-close]') || e.target === dlg) close(); });
      if (p.open) open(); return rm;
    }
    return mount(t, panel(p));
  };

  /* ---------------------------------------------------------------------
     DF-09 Cycle · v1 · Diagrams & flows
     First logged from Physitrack Prep Guide, OrthoPath prototype.
     --------------------------------------------------------------------- */
  /* ---------- DF-09 Cycle ----------
     props: {nodes:[{title, sub, color, planned}], links:[label from node i to i+1], center:{kicker, text}, feed:{label, sub}, size} */
  V.Cycle = function (t, p) {
    var S = p.size || 640, W = S + 140, H = S, cx = W / 2, cy = H / 2 + 10, R = S / 2 - 90, n = p.nodes.length, NR = p.nodeR || 48, aid = I.nid('cy'), s = arrowDef(aid, 'var(--ink)');
    var ang = function (i) { return -Math.PI / 2 + 2 * Math.PI * i / n; }, P = function (a, r) { return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke-width="16" style="stroke:var(--panel)"/>';
    p.nodes.forEach(function (nd, i) {
      var a0 = ang(i) + (NR + 8) / R, a1 = ang(i + 1) - (NR + 10) / R, q0 = P(a0, R), q1 = P(a1, R), lab = (p.links || [])[i];
      s += '<path d="M' + q0[0] + ' ' + q0[1] + ' A' + R + ' ' + R + ' 0 0 1 ' + q1[0] + ' ' + q1[1] + '" fill="none" stroke-width="2.5"' + (p.nodes[(i + 1) % n].planned || nd.planned ? ' stroke-dasharray="6 5"' : '') + ' marker-end="url(#' + aid + ')" style="stroke:var(--ink)"/>';
      if (lab) { var am = (ang(i) + ang(i + 1)) / 2, lp = P(am, R + 34), co = Math.cos(am); I.wrapLines(lab, 18).forEach(function (l, k) { s += halo(lp[0], lp[1] + k * 14 - 3, l, 'font-size:var(--fs-sm, 12px);font-weight:700;fill:var(--text)', Math.abs(co) < 0.3 ? 'middle' : co > 0 ? 'start' : 'end'); }); }
    });
    p.nodes.forEach(function (nd, i) {
      var q = P(ang(i), R), col = c(nd.color || 'accent');
      s += '<g class="hit"' + (nd.tip ? ' data-tip="' + esc(nd.tip) + '"' : '') + '><circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + NR + '" stroke-width="3"' + (nd.planned ? ' stroke-dasharray="5 4"' : '') + ' style="fill:var(--paper);stroke:' + col + '"/>' + '<text x="' + q[0] + '" y="' + (q[1] + (nd.sub ? -3 : 5)) + '" text-anchor="middle" style="font-size:var(--fs-base, 14px);font-weight:800;fill:var(--ink)">' + nd.title + '</text>' + (nd.sub ? I.wrapLines(nd.sub, 11).slice(0, 2).map(function (l, k) { return '<text x="' + q[0] + '" y="' + (q[1] + 12 + k * 12) + '" text-anchor="middle" style="font-size:var(--fs-2xs, 10.5px);font-weight:700;fill:color-mix(in srgb,' + col + ' calc(70% * var(--text-mix, 1)),var(--ink))">' + l + '</text>'; }).join('') : '') + '</g>';
    });
    if (p.center) { s += '<text x="' + cx + '" y="' + (cy - 26) + '" text-anchor="middle" style="font-size:var(--fs-xs, 11px);font-weight:800;letter-spacing:.08em;fill:var(--muted)">' + (p.center.kicker || '').toUpperCase() + '</text>'; I.wrapLines(p.center.text, 24).slice(0, 4).forEach(function (l, k) { s += '<text x="' + cx + '" y="' + (cy - 4 + k * 18) + '" text-anchor="middle" style="font-size:var(--fs-body, 15px);font-weight:800;fill:var(--ink)">' + l + '</text>'; }); }
    if (p.feed) { var q0n = P(ang(0), R); s += '<path d="M' + (q0n[0] - 250) + ' ' + (q0n[1] - 10) + ' L' + (q0n[0] - NR - 6) + ' ' + (q0n[1] - 10) + '" fill="none" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#' + aid + ')" style="stroke:var(--accent)"/><text x="' + (q0n[0] - 250) + '" y="' + (q0n[1] - 40) + '" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--accent)">' + p.feed.label + '</text>' + (p.feed.sub ? '<text x="' + (q0n[0] - 250) + '" y="' + (q0n[1] - 25) + '" style="font-size:var(--fs-xs, 11px);fill:var(--muted)">' + p.feed.sub + '</text>' : ''); }
    return wrap(t, I.svg(W, H + 20, s, p.label || 'Cycle: ' + p.nodes.map(function (x) { return x.title; }).join(' → ') + ' → back to ' + p.nodes[0].title));
  };

  /* ---------------------------------------------------------------------
     DF-10 BodyMap · v1 · Diagrams & flows
     First logged from Physitrack Prep Guide, OrthoPath prototype.
     --------------------------------------------------------------------- */
  (function () {
    /* An SVG that holds interactive marks: role=group so its buttons stay reachable. */
    function svgG(w, h, inner, label) { return '<svg class="vac-svg" style="max-width:' + w + 'px" viewBox="0 0 ' + w + ' ' + h + '" role="group" aria-label="' + esc(label || '') + '">' + inner + '</svg>'; }
    /* ---------- DF-10 BodyMap ----------
       props: {regions:[{id, label, count, codes:[[code, desc]], at:[x, y]}], extra:{id, label, sub, codes}, current, panelTitle, note} — at = 0..1 within the figure */
    V.BodyMap = function (t, p) {
      var root = I.el(t), FW = 200, FH = 420, LX = 250, cur = p.current || p.regions[0].id, all = p.regions.concat(p.extra ? [p.extra] : []);
      function fig() {
        var g = 'style="fill:var(--line)"';
        return '<circle cx="100" cy="38" r="30" ' + g + '/><rect x="58" y="76" width="84" height="150" rx="30" ' + g + '/><rect x="22" y="84" width="26" height="140" rx="13" ' + g + ' transform="rotate(10 35 84)"/><rect x="152" y="84" width="26" height="140" rx="13" ' + g + ' transform="rotate(-10 165 84)"/><rect x="64" y="226" width="32" height="180" rx="15" ' + g + '/><rect x="104" y="226" width="32" height="180" rx="15" ' + g + '/>';
      }
      function draw() {
        var H = Math.max(FH, p.regions.length * 54 + 30), s = fig();
        p.regions.forEach(function (r, i) {
          var x = r.at[0] * FW, y = r.at[1] * FH, ly = 26 + i * 54, on = r.id === cur; if (r.count == null) r.count = r.codes.length;
          s += '<path d="M' + x + ' ' + y + ' L' + (LX - 16) + ' ' + (ly - 4) + '" fill="none" style="stroke:' + (on ? 'var(--accent)' : 'var(--line)') + '" stroke-width="' + (on ? 2 : 1.2) + '"/>';
          s += '<g class="vac-bm-spot' + (on ? ' on' : '') + '" role="button" tabindex="0" data-id="' + r.id + '" aria-pressed="' + on + '" aria-label="' + esc(r.label + ', ' + r.count + ' codes') + '"><circle cx="' + x + '" cy="' + y + '" r="13" stroke-width="2.5" style="fill:' + (on ? 'var(--ink)' : 'var(--accent)') + ';stroke:var(--paper)"/><text x="' + x + '" y="' + (y + 4.5) + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:' + (on ? 'var(--paper)' : I.onFill('accent')) + ';pointer-events:none">' + r.count + '</text>';
          s += '<rect x="' + (LX - 10) + '" y="' + (ly - 20) + '" width="230" height="44" rx="8" style="fill:' + (on ? 'var(--accent-soft)' : 'transparent') + '"/><text x="' + LX + '" y="' + ly + '" style="font-size:var(--fs-base-plus, 14.5px);font-weight:800;fill:var(--ink)">' + r.label + '</text><text x="' + LX + '" y="' + (ly + 15) + '" style="font-size:var(--fs-sm, 12px);fill:var(--muted)">' + r.codes[0][0] + (r.codes.length > 1 ? ' and ' + (r.codes.length - 1) + ' more' : '') + '</text></g>';
        });
        if (p.extra) { var ey = 26 + p.regions.length * 54, on2 = p.extra.id === cur; s += '<g class="vac-bm-spot' + (on2 ? ' on' : '') + '" role="button" tabindex="0" data-id="' + p.extra.id + '" aria-pressed="' + on2 + '"><rect x="' + (LX - 10) + '" y="' + (ey - 20) + '" width="230" height="44" rx="8" stroke-width="1.5" style="fill:' + (on2 ? 'var(--accent-soft)' : 'var(--panel)') + ';stroke:var(--line)"/><text x="' + LX + '" y="' + ey + '" style="font-size:var(--fs-base, 14px);font-weight:800;fill:var(--ink)">' + p.extra.label + '</text><text x="' + LX + '" y="' + (ey + 15) + '" style="font-size:var(--fs-sm, 12px);fill:var(--muted)">' + (p.extra.sub || p.extra.codes.length + ' codes') + '</text></g>'; H = Math.max(H, ey + 30); }
        var r = all.filter(function (x) { return x.id === cur; })[0];
        mount(root, '<div class="vac-bm"><div class="vac-chart">' + svgG(500, H, s, 'Body map: choose a region') + '</div><div aria-live="polite"><h4 class="vac-bm-h">' + (p.panelTitle ? p.panelTitle + ': ' : '') + r.label + '</h4><dl class="vac-terms code">' + r.codes.map(function (k) { return '<div><dt>' + k[0] + '</dt><dd>' + k[1] + '</dd></div>'; }).join('') + '</dl>' + (p.note ? '<p class="vac-note">' + p.note + '</p>' : '') + '</div></div>');
        root.querySelectorAll('.vac-bm-spot').forEach(function (g) { var go = function () { cur = g.dataset.id; draw(); var nx = root.querySelector('.vac-bm-spot[data-id="' + cur + '"]'); if (nx) nx.focus(); }; g.addEventListener('click', go); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });
      }
      draw(); return root;
    };
  })();

  /* ---------------------------------------------------------------------
     DF-11 TreeDiagram · v2 · Diagrams & flows
     First logged from gap fills, round 2. Layers, newest checked first:
       · gap fills, round 4: variant 'issue' (issue or driver tree, left to right, with how parts combine and hypothesis status)
           when p.variant === 'issue'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  (function () {
    var TONE = { ok: 'ok', warn: 'warn', mid: 'series-4', accent: 'accent' };
    /* ---------- DF-11 TreeDiagram ----------
       {variant:'org'|'decision', root:{title, sub?, tone?, edge?, vacant?, badge?, children?:[...]}, nodeW?, title?, label?} */
    V.TreeDiagram = layers([
    function (t, p) {
        var dec = p.variant === 'decision', NW = p.nodeW || (dec ? 176 : 168), NH = dec ? 62 : 58, GX = 22, GY = dec ? 70 : 54, s = '', n = 0, rows = [];
        function lay(node, depth) { node.d = depth; node.id = 'n' + (n++); if (!node.children || !node.children.length) { node.w = 1; return; } node.children.forEach(function (ch) { lay(ch, depth + 1); }); node.w = node.children.reduce(function (a, b) { return a + b.w; }, 0); }
        lay(p.root, 0);
        var maxD = 0;
        function place(node, x0) { node.x = x0 + node.w * (NW + GX) / 2; node.y = 10 + node.d * (NH + GY); maxD = Math.max(maxD, node.d); var cx = x0; (node.children || []).forEach(function (ch) { place(ch, cx); cx += ch.w * (NW + GX); }); }
        place(p.root, 0);
        var W = p.root.w * (NW + GX), H = 20 + (maxD + 1) * (NH + GY) - GY;
        function draw(node, parent, path) {
          var leaf = !node.children || !node.children.length, tone = node.tone ? c(TONE[node.tone] || node.tone) : null;
          if (parent) {
            var my = parent.y + NH + GY / 2;
            s += '<path d="M' + parent.x + ',' + (parent.y + NH) + ' V' + my + ' H' + node.x + ' V' + node.y + '" style="fill:none;stroke:var(--muted);stroke-width:1.5"/>';
            if (node.edge) s += '<g><rect x="' + (node.x - 22) + '" y="' + (my + 4) + '" width="44" height="18" rx="9" style="fill:var(--paper);stroke:var(--line)"/><text x="' + node.x + '" y="' + (my + 17) + '" text-anchor="middle" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:var(--ink)">' + esc(node.edge) + '</text></g>';
          }
          var x = node.x - NW / 2, cls = 'nd' + (node.vacant ? ' vac' : '') + (dec ? (leaf ? ' out' : ' q') : '');
          var fill = dec && leaf && tone ? tone : (dec && !leaf ? 'var(--panel)' : 'var(--paper)'), fc = dec && leaf && node.tone ? I.onFill(TONE[node.tone] || node.tone) : 'var(--ink)';
          var tl = I.wrapLines(node.title, Math.floor((NW - 18) / 7.2)).slice(0, 2);
          s += '<g class="' + cls + '" tabindex="0" aria-label="' + esc(path.concat([strip_b11(node.title)]).join(' → ') + (node.sub ? ', ' + strip_b11(node.sub) : '') + (node.vacant ? ', open role' : '')) + '"' + (node.tip ? ' data-tip="' + esc(node.tip) + '"' : '') + '><rect x="' + x + '" y="' + node.y + '" width="' + NW + '" height="' + NH + '" rx="' + (dec && !leaf ? 14 : 8) + '" style="fill:' + fill + ';stroke:' + (node.vacant ? 'var(--muted)' : (!dec && node.tone ? tone : 'var(--line)')) + ';stroke-width:' + (!dec && node.tone ? 2.5 : 1.5) + (node.vacant ? ';stroke-dasharray:5 4' : '') + '"/>' +
            (!dec && node.tone ? '<rect x="' + x + '" y="' + node.y + '" width="5" height="' + NH + '" rx="2" style="fill:' + tone + '"/>' : '') +
            tl.map(function (ln, i) { return '<text x="' + node.x + '" y="' + (node.sub ? node.y + 21 + i * 15 - (tl.length > 1 ? 6 : 0) : node.y + NH / 2 + 5 + (i - (tl.length - 1) / 2) * 15) + '" text-anchor="middle" style="font-size:var(--fs-md, 13px);font-weight:700;fill:' + fc + '">' + esc(ln) + '</text>'; }).join('') +
            (node.sub ? '<text x="' + node.x + '" y="' + (node.y + NH - 12) + '" text-anchor="middle" style="font-size:var(--fs-xs-plus, 11.5px);fill:' + (dec && leaf && node.tone ? fc : 'var(--muted)') + '">' + esc(node.sub) + '</text>' : '') + '</g>';
          rows.push([path.concat([strip_b11(node.title)]).join(' → '), strip_b11(node.sub || '')]);
          (node.children || []).forEach(function (ch) { draw(ch, node, path.concat([strip_b11(node.title) + (ch.edge ? ' [' + ch.edge + ']' : '')])); });
        }
        draw(p.root, null, []);
        var note = dec ? '<p class="vac-note">Rounded grey boxes are questions; coloured boxes are outcomes, each named in words. Follow the labelled lines.</p>' : (JSON.stringify(p.root).indexOf('"vacant":true') >= 0 ? '<p class="vac-note">Dashed boxes are open roles.</p>' : '');
        var r = mount(t, '<div class="vac-chart vac-tree">' + head_b11(p) + '<div class="vac-tree-sc"><svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || (dec ? 'Decision tree' : 'Org chart')) + '">' + s + '</svg></div>' + note + vd([dec ? 'Path' : 'Reporting line', dec ? 'Detail' : 'Role'], rows) + '</div>');
        I.wireTips(r); return r;
    },
    /* ---------- DF-11 TreeDiagram v2: variant 'issue' (issue tree or driver tree, left to right) ----------
       {variant:'issue', title?, caption?, root:{title, value?, op?:'+'|'×'|'−'|'or', status?:'supported'|'refuted'|'open'|'testing', note?, children?:[...]}, valueLabel?, source?}
       The question (or the top metric) on the left, its MECE parts to the right. op on a node says how its children combine; status marks a hypothesis in words. */
    { when: function (p) { return p.variant === 'issue'; },
      render: function (t, p) {
        var NW = p.nodeW || 210, NH = JSON.stringify(p.root).indexOf('"status"') >= 0 ? 62 : 52, GX = 56, GY = 12, n = 0, leaves = 0, maxD = 0, s = '', rows = [], ST = { supported: ['ok', '✓ Supported'], refuted: ['warn', '✕ Ruled out'], open: ['muted', '? Open'], testing: ['series-4', '• Testing'] };
        function lay(nd, d) { nd.d = d; maxD = Math.max(maxD, d); if (!nd.children || !nd.children.length) { nd.y = leaves * (NH + GY); leaves++; return; } nd.children.forEach(function (ch) { lay(ch, d + 1); }); nd.y = (nd.children[0].y + nd.children[nd.children.length - 1].y) / 2; }
        lay(p.root, 0);
        var W = (maxD + 1) * (NW + GX) - GX + 4, H = leaves * (NH + GY) - GY + 4, X = function (nd) { return 2 + nd.d * (NW + GX); };
        function draw(nd, path) {
          var x = X(nd), y = nd.y + 2, kids = nd.children || [];
          if (kids.length) {
            var jx = x + NW + GX / 2, ya = kids[0].y + 2 + NH / 2, yb = kids[kids.length - 1].y + 2 + NH / 2;
            s += '<path d="M' + (x + NW) + ' ' + (y + NH / 2) + ' H' + jx + ' M' + jx + ' ' + ya + ' V' + yb + '" style="fill:none;stroke:var(--muted);stroke-width:1.5"/>';
            kids.forEach(function (ch) { s += '<line x1="' + jx + '" x2="' + X(ch) + '" y1="' + (ch.y + 2 + NH / 2) + '" y2="' + (ch.y + 2 + NH / 2) + '" style="stroke:var(--muted);stroke-width:1.5"/>'; });
            if (nd.op) s += '<circle cx="' + jx + '" cy="' + (y + NH / 2) + '" r="10" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.5"/><text x="' + jx + '" y="' + (y + NH / 2 + 4) + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)">' + esc(nd.op) + '</text>';
          }
          var st = ST[nd.status], root = nd.d === 0, tl = I.wrapLines(nd.title, Math.floor((NW - (nd.value != null ? 70 : 20)) / 6.8)).slice(0, 2);
          s += '<g tabindex="0" aria-label="' + esc(path.concat([strip_g4(nd.title)]).join(' → ') + (nd.value != null ? ', ' + strip_g4(nd.value) : '') + (st ? ', ' + st[1].replace(/^[^ ]+ /, '') : '') + (nd.op && kids.length ? ', parts combine by ' + nd.op : '')) + '"' + (nd.note ? ' data-tip="' + esc('<b>' + strip_g4(nd.title) + '</b>' + nd.note) + '"' : '') + '>';
          s += '<rect x="' + x + '" y="' + y + '" width="' + NW + '" height="' + NH + '" rx="8" style="fill:' + (root ? 'var(--ink)' : 'var(--paper)') + ';stroke:' + (st ? c(st[0]) : root ? 'var(--ink)' : 'var(--line)') + ';stroke-width:' + (st ? 2 : 1.5) + (nd.status === 'open' ? ';stroke-dasharray:5 4' : '') + '"/>';
          tl.forEach(function (l, k) { s += '<text x="' + (x + 10) + '" y="' + (y + (st ? 18 : NH / 2 + 5 - (tl.length - 1) * 7.5) + k * 15) + '" style="font-size:var(--fs-md, 13px);font-weight:700;fill:' + (root ? 'var(--paper)' : 'var(--ink)') + '">' + esc(l) + '</text>'; });
          if (nd.value != null) s += '<text x="' + (x + NW - 10) + '" y="' + (y + NH / 2 + 5) + '" text-anchor="end" style="font-size:var(--fs-body, 15px);font-weight:800;fill:' + (root ? 'var(--paper)' : 'var(--ink)') + '">' + esc(nd.value) + '</text>';
          if (st) s += '<text x="' + (x + 10) + '" y="' + (y + NH - 9) + '" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:' + (nd.status === 'open' ? 'var(--muted)' : nd.status === 'testing' ? 'var(--ink)' : c(st[0])) + '">' + st[1] + '</text>';
          s += '</g>';
          rows.push([path.concat([strip_g4(nd.title)]).join(' → '), nd.value != null ? strip_g4(nd.value) : '', st ? st[1].replace(/^[^ ]+ /, '') : '', strip_g4(nd.note || '')]);
          kids.forEach(function (ch) { draw(ch, path.concat([strip_g4(nd.title)])); });
        }
        draw(p.root, []);
        var hasSt = JSON.stringify(p.root).indexOf('"status"') >= 0, hasOp = JSON.stringify(p.root).indexOf('"op"') >= 0;
        var leg = hasSt ? I.legend([{ text: 'Supported', color: 'ok', shape: 'sq' }, { text: 'Ruled out', color: 'warn', shape: 'sq' }, { text: 'Testing', color: 'series-4', shape: 'sq' }, { text: 'Open (dashed)', color: 'muted', shape: 'dash' }]) : '';
        var r0 = mount(t, '<div class="vac-chart vac-iss">' + head_g4(p) + '<div class="vac-tree-sc">' + svgOpen_g4(W, H, p.label || ('Issue tree: ' + strip_g4(p.root.title))) + s + '</svg></div>' + leg + foot_g4(p, hasOp ? 'Circles show how the parts combine into the box on their left (+ add up, × multiply).' : '') + viewData(['Branch', p.valueLabel || 'Value', 'Status', 'Note'], rows) + '</div>');
        I.wireTips(r0); return r0;
      } }
  ]);
  })();

  /* ---------------------------------------------------------------------
     DF-12 NetworkGraph · v2 · Diagrams & flows
     First logged from gap fills, round 2. Layers, newest checked first:
       · build 10, Growth Planning Asset Library: directed links, a value inside each node, flags on links nodes[].value (printed inside),…
           when p.links.some(function (l) { return l.kind || l.flag; }) || p.nodes.some(function (n) { return n.value != null; })
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.NetworkGraph = layers([
    /* ---------- DF-12 NetworkGraph ----------
       {nodes:[{id, label, group, size?}], links:[{source, target, weak?}], groups:[{id, name, color}], width?, height?, title?, label?, iterations?} — deterministic force layout; select a node to isolate its links */
    function (t, p) {
      var W = p.width || 1000, H = p.height || 520, N = p.nodes.map(function (d) { var o = {}; Object.keys(d).forEach(function (k) { o[k] = d[k]; }); return o; }), M = {}, G = {};
      p.groups.forEach(function (g, i) { G[g.id] = g; g._i = i; });
      N.forEach(function (d, i) { M[d.id] = d; var gi = G[d.group] ? G[d.group]._i : 0, ga = 2 * Math.PI * gi / p.groups.length, a = ga + i * 0.9; d.x = W / 2 + Math.cos(ga) * W * 0.22 + Math.cos(a) * 40; d.y = H / 2 + Math.sin(ga) * H * 0.22 + Math.sin(a) * 40; d.r = 7 + (d.size || 1) * 4; d.nb = []; });
      var Lk = p.links.map(function (l) { var a = M[l.source], b = M[l.target]; a.nb.push(b.id); b.nb.push(a.id); return { a: a, b: b, weak: l.weak }; });
      for (var it = 0; it < (p.iterations || 320); it++) {
        var k = 1 - it / (p.iterations || 320);
        for (var i = 0; i < N.length; i++) for (var j = i + 1; j < N.length; j++) { var A = N[i], B = N[j], dx = A.x - B.x, dy = A.y - B.y, d2 = dx * dx + dy * dy + 0.01, f = 7000 / d2; A.x += dx * f * k * 0.05; A.y += dy * f * k * 0.05; B.x -= dx * f * k * 0.05; B.y -= dy * f * k * 0.05; }
        Lk.forEach(function (l) { var dx = l.b.x - l.a.x, dy = l.b.y - l.a.y, d = Math.sqrt(dx * dx + dy * dy) || 1, f = (d - 165) * 0.02 * k; l.a.x += dx / d * f; l.a.y += dy / d * f; l.b.x -= dx / d * f; l.b.y -= dy / d * f; });
        N.forEach(function (d) { d.x += (W / 2 - d.x) * 0.004; d.y += (H / 2 - d.y) * 0.004; d.x = Math.max(d.r + 70, Math.min(W - d.r - 70, d.x)); d.y = Math.max(d.r + 6, Math.min(H - d.r - 22, d.y)); });
      }
      var s = '<g class="lk">' + Lk.map(function (l) { return '<line data-a="' + esc(l.a.id) + '" data-b="' + esc(l.b.id) + '" x1="' + l.a.x + '" y1="' + l.a.y + '" x2="' + l.b.x + '" y2="' + l.b.y + '" style="stroke:var(--muted);stroke-width:' + (l.weak ? 1.2 : 2) + (l.weak ? ';stroke-dasharray:4 4' : '') + '"/>'; }).join('') + '</g>';
      N.forEach(function (d) { var g = G[d.group] || {}; s += '<g class="nn" role="button" tabindex="0" aria-pressed="false" data-id="' + esc(d.id) + '" aria-label="' + esc(d.label + ', ' + (g.name || '') + ', ' + d.nb.length + ' connection' + (d.nb.length === 1 ? '' : 's')) + '"><circle cx="' + d.x + '" cy="' + d.y + '" r="' + d.r + '" style="fill:' + c(g.color || 'accent') + ';stroke:var(--paper);stroke-width:2"/><text x="' + d.x + '" y="' + (d.y + d.r + 13) + '" text-anchor="middle" class="lbl" style="font-size:var(--fs-sm, 12px);paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round">' + esc(d.label) + '</text></g>'; });
      var r = mount(t, '<div class="vac-chart vac-net">' + head_b11(p) + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Network graph') + '">' + s + '</svg>' + I.legend(p.groups.map(function (g) { return { text: g.name, color: g.color }; }).concat(Lk.some(function (l) { return l.weak; }) ? [{ text: 'Weak or informal link', color: 'muted', shape: 'dash' }] : [])) + '<p class="vac-note" aria-live="polite" data-out>Select a node to see only its connections.</p>' + vd(['Node', 'Group', 'Connected to'], N.map(function (d) { return [d.label, (G[d.group] || {}).name || '', d.nb.map(function (x) { return M[x].label; }).join(', ')]; })) + '</div>');
      var out = r.querySelector('[data-out]');
      function pick(gn) {
        var on = gn.getAttribute('aria-pressed') !== 'true', id = gn.dataset.id, nb = M[id].nb;
        r.querySelectorAll('.nn').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); x.classList.toggle('dim', on && x.dataset.id !== id && nb.indexOf(x.dataset.id) < 0); });
        r.querySelectorAll('.lk line').forEach(function (l) { l.classList.toggle('dim', on && l.dataset.a !== id && l.dataset.b !== id); l.classList.toggle('hi', on && (l.dataset.a === id || l.dataset.b === id)); });
        gn.setAttribute('aria-pressed', on);
        out.textContent = on ? M[id].label + ' connects to ' + nb.map(function (x) { return M[x].label; }).join(', ') + '. Select it again to show everything.' : 'Select a node to see only its connections.';
      }
      r.addEventListener('click', function (e) { var g = e.target.closest('.nn'); if (g) pick(g); });
      r.addEventListener('keydown', function (e) { var g = e.target.closest('.nn'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(g); } });
      return r;
    },
    /* ---------- DF-12 NetworkGraph v2: directed links, a value inside each node, flags on links ----------
       nodes[].value (printed inside), links[].kind:'depends'|'shared'|'weak', links[].flag (text, shown as a ! marker with a tooltip), positions?:{id:[x,y]} for a fixed layout */
    { when: function (p) { return p.links.some(function (l) { return l.kind || l.flag; }) || p.nodes.some(function (n) { return n.value != null; }); },
      render: function (t, p, older) {
        var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; });
        q.links = p.links.map(function (l) { return { source: l.source, target: l.target, weak: l.kind === 'shared' || l.kind === 'weak' || l.weak }; });
        var r = older(t, q), svg = r.querySelector('svg'), u = I.nid('ng'), NS = 'http://www.w3.org/2000/svg';
        var pos = {}; r.querySelectorAll('.nn').forEach(function (g) { var ci = g.querySelector('circle'); pos[g.dataset.id] = { x: +ci.getAttribute('cx'), y: +ci.getAttribute('cy'), r: +ci.getAttribute('r'), g: g }; });
        if (p.positions) { Object.keys(p.positions).forEach(function (id) { var P = pos[id]; if (!P) return; var xy = p.positions[id]; P.x = xy[0]; P.y = xy[1]; var ci = P.g.querySelector('circle'), tx = P.g.querySelector('text'); ci.setAttribute('cx', P.x); ci.setAttribute('cy', P.y); tx.setAttribute('x', P.x); tx.setAttribute('y', P.y + P.r + 13); }); }
        p.nodes.forEach(function (n) { if (n.labelPos !== 'above') return; var P = pos[n.id], tx = P.g.querySelector('text'); tx.setAttribute('y', P.y - P.r - 7); });
        var defs = document.createElementNS(NS, 'defs'); defs.innerHTML = '<marker id="' + u + 'a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--ink)"/></marker>'; svg.insertBefore(defs, svg.firstChild);
        var lines = r.querySelectorAll('.lk line');
        p.links.forEach(function (l, i) {
          var ln = lines[i], A = pos[l.source], B = pos[l.target], dx = B.x - A.x, dy = B.y - A.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
          ln.setAttribute('x1', A.x + dx / d * (A.r + 3)); ln.setAttribute('y1', A.y + dy / d * (A.r + 3)); ln.setAttribute('x2', B.x - dx / d * (B.r + 5)); ln.setAttribute('y2', B.y - dy / d * (B.r + 5));
          if (l.kind === 'depends') { ln.setAttribute('marker-end', 'url(#' + u + 'a)'); ln.style.stroke = 'var(--ink)'; ln.style.strokeWidth = 2; }
          if (l.flag) { var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'flag'); g.setAttribute('tabindex', '0'); g.setAttribute('data-tip', '<b>Flag</b>' + l.flag); g.setAttribute('aria-label', 'Flag: ' + strip_b12(l.flag)); var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2; g.innerHTML = '<circle cx="' + mx + '" cy="' + my + '" r="9" style="fill:var(--series-4);stroke:var(--paper);stroke-width:2"/><text x="' + mx + '" y="' + (my + 4) + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);font-weight:900;fill:#14283A">!</text>'; svg.appendChild(g); }
        });
        p.nodes.forEach(function (n) { if (n.value == null) return; var P = pos[n.id], col = (p.groups.filter(function (g) { return g.id === n.group; })[0] || {}).color || 'accent', tx = document.createElementNS(NS, 'text'); tx.setAttribute('x', P.x); tx.setAttribute('y', P.y + 4); tx.setAttribute('text-anchor', 'middle'); tx.setAttribute('style', 'font-size:' + (P.r > 15 ? 12 : 10.5) + 'px;font-weight:800;pointer-events:none;fill:' + I.onFill(col)); tx.textContent = n.value; P.g.appendChild(tx); P.g.setAttribute('aria-label', P.g.getAttribute('aria-label') + ', ' + (p.valueLabel || 'value') + ' ' + n.value); });
        var leg = r.querySelector('.vac-legend'), items = p.groups.map(function (g) { return { text: g.name, color: g.color }; });
        if (p.links.some(function (l) { return l.kind === 'depends'; })) items.push({ text: 'Depends on (arrow points to the prerequisite)', color: 'ink', shape: 'line' });
        if (p.links.some(function (l) { return l.kind === 'shared'; })) items.push({ text: 'Shared work', color: 'muted', shape: 'dash' });
        if (p.links.some(function (l) { return l.kind === 'weak' || l.weak; })) items.push({ text: 'Weak or informal link', color: 'muted', shape: 'dash' });
        if (p.links.some(function (l) { return l.flag; })) items.push({ text: '! flag: hover or focus for why', color: 'series-4' });
        if (leg) leg.outerHTML = I.legend(items);
        I.wireTips(r); return r;
      } }
  ]);

  /* ---------------------------------------------------------------------
     DF-13 Swimlane · v2 · Diagrams & flows
     First logged from gap fills, round 2. v2 (gap fills, round 4): steps[].time (shown under the box), steps[].late (warn outline, named), links[].wait (the hand-off wait), sla:{after:col, label} (a deadline line).
     --------------------------------------------------------------------- */
  /* ---------- DF-13 Swimlane ----------
     {lanes:[{id, name, sub?}], phases?:[label], cols?:n, steps:[{id, lane, col, text, kind?:'task'|'decision'|'start'|'end', tone?}], links:[{from, to, label?}], width?, title?, label?} */
  V.Swimlane = function (t, p) {
    var nc = p.phases ? p.phases.length : (p.cols || Math.max.apply(null, p.steps.map(function (s) { return s.col; })) + 1);
    var W = p.width || 1180, LW = 150, TH = p.phases ? 30 : 6, RH = 96, CW = (W - LW) / nc, H = TH + p.lanes.length * RH + 2, BW = Math.min(150, CW - 34), BH = 50, S = {}, LI = {}, u = I.nid('sl'), s = '';
    p.lanes.forEach(function (l, i) { LI[l.id] = i; });
    s += '<defs><marker id="' + u + 'a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--muted)"/></marker></defs>';
    p.lanes.forEach(function (l, i) { var y = TH + i * RH; s += '<rect x="0" y="' + y + '" width="' + W + '" height="' + RH + '" style="fill:' + (i % 2 ? 'var(--paper)' : 'var(--panel)') + ';opacity:' + (i % 2 ? 1 : .55) + '"/><line x1="0" x2="' + W + '" y1="' + y + '" y2="' + y + '" style="stroke:var(--line)"/><text x="14" y="' + (y + RH / 2 - (l.sub ? 3 : -4)) + '" class="lbl" style="font-size:var(--fs-md-plus, 13.5px);font-weight:800">' + esc(l.name) + '</text>' + (l.sub ? '<text x="14" y="' + (y + RH / 2 + 14) + '" class="lbl2">' + esc(l.sub) + '</text>' : ''); });
    s += '<line x1="' + LW + '" x2="' + LW + '" y1="' + TH + '" y2="' + H + '" style="stroke:var(--line);stroke-width:1.5"/>';
    if (p.phases) p.phases.forEach(function (ph, i) { s += '<text x="' + (LW + CW * i + CW / 2) + '" y="18" text-anchor="middle" class="ax" style="font-size:var(--fs-xs-plus, 11.5px);font-weight:700;text-transform:uppercase;letter-spacing:.05em">' + esc(ph) + '</text>' + (i ? '<line x1="' + (LW + CW * i) + '" x2="' + (LW + CW * i) + '" y1="' + TH + '" y2="' + H + '" style="stroke:var(--line);stroke-dasharray:3 4"/>' : ''); });
    p.steps.forEach(function (st) { S[st.id] = { x: LW + CW * st.col + CW / 2, y: TH + LI[st.lane] * RH + RH / 2, st: st }; });
    var paths = '';
    p.links.forEach(function (lk) {
      var a = S[lk.from], b = S[lk.to], d, lx, ly, ha = a.st.kind === 'decision' ? BW / 2 + 6 : BW / 2, hb = b.st.kind === 'decision' ? BW / 2 + 6 : BW / 2;
      if (Math.abs(a.y - b.y) < 1) { d = 'M' + (a.x + (b.x > a.x ? ha : -ha)) + ',' + a.y + ' H' + (b.x + (b.x > a.x ? -hb : hb)); lx = (a.x + b.x) / 2; ly = a.y - 8; }
      else if (Math.abs(a.x - b.x) < 1) { var dn = b.y > a.y; d = 'M' + a.x + ',' + (a.y + (dn ? BH / 2 : -BH / 2)) + ' V' + (b.y + (dn ? -BH / 2 : BH / 2)); lx = a.x + 8; ly = (a.y + b.y) / 2 + 4; }
      else { var dn2 = b.y > a.y; d = 'M' + a.x + ',' + (a.y + (dn2 ? BH / 2 : -BH / 2)) + ' V' + b.y + ' H' + (b.x + (b.x > a.x ? -hb : hb)); lx = b.x + (b.x > a.x ? -hb - 12 : hb + 12); ly = b.y - 7; lk._end = b.x > a.x ? 'end' : 'start'; }
      paths += '<path d="' + d + '" marker-end="url(#' + u + 'a)" style="fill:none;stroke:var(--muted);stroke-width:1.6' + (lk.wait ? ';stroke-dasharray:5 4' : '') + '"/>';
      if (lk.wait && !lk.label) lk.label = 'waits ' + lk.wait;
      if (lk.label) paths += '<text x="' + lx + '" y="' + ly + '" ' + (Math.abs(a.y - b.y) < 1 ? 'text-anchor="middle" ' : lk._end ? 'text-anchor="' + lk._end + '" ' : '') + 'style="font-size:var(--fs-xs, 11px);font-weight:800;fill:var(--ink);paint-order:stroke;stroke:var(--paper);stroke-width:4px">' + esc(lk.label) + '</text>';
    });
    var boxes = '';
    p.steps.forEach(function (st) {
      var q = S[st.id], k = st.kind || 'task', tone = st.tone ? c(st.tone) : null, lines = I.wrapLines(st.text, k === 'decision' ? 16 : 20).slice(0, 3), lab = p.lanes[LI[st.lane]].name + ': ' + strip_b11(st.text) + (k === 'decision' ? ' (decision)' : k === 'start' ? ' (start)' : k === 'end' ? ' (end)' : '');
      var shape = k === 'decision' ? '<polygon points="' + q.x + ',' + (q.y - BH / 2 - 6) + ' ' + (q.x + BW / 2 + 6) + ',' + q.y + ' ' + q.x + ',' + (q.y + BH / 2 + 6) + ' ' + (q.x - BW / 2 - 6) + ',' + q.y + '" style="fill:var(--paper);stroke:var(--series-4,var(--accent));stroke-width:2"/>'
        : '<rect x="' + (q.x - BW / 2) + '" y="' + (q.y - BH / 2) + '" width="' + BW + '" height="' + BH + '" rx="' + (k === 'start' || k === 'end' ? BH / 2 : 7) + '" style="fill:' + (k === 'end' && tone ? tone : 'var(--paper)') + ';stroke:' + (tone || 'var(--line)') + ';stroke-width:' + (tone ? 2 : 1.5) + '"/>';
      var fc = k === 'end' && st.tone ? I.onFill(st.tone) : 'var(--ink)';
      if (st.late) { shape = shape.replace(/stroke:[^;"]+;stroke-width:[\d.]+/, 'stroke:var(--warn);stroke-width:2.5'); lab += ', late'; }
      if (st.time) lab += ', takes ' + st.time;
      var extra = (st.time ? '<text x="' + q.x + '" y="' + (q.y + BH / 2 + (k === 'decision' ? 20 : 15)) + '" text-anchor="middle" style="font-size:var(--fs-xs, 11px);font-weight:700;fill:var(--muted)">' + esc(st.time) + '</text>' : '') + (st.late ? '<text x="' + (q.x + BW / 2) + '" y="' + (q.y - BH / 2 - 5) + '" text-anchor="end" style="font-size:var(--fs-2xs, 10.5px);font-weight:800;letter-spacing:.05em;fill:var(--warn)">LATE</text>' : '');
      boxes += '<g class="st" tabindex="0" aria-label="' + esc(lab) + '">' + shape + extra + lines.map(function (ln, i) { return '<text x="' + q.x + '" y="' + (q.y + 4 + (i - (lines.length - 1) / 2) * 13.5) + '" text-anchor="middle" style="font-size:' + (k === 'decision' ? 11.5 : 12.5) + 'px;font-weight:' + (k === 'decision' ? 700 : 600) + ';fill:' + fc + '">' + esc(ln) + '</text>'; }).join('') + '</g>';
    });
    if (p.sla) { var slx = LW + CW * (p.sla.after + 1); boxes += '<line x1="' + slx + '" x2="' + slx + '" y1="' + TH + '" y2="' + H + '" style="stroke:var(--warn);stroke-width:2;stroke-dasharray:6 4"/><text x="' + (slx - 6) + '" y="' + (TH + 14) + '" text-anchor="end" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:var(--warn);paint-order:stroke;stroke:var(--paper);stroke-width:4px">' + esc(p.sla.label || 'Deadline') + ' →|</text>'; }
    var order = p.steps.slice().sort(function (a, b) { return a.col - b.col || LI[a.lane] - LI[b.lane]; });
    return mount(t, '<div class="vac-chart vac-swim">' + head_g4(p) + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Swimlane process') + '">' + s + paths + boxes + '</svg><p class="vac-note">Rows are who does the work; columns run left to right in time. Diamonds are decisions; pills are start and end points.</p>' + vd(['Step', 'Who', 'What', 'Leads to'], order.map(function (st, i) { return [String(i + 1), p.lanes[LI[st.lane]].name, strip_b11(st.text), p.links.filter(function (l) { return l.from === st.id; }).map(function (l) { return strip_b11(S[l.to].st.text) + (l.label ? ' (' + l.label + ')' : ''); }).join('; ')]; })) + '</div>');
  };

  /* ---------------------------------------------------------------------
     DF-14 SequenceDiagram · v1 · Diagrams & flows
     First logged from gap fills, round 4.
     --------------------------------------------------------------------- */
  /* ---------- DF-14 SequenceDiagram ----------
     {title, caption?, actors:[{id, name, sub?, color?}], steps:[{from, to, text, kind?:'call'|'return'|'async'|'note', over?:[ids] (note), time?, detail?, status?:'fail'|'ok'}],
      groups?:[{from:stepIndex, to:stepIndex, kind:'loop'|'alt'|'opt', label}], width?, source?, note?, label?} — a self-call is a step whose from and to are the same actor */
  V.SequenceDiagram = function (t, p) {
    var W = p.width || 1100, GUT = p.steps.some(function (s) { return s.time; }) ? 78 : 12, n = p.actors.length, CW = (W - GUT - 8) / n, BW = Math.min(180, CW - 24), BH = 50, A = {}, u = I.nid('sq'), s = '', rows = [];
    p.actors.forEach(function (a, i) { A[a.id] = { x: GUT + CW * i + CW / 2, a: a, i: i }; });
    var y = BH + 34, ys = [];
    var lay = p.steps.map(function (st) {
      var a = A[st.from], b = A[st.to || st.from], k = st.kind || 'call', span, lines;
      if (k === 'note') { var ov = (st.over || [st.from]).map(function (id) { return A[id].x; }); span = Math.max.apply(null, ov) - Math.min.apply(null, ov) + BW; lines = I.wrapLines(st.text, Math.floor((span - 20) / 6.6)); }
      else if (a === b) { lines = I.wrapLines(st.text, Math.floor((CW / 2 - 30) / 6.8)); }
      else { span = Math.abs(b.x - a.x) - 40; lines = I.wrapLines(st.text, Math.floor(span / 6.9)); }
      var h = k === 'note' ? 18 + lines.length * 15 : a === b ? Math.max(40, 16 + lines.length * 15) : 26 + lines.length * 15;
      var o = { st: st, a: a, b: b, k: k, lines: lines, y0: y, h: h }; y += h + 10; return o;
    });
    var H = y + 26;
    (p.groups || []).forEach(function (g) {
      var a = lay[g.from], b = lay[g.to], gy0 = a.y0 - 6, gy1 = b.y0 + b.h + 4, tag = (g.kind || 'loop').toUpperCase();
      s += '<rect x="' + (GUT - 6) + '" y="' + gy0 + '" width="' + (W - GUT) + '" height="' + (gy1 - gy0) + '" rx="8" style="fill:color-mix(in srgb,var(--panel) 60%,transparent);stroke:var(--line);stroke-width:1.5"/>';
      var tw = tw_g4(tag + ' · ' + g.label, 11) + 18;
      s += '<rect x="' + (GUT - 6) + '" y="' + gy0 + '" width="' + tw + '" height="20" rx="8" style="fill:var(--ink)"/><text x="' + (GUT + 3) + '" y="' + (gy0 + 14) + '" style="font-size:var(--fs-xs, 11px);font-weight:800;letter-spacing:.04em;fill:var(--paper)">' + tag + ' · ' + esc(g.label) + '</text>';
      lay[g.from].tagged = true;
    });
    p.actors.forEach(function (a) { var X = A[a.id].x; s += '<line x1="' + X + '" x2="' + X + '" y1="' + (BH + 8) + '" y2="' + (H - 8) + '" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 4"/>'; });
    p.actors.forEach(function (a) { var X = A[a.id].x, col = c(a.color || 'accent'); s += '<g><rect x="' + (X - BW / 2) + '" y="4" width="' + BW + '" height="' + BH + '" rx="8" style="fill:var(--paper);stroke:' + col + ';stroke-width:2"/><rect x="' + (X - BW / 2) + '" y="4" width="' + BW + '" height="5" rx="2" style="fill:' + col + '"/><text x="' + X + '" y="' + (a.sub ? 29 : 35) + '" text-anchor="middle" style="font-size:var(--fs-md, 13px);font-weight:800;fill:var(--ink)">' + esc(a.name) + '</text>' + (a.sub ? '<text x="' + X + '" y="45" text-anchor="middle" class="lbl2">' + esc(a.sub) + '</text>' : '') + '</g>'; });
    s += '<defs>' + marker_g4(u + 'f', 'var(--ink)') + marker_g4(u + 'o', 'var(--ink)', true) + marker_g4(u + 'w', 'var(--warn)') + '</defs>';
    var num = 0;
    lay.forEach(function (o) {
      var st = o.st, k = o.k, fail = st.status === 'fail', col = fail ? 'var(--warn)' : 'var(--ink)', yy = o.y0 + (o.tagged ? 8 : 0), g = '', lab = '';
      if (k === 'note') {
        var ov = (st.over || [st.from]).map(function (id) { return A[id].x; }), nx0 = Math.min.apply(null, ov) - BW / 2, nx1 = Math.max.apply(null, ov) + BW / 2, nf = fill_g4('series-4', 22);
        g += '<rect x="' + nx0 + '" y="' + yy + '" width="' + (nx1 - nx0) + '" height="' + o.h + '" rx="6" style="fill:' + nf.fill + ';stroke:var(--series-4);stroke-width:1.2"/>' + o.lines.map(function (l, i) { return '<text x="' + (nx0 + 10) + '" y="' + (yy + 17 + i * 15) + '" style="font-size:var(--fs-sm, 12px);fill:' + nf.text + '">' + esc(l) + '</text>'; }).join('');
        lab = 'Note: ' + strip_g4(st.text); rows.push(['', 'Note', '', strip_g4(st.text) + (st.detail ? ' — ' + strip_g4(st.detail) : '')]);
      } else {
        num++;
        var ax = o.a.x, bx = o.b.x, ly = yy + o.h - 10, dash = k === 'return' ? ' stroke-dasharray="6 4"' : '', mk = fail ? u + 'w' : (k === 'call' ? u + 'f' : u + 'o');
        if (o.a === o.b) {
          g += '<path d="M' + ax + ' ' + (yy + 6) + ' h34 v' + (o.h - 16) + ' h-30" marker-end="url(#' + mk + ')" style="fill:none;stroke:' + col + ';stroke-width:1.8"' + dash + '/>';
          o.lines.forEach(function (l, i) { g += halo(ax + 44, yy + 16 + i * 15, esc(l), 'font-size:var(--fs-sm, 12px);fill:' + (fail ? 'var(--warn)' : 'var(--ink)')); });
        } else {
          var dir = bx > ax ? 1 : -1;
          g += '<line x1="' + (ax + dir * 4) + '" x2="' + (bx - dir * 6) + '" y1="' + ly + '" y2="' + ly + '" marker-end="url(#' + mk + ')" style="stroke:' + col + ';stroke-width:1.8"' + dash + '/>';
          var cx = (ax + bx) / 2;
          o.lines.forEach(function (l, i) { g += '<text x="' + cx + '" y="' + (ly - 8 - (o.lines.length - 1 - i) * 15) + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);fill:' + (fail ? 'var(--warn)' : 'var(--ink)') + ';font-weight:' + (k === 'return' ? 400 : 600) + '">' + esc(l) + '</text>'; });
        }
        var nx = ax + (o.a === o.b ? -16 : (bx > ax ? 16 : -16));
        g += '<circle cx="' + nx + '" cy="' + (o.a === o.b ? yy + 6 : ly) + '" r="9" style="fill:' + (fail ? 'var(--warn)' : 'var(--paper)') + ';stroke:' + col + ';stroke-width:1.5"/><text x="' + nx + '" y="' + ((o.a === o.b ? yy + 6 : ly) + 4) + '" text-anchor="middle" style="font-size:var(--fs-2xs, 10.5px);font-weight:800;fill:' + (fail ? I.onFill('warn') : 'var(--ink)') + '">' + num + '</text>';
        if (fail) g += '<text x="' + ((ax + bx) / 2 + (o.a === o.b ? 60 : 0)) + '" y="' + (ly + 15) + '" text-anchor="middle" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:var(--warn)">✕ Fails here</text>';
        lab = 'Step ' + num + ': ' + o.a.a.name + (o.a === o.b ? ' (to itself)' : ' to ' + o.b.a.name) + ': ' + strip_g4(st.text) + (k === 'return' ? ' (reply)' : k === 'async' ? ' (no wait for reply)' : '') + (fail ? ', fails' : '');
        rows.push([String(num), o.a.a.name, o.a === o.b ? o.a.a.name : o.b.a.name, strip_g4(st.text) + (k === 'return' ? ' (reply)' : k === 'async' ? ' (async)' : '') + (fail ? ' — fails' : '') + (st.detail ? ' — ' + strip_g4(st.detail) : '')]);
      }
      if (st.time) g += '<text x="' + (GUT - 14) + '" y="' + (yy + o.h - 6) + '" text-anchor="end" class="ax" style="font-weight:700">' + esc(st.time) + '</text>';
      s += '<g class="vac-seq-st" tabindex="0" aria-label="' + esc(lab) + '"' + (st.detail ? ' data-tip="' + esc('<b>' + (k === 'note' ? 'Note' : 'Step ' + num) + '</b>' + st.detail) + '"' : '') + '>' + g + '</g>';
    });
    var leg = I.legend([{ text: 'Request (waits for a reply)', color: 'ink', shape: 'line' }, { text: 'Reply', color: 'ink', shape: 'dash' }].concat(p.steps.some(function (x) { return x.kind === 'async'; }) ? [{ text: 'Message with open arrow: sent without waiting', color: 'ink', shape: 'line' }] : []).concat(p.steps.some(function (x) { return x.status === 'fail'; }) ? [{ text: 'Fails (✕ marked)', color: 'warn', shape: 'line' }] : []).concat(p.steps.some(function (x) { return x.kind === 'note'; }) ? [{ text: 'Note', color: 'series-4', shape: 'sq' }] : []));
    var r = mount(t, '<div class="vac-chart vac-seq">' + head_g4(p) + svgOpen_g4(W, H, p.label || ('Sequence diagram: ' + rows.filter(function (x) { return x[0]; }).map(function (x) { return x[0] + '. ' + x[1] + ' to ' + x[2] + ': ' + x[3]; }).join('; '))) + s + '</svg>' + leg + foot_g4(p, 'Time runs down the page. Each column is one system or person; numbered arrows are the messages between them.') + viewData(['Step', 'From', 'To', 'Message'], rows) + '</div>');
    I.wireTips(r); return r;
  };

  /* ---------------------------------------------------------------------
     DF-15 ValueStreamMap · v1 · Diagrams & flows
     First logged from gap fills, round 4.
     --------------------------------------------------------------------- */
  /* ---------- DF-15 ValueStreamMap ----------
     {title, caption?, unit?:'days', steps:[{name, owner?, work, wait? (queue time before this step), ca? (% complete and accurate), issues?:[text], detail?}],
      decimals?, width?, source?, note?, label?} — the timeline ladder underneath splits lead time into waiting (high rungs) and work (low rungs) */
  V.ValueStreamMap = function (t, p) {
    var U = p.unit || 'days', ab = { days: 'd', hours: 'h', minutes: 'min', weeks: 'wk' }[U] || U, F = function (v) { return fmt(v, { decimals: v % 1 ? (p.decimals || 1) : 0 }) + ' ' + ab; };
    var S = p.steps, n = S.length, W = p.width || 1100, WW = 66, BWd = Math.min(178, (W - 16 - n * WW - 150) / n), BW = Math.max(110, BWd), s = '';
    var tw = S.reduce(function (a, x) { return a + (x.wait || 0); }, 0), tk = S.reduce(function (a, x) { return a + x.work; }, 0), lead = tw + tk, eff = lead ? 100 * tk / lead : 0;
    var worstI = -1, worst = 0; S.forEach(function (x, i) { if ((x.wait || 0) > worst) { worst = x.wait; worstI = i; } });
    var hasIss = S.some(function (x) { return x.issues && x.issues.length; }), BY = 26, BH = 112, IY = BY + BH + 12, ICH = Math.floor((BW - 26) / 6.3), IH = hasIss ? Math.max.apply(null, S.map(function (x) { return (x.issues || []).reduce(function (a, is) { return a + Math.min(3, I.wrapLines(is, ICH).length) * 14 + 12; }, 0); })) : 0, LY = IY + IH + 30, HI = LY, LO = LY + 34, H = Math.max(LO + 46, BY + 286);
    var x = 8, slots = [];
    S.forEach(function (st, i) { slots.push({ wx: x, bx: x + WW }); x += WW + BW; });
    var sumX = x + 18, SW = W - sumX;
    var ladder = 'M' + slots[0].wx + ' ' + HI;
    S.forEach(function (st, i) {
      var sl = slots[i], wv = st.wait || 0, big = i === worstI && worst > 0, tri = big ? fill_g4('warn', 100) : { fill: 'var(--panel)' };
      var cx = sl.wx + WW / 2, ty = BY + 40;
      s += '<g tabindex="0" data-tip="' + esc('<b>Waiting before ' + strip_g4(st.name) + '</b>' + F(wv) + (big ? ' · the longest wait in the stream' : '')) + '" aria-label="' + esc('Wait before ' + strip_g4(st.name) + ': ' + F(wv) + (big ? ', the longest wait' : '')) + '"><polygon points="' + cx + ',' + (ty - 22) + ' ' + (cx + 22) + ',' + (ty + 16) + ' ' + (cx - 22) + ',' + (ty + 16) + '" style="fill:' + tri.fill + ';stroke:' + (big ? 'var(--warn)' : 'var(--muted)') + ';stroke-width:1.5"/><text x="' + cx + '" y="' + (ty + 10) + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);font-weight:900;fill:' + (big ? tri.text : 'var(--ink)') + '">' + (big ? '!' : 'I') + '</text>' + '<text x="' + cx + '" y="' + (ty + 36) + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:' + (big ? 'var(--warn)' : 'var(--ink)') + '">' + F(wv) + '</text><text x="' + cx + '" y="' + (ty + 50) + '" text-anchor="middle" class="lbl2">' + (big ? 'longest wait' : 'waiting') + '</text></g>';
      s += '<line x1="' + (sl.wx + 4) + '" x2="' + (sl.bx - 2) + '" y1="' + (BY + BH / 2) + '" y2="' + (BY + BH / 2) + '" style="stroke:var(--line);stroke-width:1.5"/>';
      var tl = I.wrapLines(st.name, Math.floor((BW - 20) / 7.4)).slice(0, 2), body = '';
      body += '<rect x="' + sl.bx + '" y="' + BY + '" width="' + BW + '" height="' + BH + '" rx="8" style="fill:var(--paper);stroke:var(--accent);stroke-width:2"/>';
      tl.forEach(function (l, k) { body += '<text x="' + (sl.bx + 10) + '" y="' + (BY + 20 + k * 15) + '" style="font-size:var(--fs-md, 13px);font-weight:800;fill:var(--ink)">' + esc(l) + '</text>'; });
      if (st.owner) body += '<text x="' + (sl.bx + 10) + '" y="' + (BY + 20 + tl.length * 15) + '" class="lbl2">' + esc(st.owner) + '</text>';
      body += '<line x1="' + sl.bx + '" x2="' + (sl.bx + BW) + '" y1="' + (BY + 66) + '" y2="' + (BY + 66) + '" style="stroke:var(--line)"/>';
      body += '<text x="' + (sl.bx + 10) + '" y="' + (BY + 84) + '" class="lbl2">Work time</text><text x="' + (sl.bx + BW - 10) + '" y="' + (BY + 84) + '" text-anchor="end" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)">' + F(st.work) + '</text>';
      if (st.ca != null) body += '<text x="' + (sl.bx + 10) + '" y="' + (BY + 101) + '" class="lbl2">First pass</text><text x="' + (sl.bx + BW - 10) + '" y="' + (BY + 101) + '" text-anchor="end" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:' + (st.ca < (p.caFloor || 80) ? 'var(--warn)' : 'var(--ink)') + '">' + st.ca + '%' + (st.ca < (p.caFloor || 80) ? ' ▼' : '') + '</text>';
      s += '<g tabindex="0" aria-label="' + esc('Step ' + (i + 1) + ': ' + strip_g4(st.name) + (st.owner ? ', ' + strip_g4(st.owner) : '') + ', work ' + F(st.work) + (st.ca != null ? ', ' + st.ca + '% done right first time' : '') + (st.issues ? ', issues: ' + st.issues.map(strip_g4).join('; ') : '')) + '"' + (st.detail ? ' data-tip="' + esc('<b>' + strip_g4(st.name) + '</b>' + st.detail) + '"' : '') + '>' + body + '</g>';
      var iy = IY; (st.issues || []).forEach(function (is) {
        var all = I.wrapLines(is, ICH), lines = all.slice(0, 3), wf = fill_g4('warn', 18), cut = all.length > 3;
        if (cut) lines[2] = lines[2] + '…';
        s += '<g' + (cut ? ' tabindex="0" data-tip="' + esc('<b>Issue</b>' + is) + '"' : '') + '><rect x="' + sl.bx + '" y="' + iy + '" width="' + BW + '" height="' + (lines.length * 14 + 8) + '" rx="6" style="fill:' + wf.fill + '"/><text x="' + (sl.bx + 8) + '" y="' + (iy + 15) + '" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:var(--warn)">!</text>' + lines.map(function (l, j) { return '<text x="' + (sl.bx + 18) + '" y="' + (iy + 15 + j * 14) + '" style="font-size:var(--fs-xs, 11px);fill:' + wf.text + '">' + esc(l) + '</text>'; }).join('') + '</g>';
        iy += lines.length * 14 + 12;
      });
      ladder += ' H' + sl.bx + ' V' + LO + ' H' + (sl.bx + BW) + (i < n - 1 ? ' V' + HI : '');
      s += '<text x="' + (sl.wx + WW / 2) + '" y="' + (HI - 7) + '" text-anchor="middle" style="font-size:var(--fs-xs, 11px);font-weight:700;fill:' + (i === worstI ? 'var(--warn)' : 'var(--muted)') + '">' + F(wv) + '</text>';
      s += '<text x="' + (sl.bx + BW / 2) + '" y="' + (LO + 16) + '" text-anchor="middle" style="font-size:var(--fs-xs, 11px);font-weight:700;fill:var(--accent)">' + F(st.work) + '</text>';
    });
    s += '<path d="' + ladder + '" style="fill:none;stroke:var(--ink);stroke-width:2"/>';
    s += '<text x="8" y="' + (HI - 22) + '" class="lbl2">Timeline: waiting on the high rungs, work on the low ones</text>';
    var sy = BY;
    s += '<rect x="' + sumX + '" y="' + sy + '" width="' + SW + '" height="' + (H - sy - 8) + '" rx="10" style="fill:var(--panel)"/>';
    [['Lead time', F(lead), 'var(--ink)'], ['Work time', F(tk), 'var(--accent)'], ['Waiting', F(tw), 'var(--muted)'], ['Flow efficiency', Math.round(eff) + '%', 'var(--ink)']].forEach(function (k, i) { var yy = sy + 30 + i * 52; s += '<text x="' + (sumX + 14) + '" y="' + yy + '" class="lbl2">' + k[0] + '</text><text x="' + (sumX + 14) + '" y="' + (yy + 22) + '" style="font-size:var(--fs-2xl, 22px);font-weight:800;fill:' + k[2] + '">' + k[1] + '</text>'; });
    var bw = SW - 28, by = H - 36; s += '<rect x="' + (sumX + 14) + '" y="' + by + '" width="' + bw + '" height="10" rx="4" style="fill:var(--line)"/><rect x="' + (sumX + 14) + '" y="' + by + '" width="' + Math.max(3, bw * eff / 100) + '" height="10" rx="4" style="fill:var(--accent)"/><text x="' + (sumX + 14) + '" y="' + (by + 24) + '" class="lbl2">work share of lead time</text>';
    var rows = S.map(function (st, i) { return [String(i + 1), strip_g4(st.name), strip_g4(st.owner || ''), F(st.wait || 0), F(st.work), st.ca != null ? st.ca + '%' : '—', (st.issues || []).map(strip_g4).join('; ')]; });
    rows.push(['', 'Total', '', F(tw), F(tk), '', 'Lead time ' + F(lead) + ', flow efficiency ' + Math.round(eff) + '%']);
    var r = mount(t, '<div class="vac-chart vac-vsm">' + head_g4(p) + svgOpen_g4(W, H, p.label || ('Value stream: lead time ' + F(lead) + ', of which work ' + F(tk) + ' (' + Math.round(eff) + '% flow efficiency). ' + S.map(function (st) { return 'wait ' + F(st.wait || 0) + ', then ' + strip_g4(st.name) + ' ' + F(st.work); }).join('; '))) + s + '</svg>' + I.legend([{ text: 'Process step (work time, first pass)', color: 'accent', shape: 'sq' }, { text: 'Queue before a step (waiting time)', color: 'muted' }, { text: 'Longest wait', color: 'warn' }].concat(hasIss ? [{ text: 'Known issue', color: 'warn-soft', shape: 'sq' }] : [])) + foot_g4(p, 'Flow efficiency = work time ÷ lead time. First pass = share done right the first time; below ' + (p.caFloor || 80) + '% is marked ▼.') + viewData(['#', 'Step', 'Owner', 'Wait before', 'Work', 'Right first time', 'Issues'], rows) + '</div>');
    I.wireTips(r); return r;
  };

  /* ---------------------------------------------------------------------
     DF-16 StateFlow · v1 · Diagrams & flows
     First logged from gap fills, round 4.
     --------------------------------------------------------------------- */
  /* ---------- DF-16 StateFlow ----------
     {title, caption?, states:[{id, name, col, row?, n?, sub?, kind?:'start'|'good'|'bad'|'wait'}], transitions:[{from, to, n, label?}], unit?:'members',
      width?, colW?, source?, note?, label?} — every state a record can be in, how many sit there, and where they go next; select a state to isolate its paths */
  V.StateFlow = function (t, p) {
    var S = {}, cols = 0, rowsN = 0;
    p.states.forEach(function (st) { S[st.id] = st; st.row = st.row || 0; cols = Math.max(cols, st.col + 1); rowsN = Math.max(rowsN, st.row + 1); st.out = []; st.inn = []; });
    p.transitions.forEach(function (tr) { S[tr.from].out.push(tr); S[tr.to].inn.push(tr); });
    p.transitions.forEach(function (tr) { var tot = S[tr.from].out.reduce(function (a, x) { return a + (x.n || 0); }, 0); tr.pct = tot ? 100 * tr.n / tot : 0; });
    var W = p.width || 1100, NW = 156, NH = 64, PADX = 10, CW = (W - 2 * PADX - NW) / Math.max(1, cols - 1), RH = 132, T = 14, back = p.transitions.some(function (tr) { return S[tr.to].col <= S[tr.from].col && tr.to !== tr.from && S[tr.to].row === S[tr.from].row; }), H = T + rowsN * RH - (RH - NH) + (back ? 70 : 20);
    var maxN = Math.max.apply(null, p.transitions.map(function (x) { return x.n || 0; })) || 1, F = function (v) { return fmt(v); }, U = p.unit ? ' ' + p.unit : '';
    function X(st) { return PADX + st.col * CW; } function Y(st) { return T + st.row * RH; }
    function occupied(row, c0, c1) { return p.states.some(function (st) { return st.row === row && st.col > c0 && st.col < c1; }); }
    var u = I.nid('sf'), edges = '', labels = '', nodes = '', chans = {};
    p.transitions.forEach(function (tr, i) {
      var a = S[tr.from], b = S[tr.to], sw = 1.5 + 7 * (tr.n || 0) / maxN, d, lx, ly, ax = X(a), ay = Y(a), bx = X(b), by = Y(b);
      if (b.col > a.col) {
        if (a.row === b.row && occupied(a.row, a.col, b.col)) { var top = ay - 26; d = 'M' + (ax + NW / 2) + ' ' + ay + ' C' + (ax + NW / 2) + ' ' + top + ' ' + (bx + NW / 2) + ' ' + top + ' ' + (bx + NW / 2) + ' ' + (by - 3); lx = (ax + bx + NW) / 2; ly = top + 4; }
        else if (b.col - a.col > 1 && a.row !== b.row) { var ck = 'c' + Math.min(a.row, b.row); chans[ck] = (chans[ck] || 0) + 1; var ch = T + Math.min(a.row, b.row) * RH + NH + (RH - NH) / 2 + (chans[ck] - 1) * 8 - 4, sy0 = ay + NH / 2 + (b.row > a.row ? 10 : -10), ey = by + NH / 2; d = 'M' + (ax + NW) + ' ' + sy0 + ' C' + (ax + NW + 34) + ' ' + sy0 + ' ' + (ax + NW + 34) + ' ' + ch + ' ' + (ax + NW + 64) + ' ' + ch + ' H' + (bx - 64) + ' C' + (bx - 34) + ' ' + ch + ' ' + (bx - 34) + ' ' + ey + ' ' + (bx - 4) + ' ' + ey; lx = ax + NW + 84; ly = ch - 6 + (chans[ck] - 1) * 20; }
        else { var x0 = ax + NW, y0 = ay + NH / 2 + (b.row - a.row) * 10, x1 = bx - 4, y1 = by + NH / 2 - (b.row - a.row) * 10, mx = (x0 + x1) / 2; d = 'M' + x0 + ' ' + y0 + ' C' + mx + ' ' + y0 + ' ' + mx + ' ' + y1 + ' ' + x1 + ' ' + y1; lx = mx; ly = a.row === b.row ? y0 - 9 : (y0 + y1) / 2 - 6; }
      } else if (b.col === a.col) { var dn = b.row > a.row, two = p.transitions.some(function (o) { return o.from === tr.to && o.to === tr.from; }), ox = two ? (dn ? -16 : 16) : 0; d = 'M' + (ax + NW / 2 + ox) + ' ' + (dn ? ay + NH : ay) + ' V' + (dn ? by - 4 : by + NH + 4); lx = ax + NW / 2 + ox + (ox < 0 ? -8 : 8); ly = (ay + by + NH) / 2 + 4; tr._anchor = ox < 0 ? 'end' : 'start'; }
      else { var bot = Math.max(ay, by) + NH + 46; d = 'M' + (ax + NW / 2 - 12) + ' ' + (ay + NH) + ' C' + (ax + NW / 2 - 12) + ' ' + bot + ' ' + (bx + NW / 2 + 12) + ' ' + bot + ' ' + (bx + NW / 2 + 12) + ' ' + (by + NH + 4); lx = (ax + bx + NW) / 2; ly = bot - 8; }
      edges += '<path class="e" data-a="' + esc(tr.from) + '" data-b="' + esc(tr.to) + '" d="' + d + '" marker-end="url(#' + u + 'm)" style="fill:none;stroke:var(--muted);stroke-width:' + sw.toFixed(1) + ';stroke-linecap:round"/>';
      var lt = Math.round(tr.pct) + '%' + (tr.label ? ' ' + tr.label : '');
      labels += '<text class="el" data-a="' + esc(tr.from) + '" data-b="' + esc(tr.to) + '" x="' + lx + '" y="' + ly + '" text-anchor="' + (tr._anchor || 'middle') + '" tabindex="0" data-tip="' + esc('<b>' + strip_g4(a.name) + ' → ' + strip_g4(b.name) + '</b>' + F(tr.n) + U + ' · ' + Math.round(tr.pct) + '% of those leaving ' + strip_g4(a.name)) + '" aria-label="' + esc(strip_g4(a.name) + ' to ' + strip_g4(b.name) + ': ' + F(tr.n) + U + ', ' + Math.round(tr.pct) + '%') + '" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink);paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round">' + esc(lt) + '</text>';
    });
    var KIND = { start: { st: 'var(--ink)', f: 'var(--panel)', w: 2 }, good: { st: 'var(--ok)', f: 'var(--ok-soft)', w: 2.5, tag: '✓ ' }, bad: { st: 'var(--warn)', f: 'var(--warn-soft)', w: 2.5, tag: '✕ ' }, wait: { st: 'var(--series-4)', f: 'var(--paper)', w: 2, dash: true } };
    p.states.forEach(function (st) {
      var k = KIND[st.kind] || { st: 'var(--line)', f: 'var(--paper)', w: 1.5 }, x = X(st), y = Y(st), tl = I.wrapLines(st.name, 20).slice(0, 2);
      var outTxt = st.out.map(function (tr) { return Math.round(tr.pct) + '% to ' + strip_g4(S[tr.to].name); }).join(', ');
      nodes += '<g class="nd" role="button" tabindex="0" aria-pressed="false" data-id="' + esc(st.id) + '" aria-label="' + esc(strip_g4(st.name) + (st.n != null ? ', ' + F(st.n) + U : '') + (outTxt ? '; goes on: ' + outTxt : '; end state')) + '"><rect x="' + x + '" y="' + y + '" width="' + NW + '" height="' + NH + '" rx="' + (st.kind === 'start' ? NH / 2 : 10) + '" style="fill:' + k.f + ';stroke:' + k.st + ';stroke-width:' + k.w + (k.dash ? ';stroke-dasharray:5 4' : '') + '"/>' +
        tl.map(function (l, i) { return '<text x="' + (x + NW / 2) + '" y="' + (y + (st.n != null ? 21 : 34) + i * 14 - (tl.length > 1 && st.n == null ? 7 : 0)) + '" text-anchor="middle" style="font-size:var(--fs-md, 13px);font-weight:800;fill:var(--ink)">' + (i === 0 && k.tag ? k.tag : '') + esc(l) + '</text>'; }).join('') +
        (st.n != null ? '<text x="' + (x + NW / 2) + '" y="' + (y + NH - 10) + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);fill:var(--muted)"><tspan style="font-weight:800;fill:var(--ink)">' + F(st.n) + '</tspan>' + esc(st.sub ? ' · ' + st.sub : U) + '</text>' : '') + '</g>';
    });
    var defs = '<defs>' + marker_g4(u + 'm', 'var(--muted)', false, 11) + '</defs>';
    var leg = [{ text: 'Line thickness = how many move', color: 'muted', shape: 'line' }];
    if (p.states.some(function (x) { return x.kind === 'good'; })) leg.push({ text: '✓ Good end state', color: 'ok', shape: 'sq' });
    if (p.states.some(function (x) { return x.kind === 'bad'; })) leg.push({ text: '✕ Lost or failed', color: 'warn', shape: 'sq' });
    if (p.states.some(function (x) { return x.kind === 'wait'; })) leg.push({ text: 'Waiting state (dashed)', color: 'series-4', shape: 'dash' });
    var r = mount(t, '<div class="vac-chart vac-stf">' + head_g4(p) + svgOpen_g4(W, H, p.label || ('State flow: ' + p.transitions.map(function (tr) { return strip_g4(S[tr.from].name) + ' to ' + strip_g4(S[tr.to].name) + ' ' + Math.round(tr.pct) + '%'; }).join('; '))) + defs + '<g class="es">' + edges + '</g>' + nodes + labels + '</svg>' + I.legend(leg) + '<p class="vac-note" aria-live="polite" data-out>Percentages are the share of each state\'s exits. Select a state to see only its paths.</p>' + foot_g4(p) + viewData(['From', 'To', 'Count', 'Share of exits'], p.transitions.map(function (tr) { return [strip_g4(S[tr.from].name), strip_g4(S[tr.to].name), F(tr.n), Math.round(tr.pct) + '%']; })) + '</div>');
    var out = r.querySelector('[data-out]'), base = out.textContent;
    function pick(g) {
      var on = g.getAttribute('aria-pressed') !== 'true', id = g.dataset.id, st = S[id];
      r.querySelectorAll('.nd').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      r.querySelectorAll('.e,.el').forEach(function (e) { var hit = e.dataset.a === id || e.dataset.b === id; e.style.opacity = on && !hit ? '.15' : ''; if (e.classList.contains('e')) e.style.stroke = on && hit ? (e.dataset.a === id ? 'var(--accent)' : 'var(--ink)') : 'var(--muted)'; });
      g.setAttribute('aria-pressed', on);
      out.textContent = on ? strip_g4(st.name) + (st.n != null ? ' (' + F(st.n) + U + ')' : '') + (st.inn.length ? '. Arrives from ' + st.inn.map(function (tr) { return strip_g4(S[tr.from].name) + ' (' + F(tr.n) + ')'; }).join(', ') : '') + (st.out.length ? '. Leaves to ' + st.out.map(function (tr) { return strip_g4(S[tr.to].name) + ' ' + Math.round(tr.pct) + '%'; }).join(', ') : '. No exits: an end state') + '. Select it again to show everything.' : base;
    }
    r.addEventListener('click', function (e) { var g = e.target.closest('.nd'); if (g) pick(g); });
    r.addEventListener('keydown', function (e) { var g = e.target.closest('.nd'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(g); } });
    I.wireTips(r); return r;
  };

  /* ---------------------------------------------------------------------
     DF-17 Fishbone · v1 · Diagrams & flows
     First logged from gap fills, round 4.
     --------------------------------------------------------------------- */
  /* ---------- DF-17 Fishbone ----------
     {title, caption?, effect, categories:[{name, causes:[{text, status?:'confirmed'|'suspected'|'ruled-out', note?}]}] (4–6 categories), width?, source?}
     The problem at the head on the right; categories alternate above and below the spine; each cause states whether it is confirmed, suspected or ruled out. */
  V.Fishbone = function (t, p) {
    var C = p.categories, nc = C.length, top = Math.ceil(nc / 2), W = p.width || 1100, HW = 190, maxC = Math.max.apply(null, C.map(function (cg) { return cg.causes.length; })), BL = Math.max(120, 44 + maxC * 26), H = 2 * BL + 70, sy = H / 2, x0 = 20, x1 = W - HW - 24, s = '', rows = [];
    var STS = { confirmed: ['var(--warn)', '●', 'Confirmed'], suspected: ['var(--ink)', '○', 'Suspected'], 'ruled-out': ['var(--muted)', '✕', 'Ruled out'] };
    s += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + sy + '" y2="' + sy + '" style="stroke:var(--ink);stroke-width:3"/><path d="M' + (x1 - 4) + ' ' + (sy - 9) + ' L' + (x1 + 10) + ' ' + sy + ' L' + (x1 - 4) + ' ' + (sy + 9) + 'z" style="fill:var(--ink)"/>';
    var ef = fill_g4('warn', 100), el = I.wrapLines(p.effect, 22).slice(0, 4);
    s += '<rect x="' + (x1 + 14) + '" y="' + (sy - 14 - el.length * 9) + '" width="' + HW + '" height="' + (28 + el.length * 18) + '" rx="10" style="fill:' + ef.fill + '"/>' + el.map(function (l, i) { return '<text x="' + (x1 + 14 + HW / 2) + '" y="' + (sy + 5 + (i - (el.length - 1) / 2) * 18) + '" text-anchor="middle" style="font-size:var(--fs-body, 15px);font-weight:800;fill:' + ef.text + '">' + esc(l) + '</text>'; }).join('');
    var slot = (x1 - 50 - x0 - 230 - BL * 0.45) / Math.max(1, top - 1 + 0.3);
    C.forEach(function (cg, i) {
      var up = i < top, k = up ? i : i - top, bx = x0 + 230 + slot * (k + (up ? 0 : 0.3)), ex = bx + BL * 0.45, ey = up ? sy - BL : sy + BL;
      s += '<line x1="' + bx + '" y1="' + ey + '" x2="' + ex + '" y2="' + sy + '" style="stroke:var(--ink);stroke-width:2"/>';
      s += '<rect x="' + (bx - 70) + '" y="' + (up ? ey - 30 : ey + 6) + '" width="140" height="24" rx="12" style="fill:var(--ink)"/><text x="' + bx + '" y="' + (up ? ey - 13 : ey + 23) + '" text-anchor="middle" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--paper)">' + esc(cg.name) + '</text>';
      cg.causes.forEach(function (cs, j) {
        var f = (j + 1) / (cg.causes.length + 1), cx = bx + (ex - bx) * (up ? f : 1 - f), cy = ey + (sy - ey) * (up ? f : 1 - f), st = STS[cs.status] || STS.suspected, lx = cx - 12;
        if (!up) { f = (j + 1) / (cg.causes.length + 1); cx = bx + (ex - bx) * f; cy = ey + (sy - ey) * f; lx = cx - 12; }
        s += '<g tabindex="0" aria-label="' + esc(strip_g4(cg.name) + ': ' + strip_g4(cs.text) + ', ' + st[2]) + '"' + (cs.note ? ' data-tip="' + esc('<b>' + strip_g4(cs.text) + '</b>' + st[2] + '. ' + cs.note) + '"' : '') + '><line x1="' + (lx - 4) + '" x2="' + cx + '" y1="' + cy + '" y2="' + cy + '" style="stroke:var(--muted);stroke-width:1.5"/>' + '<text x="' + (lx - 8) + '" y="' + (cy + 4) + '" text-anchor="end" style="font-size:var(--fs-sm, 12px);fill:' + (cs.status === 'ruled-out' ? 'var(--muted)' : 'var(--ink)') + ';font-weight:' + (cs.status === 'confirmed' ? 800 : 500) + (cs.status === 'ruled-out' ? ';text-decoration:line-through' : '') + '"><tspan style="fill:' + st[0] + ';text-decoration:none">' + st[1] + '</tspan> ' + esc(cs.text) + '</text></g>';
        rows.push([strip_g4(cg.name), strip_g4(cs.text), st[2], strip_g4(cs.note || '')]);
      });
    });
    var r0 = mount(t, '<div class="vac-chart vac-fish">' + head_g4(p) + svgOpen_g4(W, H, p.label || ('Cause and effect: ' + strip_g4(p.effect) + '. ' + C.map(function (cg) { return strip_g4(cg.name) + ': ' + cg.causes.map(function (cs) { return strip_g4(cs.text) + ' (' + (STS[cs.status] || STS.suspected)[2].toLowerCase() + ')'; }).join(', '); }).join('; '))) + s + '</svg>' + I.legend([{ text: 'Confirmed cause (bold)', color: 'warn' }, { text: 'Suspected', color: 'ink', shape: 'hollow' }, { text: 'Ruled out (✕, struck through)', color: 'muted' }]) + foot_g4(p) + viewData(['Category', 'Cause', 'Status', 'Evidence'], rows) + '</div>');
    I.wireTips(r0); return r0;
  };

  /* ---------------------------------------------------------------------
     DF-18 CapabilityMap · v1 · Diagrams & flows
     First logged from gap fills, round 4.
     --------------------------------------------------------------------- */
  /* ---------- DF-18 CapabilityMap ----------
     {title, caption?, scale?:[5 labels, weakest first], domains:[{name, sub?, caps:[{name, level:0–4, target?:0–4, owner?, note?, planned?:true}]}], cols?:n, source?}
     Every capability the business needs, grouped by domain, shaded one hue light→dark by maturity and labelled with the level in words. A target above today shows as ▲ and the gap. */
  V.CapabilityMap = function (t, p) {
    var SC = p.scale || ['None', 'Basic', 'Developing', 'Strong', 'Leading'], lv = function (n) { return n <= 0 ? { fill: 'var(--paper)', text: 'var(--muted)' } : fill_g4('accent', [0, 16, 34, 62, 100][n]); };
    var all = [], gaps = 0;
    var html = '<div class="vac-capm" style="--n:' + (p.cols || p.domains.length) + '">' + p.domains.map(function (d) {
      return '<section aria-label="' + esc(strip_g4(d.name)) + '"><header><b>' + d.name + '</b>' + (d.sub ? '<small>' + d.sub + '</small>' : '') + '</header><ul>' + d.caps.map(function (cp) {
        var f = lv(cp.level), g = cp.target != null && cp.target > cp.level; if (g) gaps++; all.push([strip_g4(d.name), strip_g4(cp.name), SC[cp.level], cp.target != null ? SC[cp.target] : '—', strip_g4(cp.owner || '')]);
        return '<li class="' + (cp.planned ? 'pl' : '') + '" style="background:' + f.fill + ';color:' + f.text + '" tabindex="0" data-tip="' + esc('<b>' + strip_g4(cp.name) + '</b>Today: ' + SC[cp.level] + (cp.target != null ? '<br>Target: ' + SC[cp.target] : '') + (cp.owner ? '<br>Owner: ' + cp.owner : '') + (cp.note ? '<br>' + cp.note : '')) + '" aria-label="' + esc(strip_g4(cp.name) + ', ' + SC[cp.level] + (g ? ', target ' + SC[cp.target] : '') + (cp.planned ? ', planned' : '')) + '"><b>' + cp.name + '</b><span>' + SC[cp.level] + (g ? ' <em>▲ ' + SC[cp.target] + '</em>' : '') + '</span></li>';
      }).join('') + '</ul></section>';
    }).join('') + '</div>';
    var leg = '<div class="vac-legend">' + SC.map(function (s2, i) { var f = lv(i); return '<span><i class="sq" style="--sw:' + f.fill + ';box-shadow:inset 0 0 0 1px var(--line)"></i>' + i + ' ' + s2 + '</span>'; }).join('') + '<span><i class="dash" style="--sw:var(--muted)"></i>Planned, not started</span><span>▲ target level</span></div>';
    var r0 = mount(t, '<div class="vac-chart">' + head_g4(p) + html + leg + foot_g4(p, gaps ? gaps + ' capabilit' + (gaps > 1 ? 'ies' : 'y') + ' below target (▲).' : '') + viewData(['Domain', 'Capability', 'Today', 'Target', 'Owner'], all) + '</div>');
    I.wireTips(r0); return r0;
  };

  /* ---------------------------------------------------------------------
     DF-19 MarketMap · v1 · Diagrams & flows
     First logged from gap fills, round 6.
     --------------------------------------------------------------------- */
  /* ---------- DF-19 MarketMap ----------
     {title, caption?, columns?:3, tags?:[{id, name, color}], categories:[{name, sub?, span?, items:[{label, tag?, sub?, us?, note?, icon?, img?}]}], source?, note?}
     Players grouped into category boxes; a tag (partner, competitor) shows as a coloured edge and in words under the name. us:true marks your own product. */
  V.MarketMap = function (t, p) {
    var TG = {}; (p.tags || []).forEach(function (g) { TG[g.id] = g; });
    var boxes = p.categories.map(function (ct) {
      return '<section class="vac-mm-c" style="grid-column:span ' + (ct.span || 1) + '"><h4>' + esc(ct.name) + '<span>' + ct.items.length + '</span></h4>' + (ct.sub ? '<p>' + ct.sub + '</p>' : '') + '<ul>' + ct.items.map(function (it) {
        var g = TG[it.tag], gc = g ? c(g.color) : 'var(--line)', subt = it.us ? 'You' + (it.sub ? ' · ' + it.sub : '') : (it.sub || (g ? g.name : ''));
        return '<li class="' + (it.us ? 'us' : '') + '" tabindex="0" style="--mmc:' + gc + '" data-tip="' + esc('<b>' + strip_g4(it.label) + '</b>' + esc(ct.name) + (g ? ' · ' + g.name : '') + (it.us ? ' · you' : '') + (it.note ? '<br>' + it.note : '')) + '">' + mono_g6(it, 28, it.us ? 'accent' : (g ? g.color : 'series-7')) + '<span><b>' + it.label + '</b>' + (subt ? '<small>' + subt + '</small>' : '') + '</span></li>';
      }).join('') + '</ul></section>';
    }).join('');
    var leg = (p.tags || []).length ? I.legend(p.tags.map(function (g) { return { text: g.name, color: g.color, shape: 'sq' }; }).concat(p.categories.some(function (ct) { return ct.items.some(function (i) { return i.us; }); }) ? [{ text: 'You (solid outline)', color: 'ink', shape: 'sq' }] : [])) : '';
    var r0 = mount(t, '<div class="vac-chart">' + head_g4(p) + '<div class="vac-mm" style="--mmn:' + (p.columns || 3) + '">' + boxes + '</div>' + leg + foot_g4(p) + viewData(['Category', 'Player', 'Tag'], [].concat.apply([], p.categories.map(function (ct) { return ct.items.map(function (it) { return [esc(ct.name), cell_g5(it.label) + (it.us ? ' (you)' : ''), esc((TG[it.tag] || {}).name || '—')]; }); }))) + '</div>');
    I.wireTips(r0); return r0;
  };

  /* ---------------------------------------------------------------------
     TP-01 MilestoneTimeline · v1 · Timelines & plans
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- MilestoneTimeline ----------
     props: {phases:[{label, color, from, to}], items:[{x, date, title, color, tip}], min, max, width} — labels alternate above/below */
  V.MilestoneTimeline = function (t, p) {
    var W = p.width || 1000, x0 = 20, x1 = W - 20, s = '', sx = function (v) { return x0 + (x1 - x0) * (v - p.min) / (p.max - p.min); };
    /* v1.1 layout: alternate above/below, then stack each side into as many levels as needed so no two labels overlap */
    var LV = 30, lv = { up: [], dn: [] }, place = p.items.map(function (it, i) {
      var x = sx(it.x), w = Math.max(String(strip_g4(it.date)).length * 6.2, String(strip_g4(it.title)).length * 6.7) + 14, side = i % 2 === 0 ? 'up' : 'dn', a = Math.max(x0, Math.min(x - w / 2, x1 - w)), k = 0;
      while (lv[side][k] != null && lv[side][k] > a) k++;
      lv[side][k] = a + w; return { it: it, x: x, side: side, k: k, cx: a + w / 2 };
    });
    var nU = lv.up.length || 1, nD = lv.dn.length || 1, top = (p.phases && p.phases.length ? 30 : 4), mid = top + 26 + nU * LV, H = mid + 22 + nD * LV;
    (p.phases || []).forEach(function (ph) { s += '<rect x="' + sx(ph.from) + '" y="0" width="' + (sx(ph.to) - sx(ph.from) - 4) + '" height="22" rx="4" style="fill:color-mix(in srgb,' + c(ph.color) + ' 18%,var(--paper))"/><text x="' + (sx(ph.from) + 8) + '" y="15" style="font-size:var(--fs-xs, 11px);font-weight:800;fill:color-mix(in srgb,' + c(ph.color) + ' calc(75% * var(--text-mix, 1)),var(--ink))">' + ph.label + '</text>'; });
    s += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + mid + '" y2="' + mid + '" stroke-width="2" style="stroke:var(--ink)"/>';
    place.forEach(function (o) {
      var up = o.side === 'up', ly = up ? mid - 30 - o.k * LV : mid + 30 + o.k * LV, it = o.it, tip = it.tip || ('<b>' + strip_g4(it.title) + '</b>' + strip_g4(it.date));
      s += '<line x1="' + o.x + '" x2="' + o.x + '" y1="' + (up ? ly + 18 : mid) + '" y2="' + (up ? mid : ly - 12) + '" style="stroke:var(--line)"/>';
      if (Math.abs(o.cx - o.x) > 2) s += '<line x1="' + o.x + '" x2="' + o.cx + '" y1="' + (up ? ly + 18 : ly - 12) + '" y2="' + (up ? ly + 18 : ly - 12) + '" style="stroke:var(--line)"/>';
      s += '<circle class="hit" cx="' + o.x + '" cy="' + mid + '" r="6" style="fill:' + c(it.color || 'accent') + ';stroke:var(--paper)" stroke-width="2" data-tip="' + esc(tip) + '"/>';
      s += txt(o.cx, ly, it.date, 'lbl2', 'middle') + txt(o.cx, ly + 13, it.title, 'lbl', 'middle').replace('class="lbl"', 'class="lbl" style="font-size:var(--fs-xs-plus, 11.5px)"');
    });
    var r = mount(t, '<div class="vac-chart">' + svg(W, H, s, p.label || ('Timeline: ' + p.items.map(function (it) { return strip_g4(it.date) + ' ' + strip_g4(it.title); }).join('; '))) + viewData(['Date', 'Milestone'].concat(p.phases && p.phases.length ? ['Phase'] : []), p.items.map(function (it) { var ph = (p.phases || []).filter(function (q) { return it.x >= q.from && it.x < q.to; })[0]; return [cell_g5(it.date), cell_g5(it.title)].concat(p.phases && p.phases.length ? [ph ? cell_g5(ph.label) : '—'] : []); })) + '</div>'); I.wireTips(r); return r;
  };


  /* ---------------------------------------------------------------------
     TP-02 TimelineCards · v1 · Timelines & plans
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- TimelineCards ----------
     props: {variant:'row'|'columns', cards:[{date, title, text, color}] | columns:[{title, cards:[{impact, title, text, foot, color}]}]} */
  V.TimelineCards = function (t, p) {
    if (p.variant === 'columns') return mount(t, '<div class="vac-tcols" style="--n:' + p.columns.length + '">' + p.columns.map(function (col) { return '<div class="vac-tcol"><h5>' + col.title + '</h5>' + col.cards.map(function (k) { return '<div class="vac-tk" style="--c:' + c(k.color) + '"><span class="im">' + k.impact + '</span><b>' + k.title + '</b><p>' + k.text + '</p>' + (k.foot ? '<p class="ft">' + k.foot + '</p>' : '') + '</div>'; }).join('') + '</div>'; }).join('') + '</div>');
    return mount(t, '<ol class="vac-tcards" style="--n:' + p.cards.length + ';list-style:none;margin:0;padding:0">' + p.cards.map(function (k) { return '<li class="vac-tcard" style="--c:' + c(k.color) + '"><small>' + k.date + '</small><b>' + k.title + '</b><p>' + k.text + '</p></li>'; }).join('') + '</ol>');
  };

  /* ---------------------------------------------------------------------
     TP-03 RoadmapGrid · v1 · Timelines & plans
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- RoadmapGrid ----------
     props: {bands:[{label, color, span}], years:[{label, now, proj}], lanes:[{name, color, items:[{y (index), title, sub, inferred}]}]} */
  V.RoadmapGrid = function (t, p) {
    var n = p.years.length, cols = 'grid-template-columns:150px repeat(' + n + ',minmax(78px,1fr))', h = '<div class="vac-rm" style="' + cols + '"><div></div>';
    p.bands.forEach(function (b) { h += '<div class="band" style="grid-column:span ' + b.span + ';--c:' + c(b.color) + '">' + b.label + '</div>'; });
    h += '<div></div>' + p.years.map(function (y) { return '<div class="yr' + (y.now ? ' now' : '') + (y.proj ? ' proj' : '') + '">' + y.label + (y.now ? '<span>Now</span>' : '') + '</div>'; }).join('') + '<div></div><div class="axis" style="grid-column:2/-1"></div>';
    p.lanes.forEach(function (l) {
      h += '<div class="lane" style="--c:' + c(l.color) + '"><b><i></i>' + l.name + '</b><small>' + l.items.length + ' milestones</small></div>';
      for (var i = 0; i < n; i++) { var its = l.items.filter(function (x) { return x.y === i; }); h += '<div class="cell' + (i === n - 1 ? ' last' : '') + (p.years[i].proj ? ' proj' : '') + '" style="--c:' + c(l.color) + '">' + its.map(function (x) { return '<div class="vac-rchip' + (x.inferred ? ' inf' : '') + '">' + x.title + (x.sub ? '<small>' + x.sub + '</small>' : '') + '</div>'; }).join('') + '</div>'; }
    });
    return mount(t, h + '</div>' + I.legend([{ text: 'Shipped or announced', color: 'accent', shape: 'sq' }, { text: 'Inferred, planned or proposed', color: 'accent', shape: 'dash' }, { text: 'Projected years', color: 'muted', shape: 'hatch' }]));
  };

  /* ---------------------------------------------------------------------
     TP-04 GanttLanes · v2 · Timelines & plans
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 10, Growth Planning Asset Library: variant 'phases' {variant:'phases', weeks, start?:'YYYY-MM-DD', phases:[{name, color}], rows:[{name, after?,…
           when p.variant === 'phases'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.GanttLanes = layers([
    /* ---------- GanttLanes ----------
       props: {periods:[...], rows:[{name, bars:[{from, to, text, kind:'build'|'launch'|'scale'|'solid'|'fade', color}], gates:[period index]}], dots:[{row, at, color}], labelW} */
    function (t, p) {
      var n = p.periods.length, LW = p.labelW || 190, RH = 36, h = '<div class="vac-gantt" style="grid-template-columns:' + LW + 'px repeat(' + n + ',1fr);padding-top:16px"><div></div>' + p.periods.map(function (q) { return '<div class="qh">' + q + '</div>'; }).join('');
      p.rows.forEach(function (r, ri) {
        h += '<div class="rl" style="grid-row:' + (ri + 2) + '">' + r.name + '</div>';
        (r.bars || []).forEach(function (b) { h += '<div class="bar ' + (b.kind || 'solid') + '" style="grid-row:' + (ri + 2) + ';grid-column:' + (b.from + 2) + '/' + (b.to + 3) + (b.color ? ';--c:' + c(b.color) + ';color:' + (b.kind === 'fade' ? 'var(--ink)' : I.onFill(b.color)) : '') + '">' + (b.text || '') + '</div>'; });
        (r.dots || []).forEach(function (d) { h += '<div style="grid-row:' + (ri + 2) + ';grid-column:' + (d + 2) + ';display:grid;place-items:center"><i style="width:12px;height:12px;border-radius:50%;background:' + c(r.dotColor || 'series-2') + '"></i></div>'; });
        (r.gates || []).forEach(function (g) { h += '<div style="grid-row:' + (ri + 2) + ';grid-column:' + (g + 2) + ';position:relative"><span class="gate" style="left:0;top:-4px;bottom:-4px"><span>GATE</span></span></div>'; });
      });
      return mount(t, h + '</div>' + (p.legend ? I.legend(p.legend) : ''));
    },
    /* ---------- TP-04 GanttLanes v2: variant 'phases' ----------
       {variant:'phases', weeks, start?:'YYYY-MM-DD', phases:[{name, color}], rows:[{name, after?, segs:[[from, to] per phase]}], target?:{at, label}, finish?:{at, label}, stats?:[{value, label, bad?}], step?:4, labelW?} */
    { when: function (p) { return p.variant === 'phases'; },
      render: function (t, p) {
        var W = p.width || 1100, LW = p.labelW || 210, RH = 42, T = 28, H = T + p.rows.length * RH + 46, st = p.step || 4, s = '', d0 = p.start ? new Date(p.start + 'T00:00:00') : null;
        var X = function (w) { return LW + (W - LW - 20) * w / p.weeks; }, dl = function (w) { if (!d0) return 'Wk ' + w; var d = new Date(d0.getTime() + w * 7 * 864e5); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); };
        for (var w = 0; w <= p.weeks; w += st) s += '<line x1="' + X(w) + '" x2="' + X(w) + '" y1="' + (T - 6) + '" y2="' + (T + p.rows.length * RH) + '" style="stroke:var(--line)"/><text x="' + X(w) + '" y="' + (T - 12) + '" text-anchor="middle" class="ax">' + dl(w) + '</text>';
        var rows = [];
        p.rows.forEach(function (r, i) {
          var y = T + i * RH, a = r.segs[0][0], b = r.segs[r.segs.length - 1][1];
          s += '<text x="0" y="' + (y + 17) + '" class="lbl" style="font-weight:700">' + esc(r.name) + '</text><text x="0" y="' + (y + 32) + '" class="lbl2"' + (r.after ? ' style="fill:var(--warn)"' : '') + '>Wk ' + a + '–' + b + (r.after ? ' · after ' + esc(r.after) : '') + '</text>';
          r.segs.forEach(function (g, k) { var ph = p.phases[k]; s += '<rect x="' + (X(g[0]) + .5) + '" y="' + (y + 9) + '" width="' + Math.max(1, X(g[1]) - X(g[0]) - 1) + '" height="18" rx="3" tabindex="0" style="fill:' + c(ph.color) + '" data-tip="' + esc('<b>' + r.name + ' · ' + ph.name + '</b>Week ' + g[0] + ' to ' + g[1] + ' (' + dl(g[0]) + '–' + dl(g[1]) + ')') + '" aria-label="' + esc(r.name + ', ' + ph.name + ': week ' + g[0] + ' to ' + g[1]) + '"/>' + (X(g[1]) - X(g[0]) > 52 ? '<text x="' + (X(g[0]) + 6) + '" y="' + (y + 22) + '" style="font-size:var(--fs-2xs, 10.5px);font-weight:700;fill:' + I.onFill(ph.color) + '">' + esc(ph.name) + '</text>' : ''); });
          rows.push([r.name].concat(r.segs.map(function (g) { return 'Wk ' + g[0] + '–' + g[1]; })).concat([r.after || '']));
        });
        var bot = T + p.rows.length * RH;
        if (p.target) s += '<line x1="' + X(p.target.at) + '" x2="' + X(p.target.at) + '" y1="' + (T - 6) + '" y2="' + bot + '" style="stroke:var(--warn);stroke-width:2;stroke-dasharray:6 4"/><text x="' + (X(p.target.at) - 6) + '" y="' + (bot + 18) + '" text-anchor="end" style="font-size:var(--fs-sm, 12px);font-weight:700;fill:var(--warn)">' + esc(p.target.label || 'Target') + '</text>';
        if (p.finish) s += '<line x1="' + X(p.finish.at) + '" x2="' + X(p.finish.at) + '" y1="' + (T - 6) + '" y2="' + bot + '" style="stroke:var(--ink);stroke-width:2"/><text x="' + (X(p.finish.at) - 6) + '" y="' + (bot + 36) + '" text-anchor="end" style="font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)">' + esc(p.finish.label || 'Projected finish') + '</text>';
        var stats = p.stats ? '<div class="vac-gstats">' + p.stats.map(function (x) { return '<div><b' + (x.bad ? ' class="bad"' : '') + '>' + x.value + '</b><span>' + x.label + '</span></div>'; }).join('') + '</div>' : '';
        var r0 = mount(t, '<div class="vac-chart">' + head_b12(p) + stats + '<svg class="vac-svg" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + esc(p.label || 'Phase timeline') + '">' + s + '</svg>' + I.legend(p.phases.map(function (ph) { return { text: ph.name, color: ph.color, shape: 'sq' }; }).concat(p.target ? [{ text: p.target.label || 'Target', color: 'warn', shape: 'dash' }] : []).concat(p.finish ? [{ text: p.finish.label || 'Projected finish', color: 'ink', shape: 'line' }] : [])) + vd(['Project'].concat(p.phases.map(function (ph) { return ph.name; })).concat(['Waits on']), rows) + '</div>');
        I.wireTips(r0); return r0;
      } }
  ]);

  /* ---------------------------------------------------------------------
     TP-05 HorizonPlan · v1 · Timelines & plans
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* ---------- HorizonPlan ----------
     props: {phases:[{when, title, color, items:[...], gate}], chassis:{label, text}} */
  V.HorizonPlan = function (t, p) {
    var h = '<div class="vac-hz">' + p.phases.map(function (ph, i) { return (i ? '<div class="ar" aria-hidden="true">→</div>' : '') + '<section class="ph" style="--c:' + c(ph.color) + '"><header style="color:' + I.onFill(ph.color) + '"><small>' + ph.when + '</small><b>' + ph.title + '</b></header><ul>' + ph.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="gt">' + ph.gate + '</p></section>'; }).join('');
    return mount(t, h + (p.chassis ? '<div class="chassis"><small>' + p.chassis.label + '</small>' + p.chassis.text + '</div>' : '') + '</div>');
  };

  /* ---------------------------------------------------------------------
     TP-06 EventLanes · v1 · Timelines & plans
     First logged from Physitrack Prep Guide, OrthoPath prototype.
     --------------------------------------------------------------------- */
  /* ---------- TP-06 EventLanes ----------
     props: {min, max, today, outlookLabel, lanes:[{name, events:[{x, title, tone:'up'|'down'|'neutral'|'self', outlook, detail, so}]}],
             top:{title, sub, points:[{x, v, label}]}, toneLabels, current:[laneIndex, eventIndex]} */
  V.EventLanes = function (t, p) {
    var root = I.el(t), span = p.max - p.min, TL = p.toneLabels || { up: 'Tailwind', down: 'Headwind', neutral: 'Neutral', self: 'Our move' }, pos = function (x) { return 100 * (x - p.min) / span; };
    var CH = 34, html = '', up = 0, dn = 0, out = 0;
    p.lanes.forEach(function (l) { l.events.forEach(function (e) { if (e.outlook) out++; else if (e.tone === 'up') up++; else if (e.tone === 'down') dn++; }); });
    var axis = '<div class="vac-el-axis">'; for (var y = Math.ceil(p.min); y <= p.max; y++) axis += '<span style="left:' + pos(y) + '%">' + y + '</span>'; axis += '</div>';
    var zone = p.today != null ? '<div class="vac-el-zone" style="left:' + pos(p.today) + '%"><em>' + (p.outlookLabel || 'Outlook') + '</em></div><div class="vac-el-today" style="left:' + pos(p.today) + '%"><em>Today</em></div>' : '';
    var topRow = '';
    if (p.top) { var vs = p.top.points.map(function (q) { return q.v; }), lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs), ys = function (v) { return 52 - 40 * (v - lo) / ((hi - lo) || 1); };
      var line = '<svg class="vac-el-spark" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + p.top.points.map(function (q) { return (pos(q.x) * 10) + ',' + ys(q.v); }).join(' ') + '" fill="none" stroke-width="2.5" vector-effect="non-scaling-stroke" style="stroke:var(--accent)"/></svg>' + p.top.points.map(function (q) { return '<span class="pt" style="left:' + pos(q.x) + '%;top:' + (ys(q.v) / 64 * 100) + '%"><i></i><b>' + q.label + '</b></span>'; }).join('');
      topRow = '<div class="vac-el-lab top"><b>' + p.top.title + '</b><small>' + (p.top.sub || '') + '</small></div><div class="vac-el-track top">' + zone + line + '</div>'; }
    p.lanes.forEach(function (l, li) {
      var rows = [], placed = l.events.map(function (e, ei) { var w = Math.min(30, 100 * (e.title.length * 6.9 + 36) / (p.trackW || 930)), x = pos(e.x), left = Math.min(x, 100 - w), r = 0; while (rows[r] && rows[r].some(function (iv) { return left < iv[1] + 0.6 && left + w > iv[0] - 0.6; })) r++; (rows[r] = rows[r] || []).push([left, left + w]); return { e: e, ei: ei, left: left, w: w, r: r }; });
      var u = l.events.filter(function (e) { return e.tone === 'up' && !e.outlook; }).length, d = l.events.filter(function (e) { return e.tone === 'down' && !e.outlook; }).length;
      html += '<div class="vac-el-lab' + (l.self ? ' self' : '') + '"><b>' + l.name + '</b><span class="tally"><em class="u" title="' + TL.up + 's">▲ ' + u + '<span class="vac-sr"> ' + TL.up.toLowerCase() + 's</span></em><em class="d" title="' + TL.down + 's">▼ ' + d + '<span class="vac-sr"> ' + TL.down.toLowerCase() + 's</span></em></span></div><div class="vac-el-track" style="height:' + (Math.max(1, rows.length) * (CH + 6) + 10) + 'px">' + zone + placed.map(function (q) { return '<button type="button" class="vac-el-chip ' + (q.e.tone || 'neutral') + (q.e.outlook ? ' out' : '') + '" data-l="' + li + '" data-e="' + q.ei + '" aria-pressed="false" style="left:' + q.left + '%;width:' + q.w + '%;top:' + (8 + q.r * (CH + 6)) + 'px" title="' + esc(q.e.title) + '"><i></i><span>' + q.e.title + '</span><span class="vac-sr"> · ' + (q.e.outlook ? 'outlook' : TL[q.e.tone || 'neutral']) + ', ' + q.e.x + '</span></button>'; }).join('') + '</div>';
    });
    mount(root, '<p class="vac-el-bal"><b>' + up + ' ' + TL.up.toLowerCase() + 's</b> · <b class="d">' + dn + ' ' + TL.down.toLowerCase() + 's</b> · ' + out + ' outlook items</p><div class="vac-el">' + topRow + html + '<div></div>' + axis + '</div>' + I.legend([{ text: TL.up, color: 'ok' }, { text: TL.down, color: 'warn' }, { text: TL.neutral, color: 'series-7' }, { text: 'Outlook (my judgement)', color: 'muted', shape: 'dash' }]) + '<div class="vac-el-panel" aria-live="polite"></div>');
    function pick(li, ei) {
      var e = p.lanes[li].events[ei]; root.querySelectorAll('.vac-el-chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l == li && b.dataset.e == ei); });
      var tone = e.outlook ? 'Outlook' : TL[e.tone || 'neutral'];
      root.querySelector('.vac-el-panel').innerHTML = '<div class="vac-el-p ' + (e.tone || 'neutral') + '"><div><p class="k">' + p.lanes[li].name + ' · ' + e.x + '</p><h4>' + e.title + '</h4>' + (e.detail ? '<p>' + e.detail + '</p>' : '') + '</div><div>' + badge(e.tone === 'up' ? 'ok' : e.tone === 'down' ? 'warn' : 'open', tone) + (e.so ? '<p><b>So what:</b> ' + e.so + '</p>' : '') + '</div></div>';
    }
    root.addEventListener('click', function (ev) { var b = ev.target.closest('.vac-el-chip'); if (b) pick(+b.dataset.l, +b.dataset.e); });
    var cur = p.current || [0, 0]; pick(cur[0], cur[1]); return root;
  };


  /* ---------------------------------------------------------------------
     TP-07 WeekView · v1 · Timelines & plans
     First logged from gap fills, round 3. Layers, newest checked first:
       · variant 'agenda': the same events as a list by day
       · otherwise: the default renderer (a week grid by day and hour)
     --------------------------------------------------------------------- */
  (function () {
    function hm(h) { var H = Math.floor(h), m = Math.round((h - H) * 60); return H + ':' + (m < 10 ? '0' : '') + m; }
    function prep(p) {
      var days = p.days || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      var ev = (p.events || []).map(function (e, i) { return { i: i, day: e.day, start: e.start, end: e.end, title: e.title, sub: e.sub || '', color: e.color || 'accent', tentative: !!e.tentative }; });
      return { days: days, ev: ev };
    }
    function chip(e) { var tn = tint(e.color, 16); return 'background:color-mix(in srgb,' + c(e.color) + ' ' + tn[0] + '%,var(--paper));color:' + tn[1] + ';--ec:' + c(e.color); }
    function legendOf(p) { return p.legend ? I.legend(p.legend.map(function (l) { return { text: l.text, color: l.color, shape: 'sq' }; })) : ''; }
    function head(p) { return p.title ? '<h3 class="vac-h3">' + p.title + (p.caption ? '<small>' + p.caption + '</small>' : '') + '</h3>' : ''; }
    /* ---------- TP-07 WeekView ----------
       {title?, caption?, days?:[labels], dates?:[labels], start?:8, end?:18, hourHeight?:44, events:[{day, start, end, title, sub?, color?, tentative?}],
        now?:{day, time}, legend?:[{text, color}], variant?:'agenda'} — times are decimal hours (9.5 = 9:30) */
    function grid(t, p) {
      var d = prep(p), s = p.start != null ? p.start : 8, e = p.end != null ? p.end : 18, hh = p.hourHeight || 44, Hh = (e - s) * hh;
      var cols = d.days.map(function (dn, di) {
        var list = d.ev.filter(function (x) { return x.day === di; }).sort(function (a, b) { return a.start - b.start || b.end - a.end; });
        var clusters = [], cur = null, cend = -1;
        list.forEach(function (x) { if (!cur || x.start >= cend) { cur = []; clusters.push(cur); cend = x.end; } else cend = Math.max(cend, x.end); cur.push(x); });
        clusters.forEach(function (cl) { var lanes = []; cl.forEach(function (x) { var k = 0; while (lanes[k] != null && lanes[k] > x.start) k++; lanes[k] = x.end; x.lane = k; }); cl.forEach(function (x) { x.n = lanes.length; }); });
        var evs = list.map(function (x) {
          var top = (Math.max(x.start, s) - s) * hh, ht = Math.max(18, (Math.min(x.end, e) - Math.max(x.start, s)) * hh - 2), full = x.title + ', ' + hm(x.start) + '–' + hm(x.end) + (x.sub ? ', ' + x.sub : '') + (x.tentative ? ' (tentative)' : '');
          return '<div class="ev' + (x.tentative ? ' tent' : '') + (ht < 34 ? ' sm' : '') + '" title="' + esc(full) + '" style="top:' + top + 'px;height:' + ht + 'px;left:calc(' + (100 * x.lane / x.n) + '% + 2px);width:calc(' + (100 / x.n) + '% - 4px);' + chip(x) + '"><b>' + esc(x.title) + '</b><span>' + hm(x.start) + '–' + hm(x.end) + (x.tentative ? ' · Tentative' : '') + (x.sub ? ' · ' + esc(x.sub) : '') + '</span></div>';
        }).join('');
        var now = p.now && p.now.day === di && p.now.time >= s && p.now.time <= e ? '<div class="now" style="top:' + ((p.now.time - s) * hh) + 'px"><span>Now ' + hm(p.now.time) + '</span></div>' : '';
        return '<div class="day" role="group" aria-label="' + esc(dn + (p.dates ? ' ' + p.dates[di] : '') + ': ' + (list.length ? list.length + ' event' + (list.length > 1 ? 's' : '') : 'nothing scheduled')) + '" style="height:' + Hh + 'px">' + evs + now + '</div>';
      }).join('');
      var hours = ''; for (var h = s; h < e; h++) hours += '<span style="top:' + ((h - s) * hh) + 'px">' + hm(h) + '</span>';
      var hdr = '<div class="hdr"><span></span>' + d.days.map(function (dn, di) { return '<b>' + dn + (p.dates ? '<small>' + p.dates[di] + '</small>' : '') + '</b>'; }).join('') + '</div>';
      return mount(t, '<div class="vac-wk-wrap">' + head(p) + '<div class="vac-wk" style="--d:' + d.days.length + ';--hh:' + hh + 'px">' + hdr + '<div class="bd"><div class="hrs" style="height:' + Hh + 'px" aria-hidden="true">' + hours + '</div>' + cols + '</div></div>' + legendOf(p) + '<p class="vac-note">Dashed outlines are tentative.' + (p.source ? ' ' + p.source : '') + '</p></div>');
    }
    function agenda(t, p) {
      var d = prep(p);
      var html = d.days.map(function (dn, di) {
        var list = d.ev.filter(function (x) { return x.day === di; }).sort(function (a, b) { return a.start - b.start; });
        return '<section><h4>' + dn + (p.dates ? ' <small>' + p.dates[di] + '</small>' : '') + '</h4>' + (list.length ? '<ul>' + list.map(function (x) {
          return '<li class="' + (x.tentative ? 'tent' : '') + '"><time>' + hm(x.start) + '–' + hm(x.end) + '</time><i style="--ec:' + c(x.color) + '" aria-hidden="true"></i><div><b>' + esc(x.title) + '</b>' + (x.tentative ? ' ' + badge('open', 'Tentative') : '') + (x.sub ? '<span>' + esc(x.sub) + '</span>' : '') + '</div></li>';
        }).join('') + '</ul>' : '<p class="none">Nothing scheduled</p>') + '</section>';
      }).join('');
      return mount(t, '<div class="vac-wk-wrap">' + head(p) + '<div class="vac-wkag" style="--d:' + d.days.length + '">' + html + '</div>' + legendOf(p) + '</div>');
    }
    V.WeekView = layers([grid, { when: function (p) { return p.variant === 'agenda'; }, render: function (t, p) { return agenda(t, p); } }]);
  })();
  /* ---------------------------------------------------------------------
     CA-01 InsightCard · v2 · Cards
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {cols, variant:'accent'|'tint'|'tint ok'|'risk'|'alert', cards:[{title, text, move, quote, color, risk:{n,of}, kill, severity:'high'|'moderate'|'info', action, owner}]} */
  V.InsightCard = function (t, p) {
    var SEV = { high: ['High', 'warn'], moderate: ['Moderate', 'series-4'], info: ['Informational', 'series-7'] };
    return mount(t, grid(p.cols || 4, p.cards.map(function (k) {
      var v = k.variant || p.variant || 'accent';
      if (v === 'alert') { var sv = SEV[k.severity || 'info'] || SEV.info; return '<article class="vac-alert ' + (k.severity || 'info') + '" style="--c:' + c(sv[1]) + '"><div class="hd"><h4>' + k.title + '</h4><span class="sev">' + (k.severityText || sv[0]) + '</span></div>' + (k.text ? '<p>' + k.text + '</p>' : '') + (k.action ? '<p class="act">→ ' + (k.href ? '<a href="' + esc(k.href) + '">' + k.action + '</a>' : k.action) + '</p>' : '') + (k.owner ? '<p class="own">Owner: ' + k.owner + '</p>' : '') + '</article>'; }
      return '<article class="vac-ins' + (v.indexOf('tint') === 0 ? ' ' + v : '') + '" style="--c:' + c(k.color || 'accent') + '">' + (k.risk ? '<div class="rk"><h4>' + k.title + '</h4><span style="text-align:right;font-size:var(--fs-2xs, 10.5px);color:var(--muted)">Risk<br>' + pips(k.risk.n, k.risk.of || 4, { color: 'warn' }) + '</span></div>' : '<h4>' + k.title + '</h4>') + (k.text ? '<p>' + k.text + '</p>' : '') + (k.move ? '<p class="mv">' + k.move + '</p>' : '') + (k.quote ? '<p class="q">“' + k.quote + '”</p>' : '') + (k.kill ? '<p class="kill">Kill: ' + k.kill + '</p>' : '') + '</article>';
    }).join(''), p.gap));
  };

  /* ---------------------------------------------------------------------
     CA-02 ColumnCard · v1 · Cards
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {cols, cards:[{kicker, title, sub, color, items:[...], kv:[[k,v]], text, outcome, hot, card}]} */
  V.ColumnCard = function (t, p) {
    return mount(t, grid(p.cols || p.cards.length, p.cards.map(function (k) {
      return '<article class="vac-col' + (k.card || p.card ? ' card' : '') + (k.hot ? ' hot' : '') + '" style="--c:' + c(k.color) + '">' + (k.kicker ? '<p class="k">' + k.kicker + '</p>' : '') + '<h4' + (k.titleColor ? ' class="tc"' : '') + '>' + k.title + '</h4>' + (k.sub ? '<p class="s">' + k.sub + '</p>' : '') + (k.items ? ul(k.items) : '') + (k.kv ? '<dl>' + k.kv.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>' : '') + (k.text ? '<p class="tl">' + k.text + '</p>' : '') + (k.outcome ? '<p class="out"><b>Outcome:</b> ' + k.outcome + '</p>' : '') + '</article>';
    }).join(''), '12px'));
  };

  /* ---------------------------------------------------------------------
     CA-03 ProfileCard · v2 · Cards
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 11, ST Product Marketing Hub: cards[].meter {n, of, label?, cells?:[bool]} and cards[].kicker
           when p.cards.some(function (k) { return k.meter || k.kicker; })
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.ProfileCard = layers([
    /* props: {cols, cards:[{title, status:{kind,text}, big, bigSub, color, dim, rows:[[label, text]]}]} */
    function (t, p) {
      return mount(t, grid(p.cols || p.cards.length, p.cards.map(function (k) {
        return '<article class="vac-prof' + (k.dim ? ' dim' : '') + '" style="--c:' + c(k.color) + '"><div class="hd"><h4>' + k.title + '</h4>' + (k.status ? badge(k.status.kind, k.status.text) : '') + '</div><p class="big">' + k.big + '</p><small>' + (k.bigSub || '') + '</small><dl>' + k.rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl></article>';
      }).join(''), '12px'));
    },
    /* ---------- CA-03 ProfileCard v2: cards[].meter {n, of, label?, cells?:[bool]} and cards[].kicker ---------- */
    { when: function (p) { return p.cards.some(function (k) { return k.meter || k.kicker; }); },
      render: function (t, p, older) {
        var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; }); q.cards = p.cards.map(function (k) { var o = {}; Object.keys(k).forEach(function (x) { o[x] = k[x]; }); o.rows = k.rows || []; return o; });
        var r = older(t, q), arts = r.querySelectorAll('.vac-prof');
        p.cards.forEach(function (k, i) {
          var a = arts[i]; if (!a) return;
          if (k.kicker) a.insertAdjacentHTML('afterbegin', '<p class="vac-prof-k">' + k.kicker + '</p>');
          if (k.line) a.querySelector('.hd').insertAdjacentHTML('afterend', '<p class="vac-prof-l">' + k.line + '</p>');
          if (k.meter) { var m = k.meter, cells = m.cells || Array.apply(null, Array(m.of)).map(function (_, j) { return j < m.n; }); a.insertAdjacentHTML('beforeend', '<div class="vac-prof-m" role="img" aria-label="' + esc(m.n + ' of ' + m.of + ' ' + (m.label || '')) + '"><span class="cl">' + cells.map(function (on) { return '<i class="' + (on ? 'on' : '') + '"></i>'; }).join('') + '</span><small>' + m.n + ' of ' + m.of + ' ' + (m.label || '') + '</small></div>'); }
        });
        return r;
      } }
  ]);

  /* ---------------------------------------------------------------------
     CA-04 PersonaCard · v1 · Cards
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {cards:[{initial, name, line, color, tags, needs, barriers, moves, quote}]} */
  V.PersonaCard = function (t, p) {
    return mount(t, grid(p.cards.length, p.cards.map(function (k) {
      return '<article class="vac-persona" style="--c:' + c(k.color) + '"><header><span class="vac-av" style="color:' + I.onFill(k.color) + '">' + k.initial + '</span><div><h4>' + k.name + '</h4><p>' + k.line + '</p></div></header><div class="vac-tags">' + k.tags.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
        [['Needs', k.needs], ['Barriers', k.barriers], ['Design moves', k.moves]].map(function (s) { return s[1] ? '<div><h5>' + s[0] + '</h5>' + ul(s[1]) + '</div>' : ''; }).join('') + (k.quote ? '<p class="quote">“' + k.quote + '”</p>' : '') + '</article>';
    }).join(''), '16px'));
  };

  /* ---------------------------------------------------------------------
     CA-05 PersonCard · v1 · Cards
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {cols, topBorder, cards:[{initials, name, role, text, tags, why, whyLabel, color}]} */
  V.PersonCard = function (t, p) {
    return mount(t, grid(p.cols || p.cards.length, p.cards.map(function (k) {
      return '<article class="vac-person' + (p.topBorder ? ' top' : '') + '" style="--c:' + c(k.color) + '"><div class="hd"><span class="vac-av" style="color:' + I.onFill(k.color) + '">' + k.initials + '</span><div><h4>' + k.name + '</h4><p class="role">' + k.role + '</p></div></div><p>' + k.text + '</p>' + (k.tags ? '<div class="vac-tags">' + k.tags.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' : '') + (k.why ? '<p class="why">' + (k.whyLabel ? '<b>' + k.whyLabel + '</b> ' : '') + k.why + '</p>' : '') + '</article>';
    }).join(''), '12px'));
  };

  /* ---------------------------------------------------------------------
     CA-06 RankedScorecard · v1 · Cards
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {items:[{rank, name, type, color, chip:{kind,text}, line, rows:[[k,v]], scores:[{label, n}], of, total, totalOf}], disc:false} */
  V.RankedScorecard = function (t, p) {
    return mount(t, '<ol style="list-style:none;margin:0;padding:0;display:grid;gap:10px">' + p.items.map(function (k) {
      var tot = k.total != null ? k.total : (k.scores || []).reduce(function (a, s) { return a + s.n; }, 0);
      return '<li class="vac-rank" style="--c:' + c(k.color) + '"><span class="n' + (p.disc ? ' disc' : '') + '"' + (p.disc ? ' style="color:' + I.onFill(k.color) + '"' : '') + '>' + k.rank + '</span><div><h4>' + k.name + (k.type ? '<span class="ty">' + k.type + '</span>' : '') + (k.chip ? badge(k.chip.kind, k.chip.text) : '') + '</h4>' + (k.line ? '<p class="line">' + k.line + '</p>' : '') + (k.rows ? '<dl>' + k.rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>' : '') + '</div><div class="vac-pipline" style="grid-template-columns:auto auto">' + (k.scores || []).map(function (s) { return '<span style="color:var(--text);font-size:var(--fs-sm, 12px)">' + s.label + '</span>' + pips(s.n, k.of || 5, { color: k.color }); }).join('') + '</div>' + (p.showTotal === false ? '<span></span>' : '<div class="tot">' + tot + '<small>of ' + (k.totalOf || (k.scores || []).length * (k.of || 5)) + '</small></div>') + '</li>';
    }).join('') + '</ol>');
  };

  /* ---------------------------------------------------------------------
     CA-07 CriteriaCard · v1 · Cards
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {items:[{n, title, sub, score, of, evidence:[...], gap, bridge}]} */
  V.CriteriaCard = function (t, p) {
    return mount(t, '<div style="display:grid;gap:14px">' + p.items.map(function (k) {
      return '<article class="vac-crit"><div class="hd"><span class="no">' + k.n + '</span><div><h4>' + k.title + '</h4>' + (k.sub ? '<p>' + k.sub + '</p>' : '') + '</div><div class="rd">Your readiness ' + pips(k.score, k.of || 5, { shape: 'sq' }) + '<b>' + k.score + ' of ' + (k.of || 5) + '</b></div></div><div class="bd"><div><h6>Your evidence</h6><ul class="ev">' + k.evidence.map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ul></div><div class="gb"><div class="g"><h6>Gap they may probe</h6><p>' + k.gap + '</p></div><div class="b"><h6>Your bridge</h6><p>' + k.bridge + '</p></div></div></div></article>';
    }).join('') + '</div>');
  };

  /* ---------------------------------------------------------------------
     CA-08 ComparatorPanel · v1 · Cards
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {options:[{id, name, color, meta, stats:[{value,label}], theirs:[...], ours:[...], line, theirsLabel, oursLabel}], current} */
  V.ComparatorPanel = function (t, p) {
    var root = I.el(t), cur = p.current || p.options[0].id;
    function draw() {
      var o = p.options.filter(function (x) { return x.id === cur; })[0];
      mount(root, '<div class="vac-chips" role="group" aria-label="Choose one to compare">' + p.options.map(function (x) { return '<button type="button" class="vac-chip" data-id="' + x.id + '" aria-pressed="' + (x.id === cur) + '" style="--sw:' + c(x.color) + '"><i></i>' + x.name + '</button>'; }).join('') + '</div>' +
        '<article class="vac-comp" style="--c:' + c(o.color) + '" aria-live="polite"><div class="hd"><h4>' + o.name + '</h4><span>' + o.meta + '</span></div><div class="vac-stats" style="--n:' + o.stats.length + '">' + o.stats.map(function (s) { return '<div class="vac-stat"><b>' + s.value + '</b><span>' + s.label + '</span></div>'; }).join('') + '</div><div class="vac-tri"><div class="th"><h6>' + (p.theirsLabel || 'Their edge') + '</h6>' + ul(o.theirs) + '</div><div class="me"><h6>' + (p.oursLabel || 'Our edge') + '</h6>' + ul(o.ours) + '</div><div><h6>Line to use</h6><p>“' + o.line + '”</p></div></div></article>');
      root.querySelector('.vac-chips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { cur = b.dataset.id; draw(); } });
    }
    draw(); return root;
  };

  /* ---------------------------------------------------------------------
     CA-09 ConceptCard · v1 · Cards
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {cols, cards:[{n, title, line, color, tags:[{text, lead}], scores:[{label, n, of}], pitch, details:[{h, p, risk}]}]} */
  V.ConceptCard = function (t, p) {
    return mount(t, grid(p.cols || 2, p.cards.map(function (k) {
      return '<article class="vac-idea" style="--c:' + c(k.color) + '"><div class="hd"><span class="n" style="color:' + I.onFill(k.color) + '">' + k.n + '</span><div><h4>' + k.title + '</h4><p>' + k.line + '</p></div></div><div class="vac-tags">' + (k.tags || []).map(function (x) { return '<span' + (x.lead ? ' class="lead"' : '') + '>' + x.text + '</span>'; }).join('') + '</div><div class="sc">' + k.scores.map(function (s) { return '<div>' + s.label + pips(s.n, s.of || 5, { shape: 'dot' }) + '</div>'; }).join('') + '</div><p class="pitch">“' + k.pitch + '”</p>' + (k.details ? '<details><summary>' + (k.detailsLabel || 'Show who, problem, buyer, first test and risks') + '</summary><div class="g2">' + k.details.map(function (d) { return '<div' + (d.risk ? ' class="risk"' : '') + '><h6>' + d.h + '</h6><p>' + d.p + '</p></div>'; }).join('') + '</div></details>' : '') + '</article>';
    }).join(''), '16px'));
  };

  /* ---------------------------------------------------------------------
     CA-10 SignalPanels · v2 · Cards
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {up:{title, items:[[dt, dd]] | list:[...]}, down:{...}}
     v2 variant:'balance' {up:{title, lines:[...], caption}, down:{...}, middle:{kicker, list:[...]}, foot} — two poles on a beam, "where you stand" in the middle */
  V.SignalPanels = function (t, p) {
    if (p.variant === 'balance') {
      function pole(s, cls) { return '<div class="pole ' + cls + '"><h4>' + s.title + '</h4>' + (s.lines || []).map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div>'; }
      return mount(t, '<div class="vac-bal"><div class="row">' + pole(p.up, 'up') + '<div class="mid"><p class="k">' + (p.middle.kicker || 'Where you stand') + '</p><ol>' + p.middle.list.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div>' + pole(p.down, 'dn') + '</div><div class="beam" aria-hidden="true"></div><div class="caps"><span class="up">' + (p.up.caption || '') + '</span><span class="dn">' + (p.down.caption || '') + '</span></div><div class="fulcrum" aria-hidden="true"></div>' + (p.foot ? '<p class="vac-note" style="text-align:center">' + p.foot + '</p>' : '') + '</div>');
    }
    function side(s, cls) { return '<section class="' + cls + '"><h4>' + s.title + '</h4>' + (s.items ? '<dl>' + s.items.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>' : ul(s.list)) + '</section>'; }
    return mount(t, '<div class="vac-sig">' + side(p.up, 'up') + side(p.down, 'dn') + '</div>');
  };

  /* ---------------------------------------------------------------------
     CA-11 QuoteCard · v1 · Cards
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {cards:[{variant:'dark'|'tint', title, quote, then}]} */
  V.QuoteCard = function (t, p) { return mount(t, grid(p.cards.length, p.cards.map(function (k) { return '<blockquote class="vac-quote ' + (k.variant || 'dark') + '" style="margin:0"><h4>' + k.title + '</h4><p>“' + k.quote + '”</p>' + (k.then ? '<p class="then">' + k.then + '</p>' : '') + '</blockquote>'; }).join(''), '14px')); };

  /* ---------------------------------------------------------------------
     CA-12 DashedCallout · v1 · Cards
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {tag, title, pitch, cards:[{title, items, color}], foot} */
  V.DashedCallout = function (t, p) {
    return mount(t, '<aside class="vac-dash"><span class="tag">' + p.tag + '</span><h3>' + p.title + '</h3><p class="pitch">“' + p.pitch + '”</p>' + (p.cards ? grid(p.cards.length, p.cards.map(function (k) { return '<div class="vac-col card" style="--c:' + c(k.color || 'ok') + ';border-top-width:3px;padding:12px 14px"><h4 style="font-size:var(--fs-base-plus, 14.5px);margin-bottom:6px">' + k.title + '</h4>' + ul(k.items) + '</div>'; }).join(''), '12px') : '') + (p.foot ? '<p class="foot">' + p.foot + '</p>' : '') + '</aside>');
  };

  /* ---------------------------------------------------------------------
     CA-13 PricingTiers · v1 · Cards
     First logged from Physitrack Prep Guide, OrthoPath prototype.
     --------------------------------------------------------------------- */
  /* ---------- CA-13 PricingTiers ----------
     props: {tiers:[{name, who, price, unit, color, featured, flag, includes:[...], addonsLabel, addons:[...], foot}], compact} */
  V.PricingTiers = function (t, p) {
    return mount(t, '<div class="vac-tiers' + (p.compact ? ' compact' : '') + '" style="--n:' + p.tiers.length + '">' + p.tiers.map(function (k) {
      return '<article class="vac-tier' + (k.featured ? ' hot' : '') + '" style="--c:' + c(k.color || 'accent') + '">' + (k.flag ? '<em class="flag" style="color:' + I.onFill(k.color || 'accent') + '">' + k.flag + '</em>' : '') + (k.kicker ? '<p class="k">' + k.kicker + '</p>' : '') + '<h4>' + k.name + '</h4>' + (k.who ? '<p class="who">' + k.who + '</p>' : '') + '<p class="pr"><b>' + k.price + '</b><span>' + (k.unit || '') + '</span></p>' + (k.includes ? '<ul class="inc">' + k.includes.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') + (k.addons && k.addons.length ? '<h6>' + (k.addonsLabel || 'Usage and add-ons') + '</h6><ul class="add">' + k.addons.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') + (k.foot ? '<p class="ft">' + k.foot + '</p>' : '') + '</article>';
    }).join('') + '</div>');
  };

  /* ---------------------------------------------------------------------
     CA-14 DraftCard · v1 · Cards
     First logged from Physitrack Prep Guide, OrthoPath prototype.
     --------------------------------------------------------------------- */
  /* ---------- CA-14 DraftCard ----------
     props: {kicker, title, meta, variant:'note'|'message'|'sbar', sections:[{h, tiles:[{label, value, tag, tone}], text, list:[{text, owner, tone}], chips:[{text, tone}]}],
             message:{text, chips:[...]}, sbar:[{k, h, text}], foot, copyText, reviewed, onReview(bool)} */
  V.DraftCard = function (t, p) {
    var v = p.variant || 'note', body = '';
    if (v === 'message') body = '<div class="vac-dc-msg"><p>' + p.message.text + '</p></div>' + (p.message.chips ? '<div class="vac-tags">' + p.message.chips.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' : '');
    else if (v === 'sbar') body = '<ol class="vac-dc-sbar">' + p.sbar.map(function (r, i) { return '<li' + (i === p.sbar.length - 1 ? ' class="rec"' : '') + '><b aria-hidden="true">' + r.k + '</b><div><small>' + r.h + '</small><p>' + r.text + '</p></div></li>'; }).join('') + '</ol>';
    else body = (p.sections || []).map(function (sc) {
      return '<section><h6>' + sc.h + '</h6>' + (sc.tiles ? '<div class="vac-dc-tiles">' + sc.tiles.map(function (k) { return '<div><small>' + k.label + '</small><b>' + k.value + '</b>' + (k.tag ? '<em class="' + (k.tone || '') + '">' + k.tag + '</em>' : '') + '</div>'; }).join('') + '</div>' : '') + (sc.text ? '<p class="tx">' + sc.text + '</p>' : '') + (sc.list ? '<ul class="vac-dc-list">' + sc.list.map(function (x) { return '<li><i class="' + (x.tone || '') + '" aria-hidden="true"></i><span>' + x.text + '</span>' + (x.owner ? '<em>' + x.owner + '</em>' : '') + '</li>'; }).join('') + '</ul>' : '') + (sc.chips ? '<div class="vac-dc-chips">' + sc.chips.map(function (x) { return badge(x.tone || 'ok', x.text); }).join('') + '</div>' : '') + '</section>';
    }).join('');
    var r = mount(t, '<article class="vac-dc' + (p.reviewed ? ' done' : '') + '"><header><div><p class="k">' + p.kicker + '</p><h4>' + p.title + '</h4>' + (p.meta ? '<p class="meta">' + p.meta + '</p>' : '') + '</div><div class="act"><button type="button" class="vac-btn" data-copy>Copy</button><button type="button" class="vac-btn" data-rev aria-pressed="' + !!p.reviewed + '">' + (p.reviewed ? 'Reviewed ✓' : 'Mark reviewed') + '</button></div></header>' + body + (p.foot ? '<p class="foot">' + p.foot + '</p>' : '') + '</article>');
    r.querySelector('[data-copy]').addEventListener('click', function (e) { var b = e.currentTarget, text = p.copyText || r.querySelector('.vac-dc').innerText; try { navigator.clipboard.writeText(text).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1400); }, function () { b.textContent = 'Copy failed'; }); } catch (err) { b.textContent = 'Copy failed'; } });
    r.querySelector('[data-rev]').addEventListener('click', function (e) { var b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Reviewed ✓' : 'Mark reviewed'; r.querySelector('.vac-dc').classList.toggle('done', on); p.onReview && p.onReview(on); });
    return r;
  };

  /* ---------------------------------------------------------------------
     CA-15 FindingCard · v1 · Cards
     First logged from Utilization Intelligence prototype.
     --------------------------------------------------------------------- */
  /* ---------- CA-15 FindingCard ----------
     props: {title, severity, rule, affects, scope:[...], body, action, upside:{value, note}, exposure:{value, note},
             owners:[...], owner?, steps:[...], done:[i], routesTo, link?:{text, href}, onChange(state)} */
  V.FindingCard = function (t, p) {
    var done = (p.done || []).slice(), sid = 'fc' + Math.random().toString(36).slice(2, 7);
    var h = '<article class="vac-fc ' + (SEV[p.severity] || SEV.low).k + '"><header><div><h4>' + p.title + '</h4><p class="ru">' + (p.rule ? 'Rule: ' + p.rule : '') + (p.affects ? '<i aria-hidden="true">·</i>' + p.affects : '') + '</p></div><div class="tg"><span class="vac-pill" data-st></span>' + sevPill(p.severity) + '</div></header>' +
      (p.scope ? '<p class="sc"><b>Scope</b>' + p.scope.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</p>' : '') +
      (p.body ? '<p class="bd">' + p.body + '</p>' : '') +
      (p.action ? '<div class="ac"><small>Recommended action</small><p>' + p.action + '</p></div>' : '') +
      (p.upside || p.exposure ? '<div class="ue">' + (p.upside ? '<div class="up"><small>Modeled upside if addressed</small><b>' + p.upside.value + '</b>' + (p.upside.note ? '<p>' + p.upside.note + '</p>' : '') + '</div>' : '') + (p.exposure ? '<div class="ex"><small>Modeled exposure if not</small><b>' + p.exposure.value + '</b>' + (p.exposure.note ? '<p>' + p.exposure.note + '</p>' : '') + '</div>' : '') + '</div>' : '') +
      '<div class="wf">' + (p.owners ? '<label class="ow"><span>Owner</span><select data-ow><option value="">Unassigned</option>' + p.owners.map(function (o) { return '<option' + (o === p.owner ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></label>' : '') +
      (p.steps ? '<div class="pg"><span id="' + sid + '" data-pg></span><span class="bar" aria-hidden="true"><i data-bar></i></span></div>' : '') + '</div>' +
      (p.steps ? '<ul class="stp" aria-labelledby="' + sid + '">' + p.steps.map(function (s, i) { return '<li><label><input type="checkbox" data-i="' + i + '"' + (done.indexOf(i) >= 0 ? ' checked' : '') + '><span>' + s + '</span></label></li>'; }).join('') + '</ul>' : '') +
      '<footer><span>' + (p.routesTo ? 'Routes to <b>' + p.routesTo + '</b>' : '') + '</span>' + (p.link ? '<a class="vac-btn" href="' + esc(p.link.href || '#') + '">' + p.link.text + ' →</a>' : '') + '</footer></article>';
    var r = mount(t, h);
    function sync() {
      var n = done.length, tot = (p.steps || []).length, ow = r.querySelector('[data-ow]'), owner = ow ? ow.value : null;
      var st = tot && n === tot ? ['Done', 'ok'] : n || owner ? ['In progress', 'accent'] : ['Not started', ''];
      var sp = r.querySelector('[data-st]'); sp.className = 'vac-pill ' + st[1]; sp.textContent = st[0];
      if (tot) { r.querySelector('[data-pg]').textContent = n + ' of ' + tot + ' steps complete'; r.querySelector('[data-bar]').style.width = (100 * n / tot) + '%'; }
      r.querySelector('.vac-fc').classList.toggle('done', !!tot && n === tot);
      return { owner: owner, done: done.slice(), status: st[0] };
    }
    r.addEventListener('change', function (e) {
      var i = e.target.dataset.i; if (i != null) { i = +i; if (e.target.checked) { if (done.indexOf(i) < 0) done.push(i); } else done = done.filter(function (x) { return x !== i; }); }
      var s = sync(); p.onChange && p.onChange(s);
    });
    sync(); return r;
  };

  /* ---------------------------------------------------------------------
     CA-16 ChartCard · v1 · Cards
     First logged from ST Product Marketing Hub.
     --------------------------------------------------------------------- */
  /* ---------- CA-16 ChartCard ----------
     {kicker?, title, caption?, body: html | function(el), plain?, plainLabel?:'In plain terms', note?:{label, text}, terms?:[text], source?:{text, href?, detail?, kind?, grade?}, table?:{head:[..], rows:[[..]]}, actions?:[{text, onClick?}]} */
  V.ChartCard = function (t, p) {
    var id = uid_b13('cc'), src = p.source;
    var root = mount(t, '<article class="vac-ccard"><header><p class="k">' + (p.kicker || '') + '</p>' + (p.table ? '<button type="button" class="vac-b secondary sm tg" aria-expanded="false" aria-controls="' + id + 't">Show table</button>' : '') + '</header><h4>' + p.title + '</h4>' + (p.caption ? '<p class="cap">' + p.caption + '</p>' : '') +
      '<div class="bd" data-body></div>' + (p.table ? '<div class="tb" id="' + id + 't" hidden><table><thead><tr>' + p.table.head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + p.table.rows.map(function (r) { return '<tr>' + r.map(function (x, i) { return i ? '<td>' + x + '</td>' : '<th scope="row">' + x + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' : '') +
      (p.plain ? '<div class="pl"><b>' + (p.plainLabel || 'In plain terms') + ':</b> ' + p.plain + '</div>' : '') + (p.note ? '<div class="nt"><b>' + p.note.label + ':</b> ' + p.note.text + '</div>' : '') +
      (p.terms ? '<p class="tm"><span>Terms</span>' + p.terms.map(function (x) { return '<em>' + x + '</em>'; }).join('') + '</p>' : '') +
      (src ? '<footer>' + (src.href ? '<a href="' + esc(src.href) + '">' + src.text + '</a>' : '<span class="st">' + src.text + '</span>') + (src.detail ? '<span>' + src.detail + '</span>' : '') + (src.kind ? '<span>' + src.kind + '</span>' : '') + (src.grade ? '<span class="gr g' + src.grade + '" role="img" aria-label="Check grade ' + src.grade + '" title="Check grade ' + src.grade + '">' + src.grade + '</span>' : '') + '</footer>' : '') +
      (p.actions ? '<p class="ac">' + p.actions.map(function (a, i) { return '<button type="button" class="vac-b ghost sm" data-a="' + i + '">' + a.text + '</button>'; }).join('') + '</p>' : '') + '</article>');
    var body = root.querySelector('[data-body]');
    if (typeof p.body === 'function') p.body(body); else body.innerHTML = p.body || '';
    root.addEventListener('click', function (e) {
      var b = e.target.closest('.tg'); if (b) { var on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); b.textContent = on ? 'Hide table' : 'Show table'; root.querySelector('#' + id + 't').hidden = !on; }
      var a = e.target.closest('[data-a]'); if (a && p.actions[a.dataset.a].onClick) p.actions[a.dataset.a].onClick(a);
    });
    return root;
  };

  /* ---------------------------------------------------------------------
     CA-17 AssetCard · v1 · Cards
     First logged from ST Product Marketing Hub.
     --------------------------------------------------------------------- */
  /* ---------- CA-17 AssetCard ----------
     {groups?:[{id, name, sub?}], cols?:3, cards:[{group?, kicker, title, text?, thumb?:{type:'deck'|'flyer'|'doc'|'sheet', label?, img?}, status?:{kind, text}, meta?:[text], formats?:[text], href?}]} */
  V.AssetCard = function (t, p) {
    var TI = { deck: 'compare', flyer: 'doc', doc: 'book', sheet: 'grid' };
    function card(k) {
      var th = k.thumb || {}, tag = k.href ? 'a href="' + esc(k.href) + '"' : 'div';
      return '<article class="vac-asset"><' + tag + ' class="th' + (th.img ? '' : ' ph') + '"' + (k.href ? '' : '') + '>' + (th.img ? '<img src="' + esc(th.img) + '" alt="' + esc('First page of ' + strip_b13(k.title)) + '">' : icon(TI[th.type] || 'doc', 'big') + '<span>' + (th.label || '') + '</span>') + '</' + (k.href ? 'a' : 'div') + '><div class="bd"><p class="k">' + k.kicker + '</p><h4>' + k.title + '</h4>' + (k.text ? '<p class="tx">' + k.text + '</p>' : '') +
        '<p class="mt">' + (k.status ? '<span class="vac-pill ' + (k.status.kind || 'ok') + '">' + k.status.text + '</span>' : '') + (k.meta || []).map(function (m) { return '<span>' + m + '</span>'; }).join('<span aria-hidden="true">·</span>') + '</p>' + (k.formats ? '<p class="fm"><span class="vac-sr">Formats: </span>' + k.formats.map(function (f) { return '<em>' + f + '</em>'; }).join('') + '</p>' : '') + '</div></article>';
    }
    var cols = p.cols || 3, h;
    if (p.groups) h = p.groups.map(function (g) { var cs = p.cards.filter(function (k) { return k.group === g.id; }); return cs.length ? '<section class="vac-agrp"><header><h3>' + g.name + '</h3>' + (g.sub ? '<p>' + g.sub + '</p>' : '') + '<span>' + cs.length + ' asset' + (cs.length === 1 ? '' : 's') + '</span></header><div class="vac-agrid" style="--n:' + cols + '">' + cs.map(card).join('') + '</div></section>' : ''; }).join('');
    else h = '<div class="vac-agrid" style="--n:' + cols + '">' + p.cards.map(card).join('') + '</div>';
    return mount(t, '<div class="vac-assets">' + h + '</div>');
  };


  /* ---------------------------------------------------------------------
     CA-18 BeforeAfter · v1 · Cards
     First logged from gap fills, round 3. Layers, newest checked first:
       · variant 'panels': any content in each side (onBefore / onAfter) with a list of what changed
       · otherwise: the default renderer (two lists with each change marked)
     --------------------------------------------------------------------- */
  (function () {
    var TAG = { added: ['ok', 'Added'], removed: ['warn', 'Removed'], changed: ['accent', 'Changed'] };
    function tag(ch) { return TAG[ch] ? badge(TAG[ch][0], TAG[ch][1]) : ''; }
    function summary(list) {
      var n = { added: 0, removed: 0, changed: 0 }; list.forEach(function (x) { if (n[x.change] != null) n[x.change]++; });
      var parts = ['added', 'removed', 'changed'].filter(function (k) { return n[k]; }).map(function (k) { return badge(TAG[k][0], n[k] + ' ' + TAG[k][1].toLowerCase()); });
      return parts.length ? '<div class="sum">' + parts.join('') + '</div>' : '';
    }
    function side(s, cls, body) { return '<section class="side ' + cls + '"><header><b>' + (s.label || (cls === 'b' ? 'Before' : 'After')) + '</b>' + (s.caption ? '<span>' + s.caption + '</span>' : '') + '</header>' + body + '</section>'; }
    function item(x) { return '<li class="' + (x.change || 'same') + '"><div><span class="tx">' + x.text + '</span>' + tag(x.change) + '</div>' + (x.note ? '<p>' + x.note + '</p>' : '') + '</li>'; }
    function wrap(p, inner, all) { return '<div class="vac-ba">' + (p.title ? '<h3 class="vac-h3">' + p.title + (p.caption ? '<small>' + p.caption + '</small>' : '') + '</h3>' : '') + summary(all) + inner + '</div>'; }
    /* ---------- CA-18 BeforeAfter ----------
       {title?, caption?, before:{label?, caption?, items:[{text, change?:'removed'|'changed', note?}]}, after:{label?, caption?, items:[{text, change?:'added'|'changed', note?}]}}
       variant 'panels': {variant:'panels', before:{label?, caption?}, after:{...}, onBefore(el), onAfter(el), changes:[{change, text}]} */
    function lists(t, p) {
      var b = p.before || {}, a = p.after || {}, all = (b.items || []).filter(function (x) { return x.change === 'removed'; }).concat((a.items || []).filter(function (x) { return x.change !== 'removed'; }));
      return mount(t, wrap(p, '<div class="cols">' + side(b, 'b', '<ul>' + (b.items || []).map(item).join('') + '</ul>') + '<span class="arr" aria-hidden="true">→</span>' + side(a, 'a', '<ul>' + (a.items || []).map(item).join('') + '</ul>') + '</div>', all));
    }
    function panels(t, p) {
      var ib = nid('bab'), ia = nid('baa'), ch = p.changes || [];
      var r = mount(t, wrap(p, '<div class="cols">' + side(p.before || {}, 'b', '<div class="pn" id="' + ib + '"></div>') + '<span class="arr" aria-hidden="true">→</span>' + side(p.after || {}, 'a', '<div class="pn" id="' + ia + '"></div>') + '</div>' +
        (ch.length ? '<div class="chg"><b>What changed</b><ul>' + ch.map(function (x) { return '<li>' + tag(x.change) + '<span>' + x.text + '</span></li>'; }).join('') + '</ul></div>' : ''), ch));
      if (p.onBefore) p.onBefore(r.querySelector('#' + ib));
      if (p.onAfter) p.onAfter(r.querySelector('#' + ia));
      return r;
    }
    V.BeforeAfter = layers([lists, { when: function (p) { return p.variant === 'panels'; }, render: function (t, p) { return panels(t, p); } }]);
  })();
  /* ---------------------------------------------------------------------
     LT-01 DataTable · v7 · Lists & tables
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: variant 'tree' (rows inside rows with subtotals; expand and collapse buttons)
           when p.variant === 'tree'
       · build 9, gap fills, round 2: {spark:{values, color?, format?, label?}} — an inline sparkline with its last value; sorts by the last value
           when p.rows && p.variant !== 'terms'
       · build 7, SimpleTherapy decks: {scale:{options, value, tones?}} — an ordinal rating where the filled cell carries the value
           when p.rows && p.variant !== 'terms'
       · build 5, Job Lead Tracker: search box, plus {steps} and {grade} cells
           when p.rows && p.variant !== 'terms'
       · build 4, Utilization Intelligence prototype: cell types {delta}, {bar}, {band}, turned into text + sort keys before the v2 renderer runs
           when p.rows && p.variant !== 'terms'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  (function () {
    function uid_b7(p) { return p + Math.random().toString(36).slice(2, 7); }
    function strip(s) { return String(s == null ? '' : s).replace(/<[^>]+>/g, ' '); }
    V.DataTable = layers([
      /* props: {cols:[{name, w, color, sort:'num'|'text', align}], rows:[{cells:[...], hl, group}], summary:[{kind, text, count}], rowHeader:true, tint:false}
         cell: string | {text, sub} | {badge:{kind,text}} | v2: {pill:{text, tone}} | {score:n} | {risk:{pct, tier}} | {link:{text, href, sub}} | {sort:value, ...}
         v2 interactive: sortable:true, filters:[{col, label, options:[...]}], pageSize, groups:{key:{label, sub}} (rows carry group), groupOrder:[...]
         v2 variant:'terms' {items:[[term, definition]], cols:2, code:false} */
      function (t, p) {
        if (p.variant === 'terms') return mount(t, '<dl class="vac-terms' + (p.code ? ' code' : '') + '" style="--n:' + (p.cols || 2) + '">' + p.items.map(function (k) { return '<div><dt>' + k[0] + '</dt><dd>' + k[1] + '</dd></div>'; }).join('') + '</dl>');
        function cellHtml(cell) {
          if (cell == null) return '';
          if (typeof cell === 'string' || typeof cell === 'number') return String(cell);
          if (cell.badge) return badge(cell.badge.kind, cell.badge.text);
          if (cell.pill) return '<span class="vac-pill ' + (cell.pill.tone || '') + '">' + cell.pill.text + '</span>';
          if (cell.score != null) { var tn = cell.score >= 60 ? 'ok' : cell.score >= 45 ? 'mid' : 'warn'; return '<span class="vac-pill ' + tn + '" aria-label="Score ' + cell.score + '">' + cell.score + '</span>'; }
          if (cell.risk) { var tr = cell.risk.tier || (cell.risk.pct >= 40 ? 'High' : cell.risk.pct >= 20 ? 'Elevated' : 'Low'); return '<span class="vac-pill out ' + ({ High: 'warn', Elevated: 'mid', Low: 'ok' }[tr] || '') + '">' + cell.risk.pct + '% ' + tr + '</span>'; }
          if (cell.link) return '<a class="vac-tlink" href="' + esc(cell.link.href || '#') + '">→ ' + cell.link.text + '</a>' + (cell.link.sub ? '<small>' + cell.link.sub + '</small>' : '');
          return (cell.text || '') + (cell.sub ? '<small>' + cell.sub + '</small>' : '');
        }
        var interactive = p.sortable || p.filters || p.pageSize || p.groups;
        if (!interactive) {
          var tpl = p.cols.map(function (k) { return k.w || '1fr'; }).join(' ');
          var h = (p.summary ? '<div class="vac-sum">' + p.summary.map(function (s) { return '<span>' + badge(s.kind, s.text) + '<b>' + s.count + '</b> ' + (s.unit || 'items') + '</span>'; }).join('') + '</div>' : '') + '<div class="vac-tbl" role="table" style="grid-template-columns:' + tpl + '">' + p.cols.map(function (k) { return '<div class="th' + (k.color ? ' c' : '') + '" role="columnheader"' + (k.color ? ' style="--hc:' + c(k.color) + '"' : '') + '>' + k.name + '</div>'; }).join('');
          p.rows.forEach(function (r) {
            r.cells.forEach(function (cell, j) {
              var cls = 'td' + (j === 0 && p.rowHeader === 'plain' ? ' rh' : j === 0 ? ' n' : '') + (r.hl ? ' hl' : '') + (p.cols[j].color && j > 0 ? ' tint' : ''), st = p.cols[j].color ? ' style="--hc:' + c(p.cols[j].color) + '"' : '';
              h += '<div class="' + cls + '" role="cell"' + st + '>' + cellHtml(cell) + '</div>';
            });
          });
          return mount(t, h + '</div>');
        }
        var root = I.el(t), sortCol = null, dir = 1, page = 0, filt = {};
        function key(cell) { if (cell == null) return ''; if (typeof cell !== 'object') return cell; if (cell.sort != null) return cell.sort; if (cell.score != null) return cell.score; if (cell.risk) return cell.risk.pct; return (cell.text || (cell.pill && cell.pill.text) || (cell.badge && cell.badge.text) || (cell.link && cell.link.text) || ''); }
        function draw() {
          var rows = p.rows.filter(function (r) { return Object.keys(filt).every(function (j) { return !filt[j] || String(key(r.cells[j])).indexOf(filt[j]) === 0 || (r.filter && r.filter[j] === filt[j]); }); });
          if (sortCol != null) { var num = p.cols[sortCol].sort === 'num'; rows = rows.slice().sort(function (a, b) { var x = key(a.cells[sortCol]), y = key(b.cells[sortCol]); return (num ? (parseFloat(x) || 0) - (parseFloat(y) || 0) : String(x).localeCompare(String(y))) * dir; }); }
          var total = rows.length, ps = p.pageSize || total || 1, pages = Math.max(1, Math.ceil(total / ps)); if (page >= pages) page = pages - 1;
          var shown = p.pageSize ? rows.slice(page * ps, page * ps + ps) : rows;
          var head = '<tr>' + p.cols.map(function (k, j) { var srt = p.sortable && k.sort !== false; return '<th scope="col"' + (k.w ? ' style="width:' + k.w + '"' : '') + (srt ? ' aria-sort="' + (sortCol === j ? (dir > 0 ? 'ascending' : 'descending') : 'none') + '"' : '') + '>' + (srt ? '<button type="button" data-s="' + j + '">' + k.name + '<i aria-hidden="true">' + (sortCol === j ? (dir > 0 ? '▲' : '▼') : '↕') + '</i></button>' : k.name) + '</th>'; }).join('') + '</tr>';
          var body = '', order = p.groups ? (p.groupOrder || Object.keys(p.groups)) : [null];
          order.forEach(function (g) { var rs = shown.filter(function (r) { return g == null || r.group === g; }); if (g != null && rs.length) body += '<tr class="grp"><th colspan="' + p.cols.length + '" scope="rowgroup">' + p.groups[g].label + ' · ' + rs.length + (p.groups[g].sub ? '<small>' + p.groups[g].sub + '</small>' : '') + '</th></tr>'; rs.forEach(function (r) { body += '<tr' + (r.hl ? ' class="hl"' : '') + '>' + r.cells.map(function (cell, j) { return (j === 0 ? '<th scope="row">' : '<td' + (p.cols[j].align ? ' style="text-align:' + p.cols[j].align + '"' : '') + '>') + cellHtml(cell) + (j === 0 ? '</th>' : '</td>'); }).join('') + '</tr>'; }); });
          var fl = p.filters ? '<div class="vac-dtf">' + p.filters.map(function (f, i) { return '<label><span>' + f.label + '</span><select data-f="' + f.col + '"><option value="">All</option>' + f.options.map(function (o) { return '<option' + (filt[f.col] === o ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></label>'; }).join('') + '<button type="button" class="vac-btn" data-reset>Reset filters</button></div>' : '';
          var pager = p.pageSize ? '<div class="vac-dtp"><span>Showing ' + (total ? page * ps + 1 : 0) + '–' + Math.min(total, page * ps + ps) + ' of ' + total + '</span><span><button type="button" class="vac-btn" data-pg="-1"' + (page === 0 ? ' disabled' : '') + '>‹ Prev</button> Page ' + (page + 1) + ' of ' + pages + ' <button type="button" class="vac-btn" data-pg="1"' + (page >= pages - 1 ? ' disabled' : '') + '>Next ›</button></span></div>' : '';
          mount(root, fl + '<div class="vac-dt-wrap"><table class="vac-dt"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>' + pager + '<p class="vac-sr" aria-live="polite">' + total + ' rows</p>');
          root.querySelectorAll('[data-s]').forEach(function (b) { b.addEventListener('click', function () { var j = +b.dataset.s; dir = sortCol === j ? -dir : 1; sortCol = j; draw(); root.querySelector('[data-s="' + j + '"]').focus(); }); });
          root.querySelectorAll('[data-f]').forEach(function (s) { s.addEventListener('change', function () { filt[s.dataset.f] = s.value; page = 0; draw(); root.querySelector('[data-f="' + s.dataset.f + '"]').focus(); }); });
          var rsb = root.querySelector('[data-reset]'); if (rsb) rsb.addEventListener('click', function () { filt = {}; page = 0; draw(); });
          root.querySelectorAll('[data-pg]').forEach(function (b) { b.addEventListener('click', function () { page += +b.dataset.pg; draw(); var nb = root.querySelector('[data-pg="' + b.dataset.pg + '"]'); if (nb && !nb.disabled) nb.focus(); }); });
        }
        draw(); return root;
      },
      /* LT-01 DataTable v3: cell types {delta}, {bar}, {band}, turned into text + sort keys before the v2 renderer runs */
      { when: function (p) { return p.rows && p.variant !== 'terms'; },
        render: function (t, p, older) {
          function conv(cell) {
            if (!cell || typeof cell !== 'object') return cell;
            if (cell.delta) { var d = cell.delta, v = d.v, up = v > 0, good = d.good === 'down' ? !up : up, tone = v === 0 || d.good === 'none' ? '' : good ? 'ok' : 'warn'; return { text: '<span class="vac-delta ' + tone + '"><i aria-hidden="true">' + (v > 0 ? '▲' : v < 0 ? '▼' : '•') + '</i>' + (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v), d.format || { suffix: '%', decimals: 1 }) + '<span class="vac-sr">' + (tone === 'ok' ? ' better' : tone === 'warn' ? ' worse' : '') + '</span></span>', sort: v }; }
            if (cell.bar) { var b = cell.bar, w = Math.max(2, 100 * Math.abs(b.v) / (b.max || 1)); return { text: '<span class="vac-ibar"><i style="width:' + w + '%;background:' + c(b.color || (b.v < 0 ? 'warn' : 'accent')) + '" aria-hidden="true"></i><b>' + (b.text != null ? b.text : b.v) + '</b></span>', sort: b.v }; }
            if (cell.band) { var bd = cell.band, k = bd.bands.filter(function (x) { return bd.v <= x.max; })[0] || bd.bands[bd.bands.length - 1]; return { text: '<span class="vac-bcell" style="background:' + c(k.color) + ';color:' + I.onFill(k.color) + '">' + fmt(bd.v, bd.format || {}) + '</span><span class="vac-bw">' + k.label + '</span>', sort: bd.v }; }
            return cell;
          }
          var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; });
          q.rows = p.rows.map(function (r) { var o = {}; Object.keys(r).forEach(function (k) { o[k] = r[k]; }); o.cells = r.cells.map(conv); return o; });
          return older(t, q);
        } },
      /* LT-01 DataTable v4: search box, plus {steps} and {grade} cells */
      { when: function (p) { return p.rows && p.variant !== 'terms'; },
        render: function (t, p, older) {
          function conv(cell) {
            if (!cell || typeof cell !== 'object') return cell;
            if (cell.steps) { var s = cell.steps, pips = ''; for (var i = 0; i < s.of; i++) pips += '<i class="' + (i < s.n ? 'on' : '') + '"></i>'; return { text: '<span class="vac-stg" role="img" aria-label="' + esc((s.label || 'Stage') + ', ' + s.n + ' of ' + s.of) + '"><span aria-hidden="true">' + pips + '</span>' + (s.label ? '<em>' + s.label + '</em>' : '') + '</span>', sort: s.n }; }
            if (cell.grade) { var g = cell.grade, of = g.of || 5, sc = g.colors || ['warn', 'series-2', 'series-4', 'series-3', 'ok'], col = sc[Math.max(0, Math.min(sc.length - 1, Math.round((g.v - 1) / (of - 1) * (sc.length - 1))))]; return { text: '<span class="vac-grade"><b style="background:' + c(col) + ';color:' + I.onFill(col) + '">' + g.v + '</b>' + (g.label || '') + '</span>', sort: g.v }; }
            if (cell.est) return { text: '<span class="vac-est">' + cell.est.text + '<small>estimated</small></span>', sort: cell.est.sort };
            return cell;
          }
          var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; });
          q.rows = p.rows.map(function (r) { var o = {}; Object.keys(r).forEach(function (k) { o[k] = r[k]; }); o.cells = r.cells.map(conv); o._q = r.cells.map(function (x) { return strip(x && typeof x === 'object' ? (x.text || '') + ' ' + (x.sub || '') + ' ' + ((x.pill || x.badge || {}).text || '') + ' ' + ((x.steps || {}).label || '') + ' ' + ((x.grade || {}).label || '') + ' ' + ((x.est || {}).text || '') : x); }).join(' ').toLowerCase(); return o; });
          if (!p.search) return older(t, q);
          var root = I.el(t), id = uid_b7('dts');
          mount(root, '<div class="vac-dts"><label for="' + id + '" class="vac-sr">Search</label><input id="' + id + '" type="search" placeholder="' + esc(p.search.placeholder || 'Search…') + '"><span class="n" aria-live="polite"></span></div><div data-tb></div>');
          var tb = root.querySelector('[data-tb]'), inp = root.querySelector('input');
          function run() { var v = inp.value.trim().toLowerCase(), r = q.rows.filter(function (x) { return !v || x._q.indexOf(v) >= 0; }), z = {}; Object.keys(q).forEach(function (k) { z[k] = q[k]; }); z.rows = r; older(tb, z); root.querySelector('.n').textContent = 'Showing ' + r.length + ' of ' + q.rows.length; }
          inp.addEventListener('input', run); run(); return root;
        } },
      /* LT-01 DataTable v5: {scale:{options, value, tones?}} — an ordinal rating where the filled cell carries the value */
      { when: function (p) { return p.rows && p.variant !== 'terms'; },
        render: function (t, p, older) {
          var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; });
          q.rows = p.rows.map(function (r) { var o = {}; Object.keys(r).forEach(function (k) { o[k] = r[k]; }); o.cells = r.cells.map(function (cell) {
            if (!cell || typeof cell !== 'object' || !cell.scale) return cell;
            var sc = cell.scale, tones = sc.tones || ['ok', 'mid', 'warn'], idx = sc.options.indexOf(sc.value);
            return { text: '<span class="vac-scale" role="img" aria-label="' + esc(sc.value + ' (scale: ' + sc.options.join(', ') + ')') + '">' + sc.options.map(function (op, i) { return '<i class="' + (i === idx ? 'on ' + (tones[i] || '') : '') + '" aria-hidden="true">' + op + '</i>'; }).join('') + '</span>', sort: idx };
          }); return o; });
          return older(t, q);
        } },
      /* ---------- LT-01 DataTable v6: {spark:{values, color?, format?, label?}} — an inline sparkline with its last value; sorts by the last value ---------- */
      { when: function (p) { return p.rows && p.variant !== 'terms'; },
        render: function (t, p, older) {
          var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; });
          q.rows = p.rows.map(function (r) { var o = {}; Object.keys(r).forEach(function (k) { o[k] = r[k]; }); o.cells = r.cells.map(function (cell) {
            if (!cell || typeof cell !== 'object' || !cell.spark) return cell;
            var sp = cell.spark, v = sp.values, w = 92, h = 26, mn = Math.min.apply(null, v), mx = Math.max.apply(null, v), F = function (x) { return fmt(x, sp.format || {}); };
            var X = function (i) { return 3 + (w - 6) * i / (v.length - 1 || 1); }, Y = function (x) { return h - 4 - (h - 8) * (x - mn) / ((mx - mn) || 1); };
            var last = v[v.length - 1], first = v[0], dir = last > first ? 'up' : last < first ? 'down' : 'flat';
            var svg = '<svg class="vac-spark" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true"><polyline points="' + v.map(function (x, i) { return X(i) + ',' + Y(x); }).join(' ') + '" style="fill:none;stroke:' + c(sp.color || 'accent') + ';stroke-width:1.8;stroke-linejoin:round"/><circle cx="' + X(v.length - 1) + '" cy="' + Y(last) + '" r="2.8" style="fill:' + c(sp.color || 'accent') + '"/></svg>';
            return { text: '<span class="vac-sparkcell" role="img" aria-label="' + esc((sp.label || 'Trend') + ': from ' + F(first) + ' to ' + F(last) + ', low ' + F(mn) + ', high ' + F(mx)) + '">' + svg + '<b>' + F(last) + '</b><small>' + (dir === 'up' ? '▲' : dir === 'down' ? '▼' : '–') + '</small></span>', sort: last };
          }); return o; });
          return older(t, q);
        } },
      /* ---------- LT-01 DataTable v7: variant 'tree' (rows inside rows: budget lines, cost centres, org units) ----------
         {variant:'tree', title?, caption?, cols:[{key, label, num?:true, format?}], rows:[{cells:{key:value}, children?:[...]}], open?:depth (default 1), sum?:true, source?}
         Parents with sum:true show the total of their children for every numeric column. Each parent row has a real button (aria-expanded); Expand all and Collapse all sit above. */
      { when: function (p) { return p.variant === 'tree'; },
        render: function (t, p) {
          var cols = p.cols, num = cols.filter(function (cl) { return cl.num; }), F = function (cl, v) { return v == null || v === '' ? '—' : cl.num ? fmt(v, cl.format || {}) : v; }, uidp = I.nid('tr'), rows = [], open = p.open == null ? 1 : p.open;
          function walk(r, d, parent) {
            var id = uidp + '_' + rows.length, kids = r.children || [];
            var o = { r: r, d: d, id: id, parent: parent, kids: kids.length };
            rows.push(o); kids.forEach(function (ch) { walk(ch, d + 1, o); });
            if (kids.length && p.sum !== false) num.forEach(function (cl) { if (r.cells[cl.key] == null) { var tot = 0; kids.forEach(function (ch) { tot += +(ch.cells[cl.key] || 0); }); r.cells[cl.key] = tot; } });
          }
          p.rows.forEach(function (r) { walk(r, 0, null); });
          var head = '<tr>' + cols.map(function (cl, i) { return '<th scope="col"' + (cl.num ? ' class="n"' : '') + '>' + cl.label + '</th>'; }).join('') + '</tr>';
          var body = rows.map(function (o) {
            var first = cols[0], v0 = F(first, o.r.cells[first.key]);
            return '<tr data-id="' + o.id + '" data-p="' + (o.parent ? o.parent.id : '') + '" data-d="' + o.d + '" class="' + (o.kids ? 'par' : '') + '"' + (o.d > open ? ' hidden' : '') + '><th scope="row" style="padding-left:' + (10 + o.d * 22) + 'px">' + (o.kids ? '<button type="button" aria-expanded="' + (o.d < open) + '" aria-controls="' + rows.filter(function (x) { return x.parent === o; }).map(function (x) { return x.id; }).join(' ') + '"><span aria-hidden="true">▸</span><span class="vac-sr">' + (o.d < open ? 'Collapse ' : 'Expand ') + '</span>' + v0 + '</button>' : '<span class="lf">' + v0 + '</span>') + '</th>' + cols.slice(1).map(function (cl) { return '<td' + (cl.num ? ' class="n"' : '') + '>' + F(cl, o.r.cells[cl.key]) + '</td>'; }).join('') + '</tr>';
          }).join('');
          rows.forEach(function (o) { body = body.replace('data-id="' + o.id + '"', 'id="' + o.id + '" data-id="' + o.id + '"'); });
          var r0 = mount(t, '<div class="vac-trow">' + head_g4(p) + '<div class="bar"><button type="button" class="vac-btn" data-all="1">Expand all</button><button type="button" class="vac-btn" data-all="0">Collapse all</button></div><table><thead>' + head + '</thead><tbody>' + body + '</tbody></table>' + foot_g4(p, p.sum !== false && num.length ? 'Bold rows are totals of the rows inside them.' : '') + '</div>');
          function setOpen(btn, on) { btn.setAttribute('aria-expanded', on); var tr = btn.closest('tr'); btn.querySelector('.vac-sr').textContent = on ? 'Collapse ' : 'Expand '; show(tr.dataset.id, on); }
          function show(pid, on) { r0.querySelectorAll('tr[data-p="' + pid + '"]').forEach(function (ch) { ch.hidden = !on; var b = ch.querySelector('button[aria-expanded]'); if (b) show(ch.dataset.id, on && b.getAttribute('aria-expanded') === 'true'); }); }
          r0.addEventListener('click', function (e) {
            var a = e.target.closest('[data-all]'); if (a) { r0.querySelectorAll('tbody button[aria-expanded]').forEach(function (b) { b.setAttribute('aria-expanded', a.dataset.all === '1'); b.querySelector('.vac-sr').textContent = a.dataset.all === '1' ? 'Collapse ' : 'Expand '; }); r0.querySelectorAll('tbody tr').forEach(function (tr) { if (tr.dataset.p) tr.hidden = a.dataset.all !== '1'; }); return; }
            var b = e.target.closest('tbody button[aria-expanded]'); if (b) setOpen(b, b.getAttribute('aria-expanded') !== 'true');
          });
          return r0;
        } }
  ]);
  })();

  /* ---------------------------------------------------------------------
     LT-02 QuestionAccordion · v1 · Lists & tables
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {items:[{n, cat, color, tag, q, time, beats:[...]}], open:[indexes]} */
  V.QuestionAccordion = function (t, p) {
    var r = mount(t, '<div class="vac-qa">' + p.items.map(function (k, i) {
      var open = (p.open || []).indexOf(i) >= 0, id = I.nid('q');
      return '<article class="vac-q' + (open ? ' open' : '') + '" style="--sw:' + c(k.color) + '"><div class="row"><span class="no">' + String(k.n).padStart(2, '0') + '</span><div class="qw"><div class="tg"><span class="cat"><i></i>' + k.cat + '</span>' + (k.tag ? badge('warn', k.tag) : '') + '</div><p class="qq">' + k.q + '</p></div><span class="t">' + (k.time || '') + '</span><button type="button" class="see" aria-expanded="' + open + '" aria-controls="' + id + '">See response <i>›</i></button></div><div class="bd" id="' + id + '"><ol class="vac-beats">' + (k.beats || []).map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ol></div></article>';
    }).join('') + '</div>');
    r.addEventListener('click', function (e) { var b = e.target.closest('.see'); if (!b) return; var a = b.closest('.vac-q'); a.classList.toggle('open'); b.setAttribute('aria-expanded', a.classList.contains('open')); });
    return r;
  };

  /* ---------------------------------------------------------------------
     LT-03 AskCard · v1 · Lists & tables
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {cols, items:[{flag, q, who:[{text,color}], context, you, listen}]} */
  V.AskCard = function (t, p) {
    return mount(t, '<div style="display:grid;grid-template-columns:repeat(' + (p.cols || 2) + ',1fr);gap:0 36px">' + p.items.map(function (k) {
      return '<article class="vac-ask"><p class="q">' + (k.flag ? '<span class="vac-badge solid" style="flex:none;align-self:flex-start;margin-top:3px">' + k.flag + '</span>' : '') + '<span>“' + k.q + '”</span></p><div class="who">' + k.who.map(function (w) { return '<span><i style="--sw:' + c(w.color) + '"></i>' + w.text + '</span>'; }).join('') + '</div><dl><dt class="r">Context</dt><dd>' + k.context + '</dd><dt class="y">You</dt><dd>' + k.you + '</dd><dt class="l">Listen for</dt><dd class="l">' + k.listen + '</dd></dl></article>';
    }).join('') + '</div>');
  };

  /* ---------------------------------------------------------------------
     LT-04 ScriptList · v1 · Lists & tables
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {items:[{time, title, text}]} */
  V.ScriptList = function (t, p) { return mount(t, '<div class="vac-script">' + p.items.map(function (k) { return '<div><time>' + k.time + '</time><div><b>' + k.title + '</b><p>' + k.text + '</p></div></div>'; }).join('') + '</div>'); };

  /* ---------------------------------------------------------------------
     LT-05 Checklist · v1 · Lists & tables
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {groups:[{title, items:[{text, link}]}], storageKey} — progress ring counts ticks; ticks persist in localStorage when storageKey is set */
  V.Checklist = function (t, p) {
    var total = p.groups.reduce(function (a, g) { return a + g.items.length; }, 0), saved = {};
    try { if (p.storageKey) saved = JSON.parse(localStorage.getItem(p.storageKey) || '{}'); } catch (e) { saved = {}; }
    var k = 0, r = mount(t, '<div class="vac-check" style="grid-template-columns:200px repeat(' + p.groups.length + ',1fr)"><div data-ring></div>' + p.groups.map(function (g) { return '<div><h4>' + g.title + '</h4>' + g.items.map(function (it) { var id = 'i' + (k++); return '<label><input type="checkbox" data-id="' + id + '"' + (saved[id] ? ' checked' : '') + '><span>' + it.text + '</span>' + (it.link ? '<a href="' + esc(it.link) + '">Open</a>' : '<span></span>') + '</label>'; }).join('') + '</div>'; }).join('') + '</div>');
    function upd() { var n = r.querySelectorAll('input:checked').length; r.querySelector('[data-ring]').innerHTML = ring(100 * n / total, { size: 150, stroke: 14, color: 'ok', label: n + '/' + total, sub: 'ready', fs: 32 }); var s = {}; r.querySelectorAll('input:checked').forEach(function (i) { s[i.dataset.id] = 1; }); try { if (p.storageKey) localStorage.setItem(p.storageKey, JSON.stringify(s)); } catch (e) { } }
    r.addEventListener('change', upd); upd(); return r;
  };

  /* ---------------------------------------------------------------------
     LT-06 WorksCited · v1 · Lists & tables
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {groups:[{title, items:[{text, href}]}]} */
  V.WorksCited = function (t, p) { return mount(t, '<div class="vac-cited">' + p.groups.map(function (g) { return '<section><h4>' + g.title + '</h4><small>' + g.items.length + ' sources</small><ol>' + g.items.map(function (i) { return '<li>' + (i.href ? '<a href="' + esc(i.href) + '" target="_blank" rel="noopener">' + i.text + '</a>' : i.text) + '</li>'; }).join('') + '</ol></section>'; }).join('') + '</div>'); };

  /* ---------------------------------------------------------------------
     LT-07 ProportionalTiles · v1 · Lists & tables
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {variant:'agenda', segments:[{title, sub, w, color, me}]} | {variant:'tiles', summary:[[b, text]], hint, rows:[{name, color, tiles:[{n, w, flag}]}], unit} */
  V.ProportionalTiles = function (t, p) {
    if (p.variant === 'agenda') { var tot = p.segments.reduce(function (a, s) { return a + s.w; }, 0); return mount(t, '<div class="vac-agenda" role="list">' + p.segments.map(function (s) { return '<div role="listitem" class="' + (s.me ? 'me' : '') + '" style="flex:' + s.w / tot + ';--c:' + c(s.color) + '"><b>' + s.title + '</b><span>' + s.sub + '</span></div>'; }).join('') + '</div>'); }
    var u = p.unit || 0.6;
    var r = mount(t, '<div class="vac-tmap"><div class="k">' + (p.summary || []).map(function (s) { return '<span><b>' + s[0] + '</b> ' + s[1] + '</span>'; }).join('') + (p.hint ? '<span class="hint">' + p.hint + '</span>' : '') + '</div>' + p.rows.map(function (row) { return '<div class="r"><span class="l"><i style="--sw:' + c(row.color) + '"></i>' + row.name + ' <small>' + row.tiles.length + '</small></span><div class="t">' + row.tiles.map(function (tl) { return '<button type="button" class="' + (tl.flag ? 'flag' : '') + '" style="--sw:' + c(row.color) + ';width:' + Math.round(tl.w * u) + 'px"' + (tl.tip ? ' data-tip="' + esc(tl.tip) + '"' : '') + '>' + tl.n + '</button>'; }).join('') + '</div></div>'; }).join('') + '</div>');
    I.wireTips(r); return r;
  };

  /* ---------------------------------------------------------------------
     LT-08 MetricTree · v2 · Lists & tables
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 10, Growth Planning Asset Library: variant 'northstar' {variant:'northstar', root:{label?, value, name, trend?}, inputs:[{kind, value, name, trend?,…
           when p.variant === 'northstar'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.MetricTree = layers([
    /* props: {variant:'tree', nodes:[{title, def, target, guard, color}]} | {variant:'rows', rows:[{name, def, line}]} */
    function (t, p) {
      if (p.variant === 'rows') return mount(t, '<div class="vac-drows">' + p.rows.map(function (r) { return '<div><b>' + r.name + '</b><span>' + r.def + '</span><em>' + r.line + '</em></div>'; }).join('') + '</div>');
      return mount(t, '<div class="vac-mtree" style="--n:' + p.nodes.length + '">' + p.nodes.map(function (n) { return '<div style="--c:' + c(n.color) + '"><h4>' + n.title + '</h4><p>' + n.def + '</p><p class="tg">' + n.target + '</p><p class="gr">Guardrail: ' + n.guard + '</p></div>'; }).join('') + '</div>');
    },
    /* ---------- LT-08 MetricTree v2: variant 'northstar' ----------
       {variant:'northstar', root:{label?, value, name, trend?}, inputs:[{kind, value, name, trend?, levers?:[text]}], note?} */
    { when: function (p) { return p.variant === 'northstar'; },
      render: function (t, p) {
        var tr = function (x) { if (!x) return ''; var up = /^\+/.test(x), dn = /^[−-]/.test(x); return '<span class="tr ' + (up ? 'up' : dn ? 'dn' : '') + '">' + (up ? '▲ ' : dn ? '▼ ' : '') + x + '</span>'; };
        return mount(t, '<div class="vac-nsm" style="--n:' + p.inputs.length + '"><div class="root"><p class="k">' + (p.root.label || 'North Star metric') + '</p><b class="v">' + p.root.value + '</b><p class="nm">' + p.root.name + '</p>' + tr(p.root.trend) + '</div><div class="br">' + p.inputs.map(function (n) {
          return '<div class="in"><div class="nd"><p class="k">Input · ' + n.kind + '</p><b class="v">' + n.value + '</b><p class="nm">' + n.name + '</p>' + tr(n.trend) + '</div>' + (n.levers ? '<ul class="lv" aria-label="' + esc('Work that moves ' + strip_b12(n.kind)) + '">' + n.levers.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' : '') + '</div>';
        }).join('') + '</div></div>' + (p.note ? '<p class="vac-note">' + p.note + '</p>' : ''));
      } }
  ]);

  /* ---------------------------------------------------------------------
     LT-09 ActivityFeed · v2 · Lists & tables
     First logged from Physitrack Prep Guide, OrthoPath prototype. Layers, newest checked first:
       · build 11, ST Product Marketing Hub: variant 'news' {variant:'news', who:{name: color}, types:{name: color}, items:[{date:'YYYY-MM-DD', dateText?, who,…
           when p.variant === 'news'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.ActivityFeed = layers([
    /* ---------- LT-09 ActivityFeed ----------
       props: {variant:'log'|'thread'|'files', title, items:[{title, text, when, who, initials, color, status, action:{text, href}}]} */
    function (t, p) {
      var v = p.variant || 'log', items = p.items.map(function (k) {
        if (v === 'thread') return '<li class="th"><span class="vac-av sm" style="--c:' + c(k.color || 'accent') + ';color:' + I.onFill(k.color || 'accent') + '" aria-hidden="true">' + (k.initials || (k.who || '?').charAt(0)) + '</span><div><p class="hd"><b>' + k.who + '</b><time>' + k.when + '</time></p><p class="bub">' + k.text + '</p></div></li>';
        if (v === 'files') return '<li class="fl' + (k.action ? '' : ' off') + '"><span class="ic" aria-hidden="true"></span><div><b>' + k.title + '</b><small>' + (k.text || '') + '</small></div>' + (k.action ? '<a href="' + esc(k.action.href || '#') + '">' + k.action.text + ' →</a>' : '<span class="st">' + (k.status || 'Not started') + '</span>') + '</li>';
        return '<li class="lg"><div><b>' + k.title + '</b>' + (k.text ? '<small>' + k.text + '</small>' : '') + '</div><time>' + k.when + '</time></li>';
      }).join('');
      return mount(t, '<section class="vac-feed ' + v + '">' + (p.title ? '<h4>' + p.title + '</h4>' : '') + '<ol>' + items + '</ol></section>');
    },
    /* ---------- LT-09 ActivityFeed v2: variant 'news' ----------
       {variant:'news', who:{name: color}, types:{name: color}, items:[{date:'YYYY-MM-DD', dateText?, who, type, title, text?, amount?, grade?, source?:{text, href?}, seen?}]} — grouped by month, newest first */
    { when: function (p) { return p.variant === 'news'; },
      render: function (t, p) {
        var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        var items = p.items.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }), groups = [], last = '';
        items.forEach(function (it) { var k = it.date.slice(0, 7); if (k !== last) { groups.push({ k: k, items: [] }); last = k; } groups[groups.length - 1].items.push(it); });
        var dot = function (txt, col) { return '<span class="ch"><i style="background:' + c(col || 'muted') + '"></i>' + txt + '</span>'; };
        return mount(t, '<div class="vac-news">' + groups.map(function (g) { var y = +g.k.slice(0, 4), m = +g.k.slice(5, 7) - 1; return '<section><h3>' + MON[m] + ' ' + y + '</h3><div class="its">' + g.items.map(function (it) {
          return '<article style="--c:' + c((p.who || {})[it.who] || 'accent') + '"><p class="tp">' + dot(it.who, (p.who || {})[it.who]) + dot(it.type, (p.types || {})[it.type]) + '<time datetime="' + it.date + '">' + (it.dateText || (+it.date.slice(8, 10) + ' ' + MON[+it.date.slice(5, 7) - 1].slice(0, 3) + ' ' + it.date.slice(0, 4))) + '</time></p><h4>' + it.title + '</h4>' + (it.text ? '<p class="tx">' + it.text + '</p>' : '') +
            '<p class="ft">' + (it.amount ? '<b>' + it.amount + '</b>' : '') + (it.grade ? '<span>grade ' + it.grade + '</span>' : '') + (it.source ? (it.source.href ? '<a href="' + esc(it.source.href) + '">' + it.source.text + '</a>' : '<span>' + it.source.text + '</span>') : '') + (it.seen ? '<span>Seen ' + it.seen + '</span>' : '') + '</p></article>';
        }).join('') + '</div></section>'; }).join('') + '</div>');
      } }
  ]);

  /* ---------------------------------------------------------------------
     LT-10 CodePanel · v1 · Lists & tables
     First logged from Physitrack Prep Guide, OrthoPath prototype.
     --------------------------------------------------------------------- */
  (function () {
    function hl(code) {
      var s = esc(code);
      return s.replace(/(&quot;[^&]*?&quot;)(\s*:)/g, '<span class="k">$1</span>$2').replace(/:\s*(&quot;[^&]*?&quot;)/g, ': <span class="s">$1</span>').replace(/\b(-?\d+(?:\.\d+)?)\b(?![^<]*>)/g, '<span class="n">$1</span>');
    }
    /* ---------- LT-10 CodePanel ----------
       props: {variant:'block'|'console', title, code, lang, actions:[{text, onClick}], maxHeight,
               endpoints:[{method, path, desc, response (object|string)}], current, params:{label, options:[...]}} */
    V.CodePanel = function (t, p) {
      var root = I.el(t);
      function str(x) { return typeof x === 'string' ? x : JSON.stringify(x, null, 2); }
      function block(code, title) { return '<div class="vac-code"><div class="bar"><span>' + (title || p.lang || 'JSON') + '</span><button type="button" class="vac-btn inv" data-copy>Copy</button></div><pre style="max-height:' + (p.maxHeight || 360) + 'px" tabindex="0"><code>' + hl(code) + '</code></pre></div>'; }
      function wire() { var b = root.querySelector('[data-copy]'); if (b) b.addEventListener('click', function () { var txt2 = root.querySelector('pre').innerText; try { navigator.clipboard.writeText(txt2).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1400); }, function () { b.textContent = 'Copy failed'; }); } catch (e) { b.textContent = 'Copy failed'; } }); }
      if (p.variant !== 'console') { mount(root, block(str(p.code), p.title)); wire(); return root; }
      var cur = p.current || 0, sent = false;
      function draw() {
        var e = p.endpoints[cur];
        mount(root, '<div class="vac-console"><nav aria-label="Endpoints">' + p.endpoints.map(function (x, i) { return '<button type="button" aria-pressed="' + (i === cur) + '" data-i="' + i + '"><em>' + (x.method || 'GET') + '</em><span><code>' + x.path + '</code><small>' + (x.desc || '') + '</small></span></button>'; }).join('') + '</nav><div class="out"><div class="req"><em>' + (e.method || 'GET') + '</em><code>' + e.path + '</code><button type="button" class="vac-btn solid" data-send>Send</button></div><div aria-live="polite">' + (sent ? block(str(e.response), 'Response · 200') : '<p class="hint">Choose an endpoint and send a request.</p>') + '</div></div></div>');
        root.querySelector('nav').addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (b) { cur = +b.dataset.i; sent = false; draw(); root.querySelector('[data-i="' + cur + '"]').focus(); } });
        root.querySelector('[data-send]').addEventListener('click', function () { sent = true; draw(); root.querySelector('[data-send]').focus(); });
        wire();
      }
      draw(); return root;
    };
  })();

  /* ---------------------------------------------------------------------
     LT-11 AgentSpec · v1 · Lists & tables
     First logged from Utilization Intelligence prototype.
     --------------------------------------------------------------------- */
  /* ---------- LT-11 AgentSpec ----------
     props: {name, meta:[...], summary?, runs?:{last, next, note}, details?, rubric?:{title, note, cols:[name], rows:[[cells]] }} */
  V.AgentSpec = function (t, p) {
    var id = 'as' + Math.random().toString(36).slice(2, 7), rb = p.rubric;
    var h = '<section class="vac-as"><div class="band"><div class="top"><h4>' + p.name + '</h4><div class="mt">' + (p.meta || []).map(function (m) { return '<span>' + m + '</span>'; }).join('<i aria-hidden="true">·</i>') + (p.details ? '<button type="button" class="vac-btn inv" aria-expanded="false" aria-controls="' + id + '">Show details</button>' : '') + '</div></div>' +
      (p.summary ? '<p class="sm">' + p.summary + '</p>' : '') +
      (p.runs ? '<p class="rn">Last run <b>' + p.runs.last + '</b><i aria-hidden="true">·</i>Next run <b>' + p.runs.next + '</b>' + (p.runs.note ? '<i aria-hidden="true">·</i><span>' + p.runs.note + '</span>' : '') + '</p>' : '') +
      (p.details ? '<div class="dt" id="' + id + '" hidden>' + p.details + '</div>' : '') + '</div>';
    if (rb) h += '<div class="rub"><div class="rh"><h5>' + (rb.title || 'Rubric') + '</h5><span>' + (rb.note || rb.rows.length + ' named rules') + '</span></div><table><thead><tr>' + rb.cols.map(function (k) { return '<th scope="col">' + k + '</th>'; }).join('') + '</tr></thead><tbody>' + rb.rows.map(function (r) { return '<tr>' + r.map(function (x, j) { return j ? '<td>' + x + '</td>' : '<th scope="row">' + x + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    var root = mount(t, h + '</section>'), b = root.querySelector('[aria-expanded]');
    if (b) b.addEventListener('click', function () { var on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); root.querySelector('#' + id).hidden = !on; b.textContent = on ? 'Hide details' : 'Show details'; });
    return root;
  };

  /* ---------------------------------------------------------------------
     LT-12 KanbanBoard · v2 · Lists & tables
     First logged from gap fills, round 2. Layers, newest checked first:
       · build 10, Growth Planning Asset Library: capacity adds {capacity:{limit, unit?:'units'}, cards[].size, columns[].counts?:false (e.g. a deferred column)} — a…
           when p.capacity
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.KanbanBoard = layers([
    /* ---------- LT-12 KanbanBoard ----------
       {columns:[{id, name, limit?}], cards:[{id, col, title, sub?, owner?, tag?:{kind, text}, due?}], onMove?(card, colId)} — arrow keys or drag to move a card */
    function (t, p) {
      var cards = p.cards.map(function (k) { var o = {}; Object.keys(k).forEach(function (x) { o[x] = k[x]; }); return o; }), root = I.el(t), focusId = null, helpId = I.nid('kbhelp');
      function draw() {
        root.innerHTML = '<div class="vac-kanban" style="--n:' + p.columns.length + '">' + p.columns.map(function (col, ci) {
          var cc = cards.filter(function (k) { return k.col === col.id; }), over = col.limit && cc.length > col.limit;
          return '<section class="kc' + (over ? ' over' : '') + '" data-col="' + esc(col.id) + '" aria-labelledby="' + esc(col.id) + '-h"><header><h4 id="' + esc(col.id) + '-h">' + col.name + '</h4><span class="ct">' + cc.length + (col.limit ? ' / ' + col.limit : '') + '</span>' + (over ? '<span class="vac-pill out">Over limit</span>' : '') + '</header><ul>' + cc.map(function (k) {
            return '<li><button type="button" class="kcard" draggable="true" data-id="' + esc(k.id) + '" aria-describedby="' + helpId + '"><b>' + k.title + '</b>' + (k.sub ? '<small>' + k.sub + '</small>' : '') + '<span class="mt">' + (k.tag ? '<span class="vac-pill ' + (k.tag.kind || '') + '">' + k.tag.text + '</span>' : '') + (k.due ? '<span class="due">Due ' + k.due + '</span>' : '') + (k.owner ? '<span class="ow" title="' + esc(k.owner) + '">' + esc(k.owner.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2)) + '<span class="vac-sr"> ' + esc(k.owner) + '</span></span>' : '') + '</span></button></li>';
          }).join('') + (cc.length ? '' : '<li class="empty">Nothing here</li>') + '</ul></section>';
        }).join('') + '</div><p class="vac-note" id="' + helpId + '">Move a card with the ← and → keys, or drag it.</p><p class="vac-sr" aria-live="polite" data-live></p>';
        if (focusId) { var f = root.querySelector('[data-id="' + focusId + '"]'); if (f) f.focus(); }
      }
      function move(id, dir, to) {
        var k = cards.filter(function (x) { return x.id === id; })[0], ids = p.columns.map(function (c0) { return c0.id; }), i = ids.indexOf(k.col), j = to != null ? ids.indexOf(to) : i + dir;
        if (j < 0 || j >= ids.length || j === i) return;
        k.col = ids[j]; cards.splice(cards.indexOf(k), 1); cards.push(k); focusId = id; draw();
        root.querySelector('[data-live]').textContent = strip_b11(k.title) + ' moved to ' + strip_b11(p.columns[j].name) + '.';
        p.onMove && p.onMove(k, ids[j]);
      }
      root.addEventListener('keydown', function (e) { var b = e.target.closest('.kcard'); if (!b) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); move(b.dataset.id, e.key === 'ArrowRight' ? 1 : -1); } });
      root.addEventListener('dragstart', function (e) { var b = e.target.closest('.kcard'); if (b) { e.dataTransfer.setData('text/plain', b.dataset.id); b.classList.add('drag'); } });
      root.addEventListener('dragover', function (e) { var s0 = e.target.closest('.kc'); if (s0) { e.preventDefault(); s0.classList.add('drop'); } });
      root.addEventListener('dragleave', function (e) { var s0 = e.target.closest('.kc'); if (s0) s0.classList.remove('drop'); });
      root.addEventListener('drop', function (e) { var s0 = e.target.closest('.kc'); if (s0) { e.preventDefault(); move(e.dataTransfer.getData('text/plain'), 0, s0.dataset.col); } });
      draw(); return root;
    },
    /* ---------- LT-12 KanbanBoard v2: capacity ----------
       adds {capacity:{limit, unit?:'units'}, cards[].size, columns[].counts?:false (e.g. a deferred column)} — a stacked bar of each column's share of the limit above the board */
    { when: function (p) { return p.capacity; },
      render: function (t, p, older) {
        var root = I.el(t), cap = p.capacity, unit = cap.unit || 'units', tones = ['accent', 'series-3', 'series-4', 'series-6', 'series-7'];
        root.innerHTML = '<div class="vac-kcap"><p class="vac-note" data-cap></p><div class="bar" data-bar role="img"></div></div><div data-board></div>';
        var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; });
        q.cards = p.cards.map(function (k) { var o = {}; Object.keys(k).forEach(function (x) { o[x] = k[x]; }); if (k.size != null) o.sub = (k.sub ? k.sub + ' · ' : '') + k.size + ' ' + unit; return o; });
        var live = q.cards;
        function bar() {
          var used = 0, parts = p.columns.map(function (col, i) { if (col.counts === false) return null; var u = live.filter(function (k) { return k.col === col.id; }).reduce(function (a, k) { return a + (k.size || 0); }, 0); used += u; return { name: col.name, u: u, tone: col.tone || tones[i % tones.length] }; }).filter(Boolean);
          var over = used > cap.limit, sc = Math.max(cap.limit, used);
          root.querySelector('[data-cap]').innerHTML = '<b>' + used + ' of ' + cap.limit + ' ' + unit + '</b> · ' + Math.round(100 * used / cap.limit) + '% of the limit' + (over ? ' · <span class="vac-pill out">Over the limit</span>' : '') + (cap.note ? ' · ' + cap.note : '');
          var b = root.querySelector('[data-bar]'); b.setAttribute('aria-label', parts.map(function (x) { return x.name + ' ' + x.u + ' ' + unit; }).join(', ') + ', limit ' + cap.limit);
          b.innerHTML = parts.map(function (x) { return x.u ? '<i style="width:' + (100 * x.u / sc) + '%;background:' + c(x.tone) + '" title="' + esc(strip_b12(x.name) + ': ' + x.u + ' ' + unit) + '"><span style="color:' + I.onFill(x.tone) + '">' + (100 * x.u / sc > 9 ? esc(strip_b12(x.name)) + ' ' + x.u : '') + '</span></i>' : ''; }).join('') + '<em class="lim" style="left:' + (100 * cap.limit / sc) + '%"></em>';
        }
        q.onMove = function (card, col) { live.forEach(function (k) { if (k.id === card.id) k.col = col; }); bar(); p.onMove && p.onMove(card, col); };
        older(root.querySelector('[data-board]'), q); bar();
        return root;
      } }
  ]);

  /* ---------------------------------------------------------------------
     LT-13 RecordList · v1 · Lists & tables
     First logged from ST Product Marketing Hub.
     --------------------------------------------------------------------- */
  /* ---------- LT-13 RecordList ----------
     {shelves:[{id, name, group?}], facets?:[{id, label, options:[{id, text}]}], records:[{id?, title, meta?, text?, shelf, facets?:{facetId: optionId}, badges?:[{kind?, text}], counts?:[{n, label}], date?}], perShelf?:4, search?:true, sorts?:[{id:'shelf'|'newest'|'title', text}]} */
  V.RecordList = function (t, p) {
    var st = { q: '', shelf: 'all', f: {}, sort: 'shelf', open: {} }, per = p.perShelf || 4, root = I.el(t), u = uid_b13('rl');
    var sorts = p.sorts || [{ id: 'shelf', text: 'By shelf' }, { id: 'newest', text: 'Newest first' }, { id: 'title', text: 'Title A to Z' }];
    var groups = []; p.shelves.forEach(function (s) { if (groups.indexOf(s.group || '') < 0) groups.push(s.group || ''); });
    root.innerHTML = '<div class="vac-rlist"><aside><p class="hd">Shelves</p><button type="button" class="sh" data-sh="all" aria-pressed="true"><span>All records</span><em>' + p.records.length + '</em></button>' + groups.map(function (g) { return (g ? '<p class="gp">' + g + '</p>' : '') + p.shelves.filter(function (s) { return (s.group || '') === g; }).map(function (s) { return '<button type="button" class="sh" data-sh="' + esc(s.id) + '" aria-pressed="false"><span>' + s.name + '</span><em>' + p.records.filter(function (r) { return r.shelf === s.id; }).length + '</em></button>'; }).join(''); }).join('') + '</aside>' +
      '<div class="mn"><div class="ctl">' + (p.search !== false ? '<label class="vac-sr" for="' + u + 'q">Search records</label><input id="' + u + 'q" type="search" class="q" placeholder="Search by title, author, journal, year or subject">' : '') +
      (p.facets || []).map(function (f) { return '<div class="fc" role="group" aria-label="' + esc(f.label) + '"><span class="lb">' + f.label + '</span><button type="button" data-f="' + esc(f.id) + '" data-o="" aria-pressed="true">Any</button>' + f.options.map(function (o) { return '<button type="button" data-f="' + esc(f.id) + '" data-o="' + esc(o.id) + '" aria-pressed="false">' + o.text + ' <em>' + p.records.filter(function (r) { return r.facets && r.facets[f.id] === o.id; }).length + '</em></button>'; }).join('') + '</div>'; }).join('') +
      '<div class="bar"><span class="ct" aria-live="polite" data-ct></span><span class="so" role="group" aria-label="Sort">' + sorts.map(function (s, i) { return '<button type="button" data-so="' + s.id + '" aria-pressed="' + (i === 0) + '">' + s.text + '</button>'; }).join('') + '</span></div></div><div data-out></div></div></div>';
    function rec(r) {
      return '<article class="rec"><div><h4>' + r.title + '</h4>' + (r.meta ? '<p class="me">' + r.meta + '</p>' : '') + (r.text ? '<p class="tx">' + r.text + '</p>' : '') + (r.badges ? '<p class="bg">' + r.badges.map(function (b) { return '<span class="vac-pill ' + (b.kind || '') + '">' + b.text + '</span>'; }).join('') + '</p>' : '') + '</div>' +
        (r.counts ? '<div class="cn">' + r.counts.map(function (k) { return '<span' + (k.n ? '' : ' class="z"') + '><b>' + (k.n || '–') + '</b>' + k.label + '</span>'; }).join('') + '</div>' : '') + '</article>';
    }
    function draw() {
      var q = st.q.toLowerCase(), list = p.records.filter(function (r) {
        if (st.shelf !== 'all' && r.shelf !== st.shelf) return false;
        for (var k in st.f) if (st.f[k] && (!r.facets || r.facets[k] !== st.f[k])) return false;
        return !q || strip_b13(r.title + ' ' + (r.meta || '') + ' ' + (r.text || '')).toLowerCase().indexOf(q) >= 0;
      });
      root.querySelector('[data-ct]').textContent = list.length + ' of ' + p.records.length + ' records' + (st.shelf !== 'all' ? ' on this shelf' : '');
      var out = root.querySelector('[data-out]'), h = '';
      if (!list.length) h = '<p class="vac-rl-empty">No records match. Clear a filter or the search.</p>';
      else if (st.sort === 'shelf') h = p.shelves.map(function (s) { var rs = list.filter(function (r) { return r.shelf === s.id; }); if (!rs.length) return ''; var all = st.open[s.id] || st.shelf !== 'all', show = all ? rs : rs.slice(0, per); return '<section class="shf"><header>' + (s.group ? '<p class="gp">' + s.group + '</p>' : '') + '<h3>' + s.name + '</h3><span>' + rs.length + ' record' + (rs.length === 1 ? '' : 's') + '</span></header><div class="recs">' + show.map(rec).join('') + '</div>' + (rs.length > show.length ? '<button type="button" class="more" data-more="' + esc(s.id) + '">Show all ' + rs.length + ' on this shelf</button>' : '') + '</section>'; }).join('');
      else { var sl = list.slice().sort(function (a, b) { return st.sort === 'title' ? strip_b13(a.title).localeCompare(strip_b13(b.title)) : String(b.date || '').localeCompare(String(a.date || '')); }); h = '<div class="recs">' + sl.map(rec).join('') + '</div>'; }
      out.innerHTML = h;
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.sh) { st.shelf = b.dataset.sh; root.querySelectorAll('[data-sh]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }
      else if (b.dataset.f != null && b.hasAttribute('data-o')) { st.f[b.dataset.f] = b.dataset.o; root.querySelectorAll('[data-f="' + b.dataset.f + '"]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }
      else if (b.dataset.so) { st.sort = b.dataset.so; root.querySelectorAll('[data-so]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }
      else if (b.dataset.more) { st.open[b.dataset.more] = true; }
      else return;
      draw();
    });
    var qi = root.querySelector('.q'); if (qi) qi.addEventListener('input', function () { st.q = qi.value; draw(); });
    draw(); return root;
  };

  /* ---------------------------------------------------------------------
     LT-14 Glossary · v1 · Lists & tables
     First logged from ST Product Marketing Hub.
     --------------------------------------------------------------------- */
  /* ---------- LT-14 Glossary ----------
     {groups:[{id, name}], terms:[{term, abbr?, alt?, def, group, uses?:text}], search?:true, cols?:3} — A–Z jump bar, group chips, A–Z or by-group view */
  V.Glossary = function (t, p) {
    var root = I.el(t), u = uid_b13('gl'), st = { q: '', g: '', mode: 'az' }, G = {}; p.groups.forEach(function (g) { G[g.id] = g; });
    var LET = '#ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), first = function (x) { var ch = strip_b13(x.term).charAt(0).toUpperCase(); return /[A-Z]/.test(ch) ? ch : '#'; };
    root.innerHTML = '<div class="vac-gloss"><div class="ctl"><div class="gc" role="group" aria-label="Groups"><button type="button" data-g="" aria-pressed="true">All terms <em>' + p.terms.length + '</em></button>' + p.groups.map(function (g) { return '<button type="button" data-g="' + esc(g.id) + '" aria-pressed="false">' + g.name + ' <em>' + p.terms.filter(function (x) { return x.group === g.id; }).length + '</em></button>'; }).join('') + '</div>' +
      '<div class="row"><label class="vac-sr" for="' + u + 'q">Search terms</label><input id="' + u + 'q" type="search" class="q" placeholder="Search terms and definitions"><span class="md" role="group" aria-label="View"><button type="button" data-m="az" aria-pressed="true">A to Z</button><button type="button" data-m="group" aria-pressed="false">By group</button></span><span class="ct" aria-live="polite" data-ct></span></div>' +
      '<nav class="az" aria-label="Jump to letter" data-az></nav></div><div data-out></div></div>';
    function termCard(x) { return '<article class="term"><h4>' + x.term + (x.abbr ? ' <abbr>' + x.abbr + '</abbr>' : '') + '</h4>' + (x.alt ? '<p class="alt">' + x.alt + '</p>' : '') + '<p class="df">' + x.def + '</p><p class="ft"><span>' + (G[x.group] ? G[x.group].name : '') + '</span>' + (x.uses ? '<span class="us">' + x.uses + '</span>' : '') + '</p></article>'; }
    function draw() {
      var q = st.q.toLowerCase(), list = p.terms.filter(function (x) { return (!st.g || x.group === st.g) && (!q || strip_b13(x.term + ' ' + (x.abbr || '') + ' ' + (x.alt || '') + ' ' + x.def).toLowerCase().indexOf(q) >= 0); }).sort(function (a, b) { return strip_b13(a.term).localeCompare(strip_b13(b.term)); });
      root.querySelector('[data-ct]').textContent = list.length + ' term' + (list.length === 1 ? '' : 's');
      var has = {}; list.forEach(function (x) { has[first(x)] = 1; });
      root.querySelector('[data-az]').innerHTML = st.mode === 'az' ? LET.map(function (l) { return has[l] ? '<a href="#' + u + '-' + (l === '#' ? 'num' : l) + '">' + l + '</a>' : '<span aria-hidden="true">' + l + '</span>'; }).join('') : '';
      var out = root.querySelector('[data-out]');
      if (!list.length) { out.innerHTML = '<p class="vac-rl-empty">No terms match.</p>'; return; }
      var sections = st.mode === 'az' ? LET.filter(function (l) { return has[l]; }).map(function (l) { return { id: u + '-' + (l === '#' ? 'num' : l), head: l, items: list.filter(function (x) { return first(x) === l; }), big: true }; })
        : p.groups.map(function (g) { return { id: u + '-g-' + g.id, head: g.name, items: list.filter(function (x) { return x.group === g.id; }) }; }).filter(function (s) { return s.items.length; });
      out.innerHTML = sections.map(function (s) { return '<section class="sec' + (s.big ? ' lt' : '') + '" id="' + s.id + '" tabindex="-1"><h3>' + s.head + '</h3><div class="terms" style="--n:' + (p.cols || 3) + '">' + s.items.map(termCard).join('') + '</div></section>'; }).join('');
    }
    root.addEventListener('click', function (e) {
      var a = e.target.closest('.az a'); if (a) { e.preventDefault(); var s = root.querySelector(a.getAttribute('href')); if (s) { s.scrollIntoView({ behavior: 'smooth', block: 'start' }); s.focus({ preventScroll: true }); } return; }
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-g')) { st.g = b.dataset.g; root.querySelectorAll('[data-g]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }
      else if (b.dataset.m) { st.mode = b.dataset.m; root.querySelectorAll('[data-m]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }
      else return; draw();
    });
    var qi = root.querySelector('.q'); qi.addEventListener('input', function () { st.q = qi.value; draw(); });
    draw(); return root;
  };

  /* ---------------------------------------------------------------------
     IM-01 ScenarioCalculator · v3 · Interactive models
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · gap fills, round 4: compute() may return payback:{periods, values, format, caption} — a cumulative cash curve with the payback point
           when always (adds to the layers below)
       · build 4, Utilization Intelligence prototype: compute() may return range:{low, base, high, current?, format, caption} — drawn as a range strip under the KPIs
           when always (adds to the layers below)
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.ScenarioCalculator = layers([
    /* ---------- ScenarioCalculator ----------
       props: {presets:[{id, text, values:{...}}], checks:[{id, text, note, on}], sliders:[{id, text, min, max, step, value, format}], compute(values) → {kpis:[{value,label,color}], bars:[{label, sub, v, text, color}], note}} */
    function (t, p) {
      var state = {}; p.sliders.forEach(function (s) { state[s.id] = s.value; }); (p.checks || []).forEach(function (k) { state[k.id] = !!k.on; });
      var r = mount(t, '<div class="vac-calc"><div class="vac-ctl">' + (p.checks ? '<h6>' + (p.checksLabel || 'Segments') + '</h6>' + p.checks.map(function (k) { return '<label class="vac-ck"><input type="checkbox" data-c="' + k.id + '"' + (k.on ? ' checked' : '') + '>' + k.text + '<span>' + (k.note || '') + '</span></label>'; }).join('') : '') + (p.presets ? '<h6>' + (p.presetsLabel || 'Presets') + '</h6><div class="vac-seg" role="group" style="flex-wrap:wrap;border-radius:12px">' + p.presets.map(function (q, i) { return '<button type="button" data-p="' + q.id + '" aria-pressed="' + (i === (p.presetIndex || 0)) + '">' + q.text + '</button>'; }).join('') + '</div>' : '') + p.sliders.map(function (s) { return '<label class="vac-sl"><span>' + s.text + '</span><output data-o="' + s.id + '"></output><input type="range" data-s="' + s.id + '" min="' + s.min + '" max="' + s.max + '" step="' + (s.step || 1) + '" value="' + s.value + '"></label>'; }).join('') + '</div><div data-out aria-live="polite"></div></div>');
      function draw() {
        p.sliders.forEach(function (s) { r.querySelector('[data-o="' + s.id + '"]').textContent = I.fmt(state[s.id], s.format || {}); r.querySelector('[data-s="' + s.id + '"]').value = state[s.id]; });
        var o = p.compute(state), out = r.querySelector('[data-out]');
        out.innerHTML = '<div class="vac-stats" style="--n:' + o.kpis.length + ';margin-bottom:14px">' + o.kpis.map(function (k) { return '<div class="vac-stat"' + (k.color ? ' style="--sc:' + c(k.color) + '"' : '') + '><b>' + k.value + '</b><span>' + k.label + '</span></div>'; }).join('') + '</div><div data-chart></div>' + (o.note ? '<p class="vac-note">' + o.note + '</p>' : '');
        if (o.bars) V.FunnelBars(out.querySelector('[data-chart]'), { rows: o.bars, width: 680, labelW: 190 });
        if (o.columns) V.ProjectionColumns(out.querySelector('[data-chart]'), o.columns);
      }
      r.addEventListener('input', function (e) { var s = e.target.dataset.s; if (s) { state[s] = +e.target.value; draw(); } });
      r.addEventListener('change', function (e) { var k = e.target.dataset.c; if (k) { state[k] = e.target.checked; draw(); } });
      r.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (!b) return; r.querySelectorAll('[data-p]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); var q = p.presets.filter(function (x) { return x.id === b.dataset.p; })[0]; Object.keys(q.values).forEach(function (k) { state[k] = q.values[k]; }); draw(); });
      draw(); return r;
    },
    /* IM-01 ScenarioCalculator v2: compute() may return range:{low, base, high, current?, format, caption} — drawn as a range strip under the KPIs */
    { when: function (p) { return true; },
      render: function (t, p, older) {
        var last = null, q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; });
        q.compute = function (s) { last = p.compute(s); return last; };
        var root = older(t, q);
        function draw() {
          var out = root.querySelector('[data-out]'); if (!out || !last || !last.range) return;
          var g = last.range, F = function (v) { return fmt(v, g.format || {}); }, pts = [g.low, g.base, g.high].concat(g.current ? [g.current] : []);
          var mn = Math.min.apply(null, pts.map(function (x) { return x.value; })), mx = Math.max.apply(null, pts.map(function (x) { return x.value; })), pad = (mx - mn) * 0.12 || 1; mn -= pad; mx += pad;
          var W = 640, X = function (v) { return 20 + (W - 40) * (v - mn) / (mx - mn); };
          var s = '<svg class="vac-svg" viewBox="0 0 ' + W + ' 96" style="max-width:' + W + 'px" role="img" aria-label="' + esc((g.caption || 'Range') + ': ' + g.low.label + ' ' + F(g.low.value) + ', ' + g.base.label + ' ' + F(g.base.value) + ', ' + g.high.label + ' ' + F(g.high.value) + (g.current ? ', ' + g.current.label + ' ' + F(g.current.value) : '')) + '">';
          s += '<line x1="20" x2="' + (W - 20) + '" y1="44" y2="44" style="stroke:var(--line);stroke-width:2"/>';
          s += '<rect x="' + X(Math.min(g.low.value, g.high.value)) + '" y="36" width="' + Math.abs(X(g.high.value) - X(g.low.value)) + '" height="16" rx="4" style="fill:var(--accent-soft);stroke:var(--accent)"/>';
          [g.low, g.high].forEach(function (k, i) { var x = X(k.value); s += '<line x1="' + x + '" x2="' + x + '" y1="30" y2="58" style="stroke:var(--accent);stroke-width:2"/><text x="' + x + '" y="76" text-anchor="' + (x < W / 2 ? 'start' : 'end') + '" style="font-size:var(--fs-sm, 12px);fill:var(--text)">' + k.label + '</text><text x="' + x + '" y="91" text-anchor="' + (x < W / 2 ? 'start' : 'end') + '" style="font-size:var(--fs-sm, 12px);font-weight:700;fill:var(--ink)">' + F(k.value) + '</text>'; });
          var bx = X(g.base.value); s += '<line x1="' + bx + '" x2="' + bx + '" y1="26" y2="62" style="stroke:var(--ink);stroke-width:3"/><text x="' + bx + '" y="18" text-anchor="middle" style="font-size:var(--fs-sm, 12px);font-weight:700;fill:var(--ink)">' + g.base.label + ' ' + F(g.base.value) + '</text>';
          if (g.current) { var cx = X(g.current.value); s += '<path d="M' + cx + ' 31 l7 13 l-7 13 l-7 -13z" style="fill:var(--ok);stroke:var(--paper);stroke-width:2"/>'; }
          s += '</svg>';
          var old = out.querySelector('.vac-range'); if (old) old.remove();
          var box = document.createElement('div'); box.className = 'vac-range';
          box.innerHTML = (g.caption ? '<p class="cap">' + g.caption + '</p>' : '') + s + (g.current ? '<p class="cur"><i aria-hidden="true"></i>' + g.current.label + ': <b>' + F(g.current.value) + '</b></p>' : '');
          var chart = out.querySelector('[data-chart]'); out.insertBefore(box, chart);
        }
        ['input', 'change', 'click'].forEach(function (ev) { root.addEventListener(ev, function () { draw(); }); });
        draw(); return root;
      } },
    /* IM-01 ScenarioCalculator v3: compute() may return payback:{periods:[labels], values:[cumulative net], format?, caption?, periodName?} — drawn as a cumulative cash curve with the payback point marked */
    { when: function (p) { return true; },
      render: function (t, p, older) {
        var last = null, q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; });
        q.compute = function (s) { last = p.compute(s); return last; };
        var root = older(t, q);
        function draw() {
          var out = root.querySelector('[data-out]'); if (!out || !last || !last.payback) return;
          var g = last.payback, F = function (v) { return fmt(v, g.format || {}); }, vs = g.values, n = vs.length, nr = niceRange_g4(Math.min(0, Math.min.apply(null, vs)), Math.max(0, Math.max.apply(null, vs)), 4);
          var ml = 0; for (var q2 = 0; q2 <= nr.ticks; q2++) ml = Math.max(ml, F(nr.min + (nr.max - nr.min) * q2 / nr.ticks).length);
          var W = 680, H = 230, L = Math.max(54, 14 + ml * 6.8), R = 14, T = 14, B = 30, X = function (i) { return L + (W - L - R) * i / Math.max(1, n - 1); }, Y = function (v) { return T + (H - T - B) * (1 - (v - nr.min) / (nr.max - nr.min)); }, s = '', cross = -1;
          for (var i = 1; i < n; i++) if (vs[i - 1] < 0 && vs[i] >= 0) { cross = i; break; }
          for (var k = 0; k <= nr.ticks; k++) { var tv = nr.min + (nr.max - nr.min) * k / nr.ticks; s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(tv) + '" y2="' + Y(tv) + '"/>' + txt(L - 8, Y(tv) + 4, F(tv), 'ax', 'end'); }
          var pts = vs.map(function (v, i) { return X(i) + ',' + Y(v); }).join(' ');
          s += '<polygon points="' + X(0) + ',' + Y(0) + ' ' + pts + ' ' + X(n - 1) + ',' + Y(0) + '" style="fill:var(--accent);opacity:.12"/><line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(0) + '" y2="' + Y(0) + '" style="stroke:var(--ink);stroke-width:1.5"/><polyline points="' + pts + '" style="fill:none;stroke:var(--accent);stroke-width:2.5;stroke-linejoin:round"/>';
          var step = Math.ceil(n / 8); for (var j = 0; j < n; j += step) s += txt(X(j), H - 10, esc(g.periods[j]), 'ax', 'middle');
          if (cross >= 0) { var px = X(cross - 1) + (X(cross) - X(cross - 1)) * (-vs[cross - 1]) / (vs[cross] - vs[cross - 1]); s += '<circle cx="' + px + '" cy="' + Y(0) + '" r="6" style="fill:var(--ok);stroke:var(--paper);stroke-width:2"/>' + halo(px + 8, Y(0) - 10, 'Pays back in ' + (g.periodName || 'period') + ' ' + esc(g.periods[cross]), 'font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)'); }
          var lowI = vs.indexOf(Math.min.apply(null, vs)); if (vs[lowI] < 0) s += halo(X(lowI) + 8, Y(vs[lowI]) + 16, 'Deepest ' + F(vs[lowI]), 'font-size:var(--fs-xs, 11px);font-weight:800;fill:var(--warn)');
          s += halo(X(n - 1) - 4, Y(vs[n - 1]) - 10, F(vs[n - 1]), 'font-size:var(--fs-sm, 12px);font-weight:800;fill:var(--ink)', 'end');
          var sum = cross >= 0 ? 'Pays back in ' + (g.periodName || 'period') + ' ' + g.periods[cross] + '; cumulative ' + F(vs[n - 1]) + ' by ' + g.periods[n - 1] + '.' : 'Does not pay back by ' + g.periods[n - 1] + ' (cumulative ' + F(vs[n - 1]) + ').';
          var old = out.querySelector('.vac-pay'); if (old) old.remove();
          var bx = document.createElement('div'); bx.className = 'vac-pay';
          bx.innerHTML = '<p class="cap">' + (g.caption || 'Cumulative net cash') + '</p><div class="vac-chart">' + I.svg(W, H, s, (g.caption || 'Cumulative net cash') + '. ' + sum) + '</div><p class="vac-note" style="margin-top:4px">' + (cross >= 0 ? '<b style="color:var(--ok)">✓</b> ' : '<b style="color:var(--warn)">✕</b> ') + esc(sum) + '</p>';
          var chart = out.querySelector('[data-chart]'); out.insertBefore(bx, chart);
        }
        ['input', 'change', 'click'].forEach(function (ev) { root.addEventListener(ev, function () { draw(); }); });
        draw(); return root;
      } }
  ]);

  /* ---------------------------------------------------------------------
     IM-02 WeightedScorer · v2 · Interactive models
     First logged from Twin Health Prep Guide. Layers, newest checked first:
       · build 5, Job Lead Tracker: variant 'ranking' (static ranked list with stacked part bars and tiers) and 'scorecard' (weight cards + heat-cell table)
           when p.variant === 'ranking' || p.variant === 'scorecard'
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  (function () {
    function tierOf(tiers, s) { if (!tiers) return null; for (var i = 0; i < tiers.length; i++) if (s >= tiers[i].min) return tiers[i].label; return tiers[tiers.length - 1].label; }
    function head(it) { return '<div class="nm"><b>' + it.name + '</b>' + (it.sub ? '<small>' + it.sub + '</small>' : '') + (it.chips || it.meta ? '<p>' + (it.chips || []).map(function (x) { return '<span class="vac-pill ' + (x.tone || '') + '">' + x.text + '</span>'; }).join('') + (it.meta ? '<span class="mt">' + it.meta + '</span>' : '') + '</p>' : '') + '</div>'; }
    V.WeightedScorer = layers([
      /* ---------- WeightedScorer ----------
         props: {criteria:[{id, name, color, weight}], options:[{name, verdict, verdictColor, scores:{id:1..5}, why:{id:text}}]} — weights rescale to 100 */
      function (t, p) {
        var w = {}; p.criteria.forEach(function (k) { w[k.id] = k.weight; });
        var r = mount(t, '<div class="vac-calc" style="grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)"><div><h3 class="vac-h3">Weights<small>Relative; scores rescale to 100</small></h3><div style="display:grid;gap:12px">' + p.criteria.map(function (k) { return '<label class="vac-sl" style="--sw:' + c(k.color) + '"><span><i></i>' + k.name + '</span><output data-o="' + k.id + '"></output><input type="range" min="0" max="40" value="' + k.weight + '" data-s="' + k.id + '"></label>'; }).join('') + '</div><button type="button" class="vac-btn" data-reset style="margin-top:14px">Reset weights</button></div><div><h3 class="vac-h3">Weighted score<small>Out of 100</small></h3><div data-out class="vac-chart"></div>' + I.legend(p.criteria.map(function (k) { return { text: k.name, color: k.color, shape: 'sq' }; })) + '</div></div>');
        function draw() {
          var tw = p.criteria.reduce(function (a, k) { return a + w[k.id]; }, 0) || 1, W = 520, LW = 170, x0 = LW, x1 = W - 40, s = '';
          p.criteria.forEach(function (k) { r.querySelector('[data-o="' + k.id + '"]').textContent = w[k.id]; });
          var rows = p.options.map(function (o) { var parts = p.criteria.map(function (k) { return { k: k, v: w[k.id] / tw * (o.scores[k.id] / 5) * 100 }; }); return { o: o, parts: parts, tot: parts.reduce(function (a, x) { return a + x.v; }, 0) }; }).sort(function (a, b) { return b.tot - a.tot; });
          [0, 25, 50, 75, 100].forEach(function (v) { var x = x0 + (x1 - x0) * v / 100; s += '<line class="grid" x1="' + x + '" x2="' + x + '" y1="0" y2="' + (rows.length * 46) + '"/><text x="' + x + '" y="' + (rows.length * 46 + 16) + '" text-anchor="middle" class="ax">' + v + '</text>'; });
          rows.forEach(function (row, i) {
            var y = i * 46 + 8, acc = x0; s += '<text x="0" y="' + (y + 12) + '" class="lbl">' + row.o.name + '</text><text x="0" y="' + (y + 26) + '" style="font-size:var(--fs-xs-plus, 11.5px);font-weight:700;fill:' + c(row.o.verdictColor || 'ok') + '">' + (row.o.verdict || '') + '</text>';
            row.parts.forEach(function (pt) { var ww = (x1 - x0) * pt.v / 100; s += '<rect class="hit" x="' + acc + '" y="' + y + '" width="' + Math.max(0, ww - 1.5) + '" height="24" style="fill:' + c(pt.k.color) + '" data-tip="' + esc('<b>' + pt.k.name + ': ' + row.o.scores[pt.k.id] + '/5</b>' + ((row.o.why || {})[pt.k.id] || '')) + '"/>'; acc += ww; });
            s += '<text x="' + (acc + 8) + '" y="' + (y + 17) + '" class="val">' + Math.round(row.tot) + '</text>';
          });
          var out = r.querySelector('[data-out]'); out.innerHTML = I.svg(W, rows.length * 46 + 24, s, 'Weighted scores'); I.wireTips(out);
        }
        r.addEventListener('input', function (e) { var s = e.target.dataset.s; if (s) { w[s] = +e.target.value; draw(); } });
        r.querySelector('[data-reset]').addEventListener('click', function () { p.criteria.forEach(function (k) { w[k.id] = k.weight; r.querySelector('[data-s="' + k.id + '"]').value = k.weight; }); draw(); });
        draw(); return r;
      },
      /* IM-02 WeightedScorer v2: variant 'ranking' (static ranked list with stacked part bars and tiers) and 'scorecard' (weight cards + heat-cell table) */
      { when: function (p) { return p.variant === 'ranking' || p.variant === 'scorecard'; },
        render: function (t, p) {
          var root = I.el(t), fsel = p.filters ? p.filters[0].id : null, open = false, w = {};
          p.criteria.forEach(function (k) { w[k.id] = k.weight; });
          var total = p.criteria.reduce(function (a, k) { return a + (k.max || 0); }, 0) || 100;
          function score(it) {
            if (p.variant === 'ranking') return p.criteria.reduce(function (a, k) { return a + (it.scores[k.id] || 0); }, 0) / total * 100;
            var tw = p.criteria.reduce(function (a, k) { return a + w[k.id]; }, 0) || 1;
            return p.criteria.reduce(function (a, k) { return a + w[k.id] / tw * (it.scores[k.id] || 0); }, 0);
          }
          function draw() {
            var flt = p.filters ? p.filters.filter(function (f) { return f.id === fsel; })[0] : null;
            var rows = p.items.filter(function (it) { return !flt || !flt.test || flt.test(it); }).map(function (it) { return { it: it, s: score(it) }; }).sort(function (a, b) { return b.s - a.s; });
            var shown = p.show && !open ? rows.slice(0, p.show) : rows, h = '', last = null, tw = p.criteria.reduce(function (a, k) { return a + (w[k.id] || 0); }, 0) || 1;
            if (p.variant === 'scorecard') h += '<div class="vac-wcards" style="--n:' + p.criteria.length + '">' + p.criteria.map(function (k) { return '<label class="wc"><span class="hd"><b>' + k.name + '</b><output>' + Math.round(100 * w[k.id] / tw) + '%</output></span><input type="range" min="0" max="40" value="' + w[k.id] + '" data-w="' + k.id + '" aria-label="' + esc(k.name + ' weight') + '">' + (k.desc ? '<small>' + k.desc + '</small>' : '') + '</label>'; }).join('') + '</div>';
            var bar = (p.filters ? chipRow(p.filters.map(function (f) { return { id: f.id, text: f.text, count: p.items.filter(function (it) { return !f.test || f.test(it); }).length }; }), fsel, 'Filter') : '<span></span>');
            bar += p.variant === 'ranking' ? I.legend(p.criteria.map(function (k) { return { text: k.name + ' ' + k.max, color: k.color, shape: 'sq' }; })) : '<button type="button" class="vac-btn" data-reset>Reset weights</button>';
            h += '<div class="vac-rk-bar">' + bar + '</div><div class="vac-rk ' + p.variant + '" style="--n:' + p.criteria.length + '">';
            if (p.variant === 'scorecard') h += '<div class="th"><span>#</span><span>' + (p.nameLabel || 'Option') + '</span>' + p.criteria.map(function (k) { return '<span class="c">' + (k.short || k.name) + '</span>'; }).join('') + '<span class="c">Score</span></div>';
            shown.forEach(function (r, i) {
              var tr = tierOf(p.tiers, r.s); if (tr && tr !== last) { h += '<p class="tier">' + tr + '</p>'; last = tr; }
              var it = r.it, body;
              if (p.variant === 'ranking') {
                body = '<div class="sb"><span class="trk" role="img" aria-label="' + esc(p.criteria.map(function (k) { return k.name + ' ' + (it.scores[k.id] || 0) + ' of ' + k.max; }).join(', ')) + '">' + p.criteria.map(function (k) { return '<i style="width:' + (100 * (it.scores[k.id] || 0) / total) + '%;background:' + c(k.color) + '" data-tip="' + esc('<b>' + k.name + ': ' + (it.scores[k.id] || 0) + '/' + k.max + '</b>' + ((it.why || {})[k.id] || '')) + '"></i>'; }).join('') + '</span><small>' + p.criteria.map(function (k) { return k.name + ' ' + (it.scores[k.id] || 0) + '/' + k.max; }).join('<span aria-hidden="true">  </span>') + '</small></div>';
              } else {
                body = p.criteria.map(function (k) { var v = Math.round(it.scores[k.id] || 0), lv = v >= 80 ? 4 : v >= 65 ? 3 : v >= 50 ? 2 : v >= 30 ? 1 : 0, bg = ['var(--panel)', 'color-mix(in srgb,var(--ok) 22%,var(--paper))', 'color-mix(in srgb,var(--ok) 40%,var(--paper))', 'color-mix(in srgb,var(--ok) 70%,var(--paper))', 'var(--ok)'][lv]; return '<span class="hc" style="background:' + bg + ';color:' + (lv === 4 ? onFill('ok') : lv === 3 ? onMix('ok', 70) : 'var(--ink)') + '" aria-label="' + esc(k.name + ' ' + v + ' of 100') + '">' + v + '</span>'; }).join('');
              }
              h += '<div class="row"><span class="rn">' + (i + 1) + '</span>' + head(it) + body + '<span class="sc"><b>' + Math.round(r.s) + '</b><small>/ 100</small></span></div>';
            });
            h += '</div>';
            if (p.show && rows.length > p.show) h += '<button type="button" class="vac-btn" data-more aria-expanded="' + open + '">' + (open ? 'Show top ' + p.show : 'Show all ' + rows.length) + '</button>';
            mount(root, h); I.wireTips(root);
          }
          wireChips(root, function (f) { fsel = f; draw(); var b = root.querySelector('[data-f="' + f + '"]'); if (b) b.focus(); });
          root.addEventListener('click', function (e) { if (e.target.closest('[data-more]')) { open = !open; draw(); root.querySelector('[data-more]').focus(); } if (e.target.closest('[data-reset]')) { p.criteria.forEach(function (k) { w[k.id] = k.weight; }); draw(); } });
          root.addEventListener('input', function (e) { var k = e.target.dataset.w; if (!k) return; w[k] = +e.target.value; draw(); var s = root.querySelector('[data-w="' + k + '"]'); s.focus(); });
          draw(); return root;
        } }
    ]);
  })();

  /* ---------------------------------------------------------------------
     IM-03 GuidedIntake · v1 · Interactive models
     First logged from Utilization Intelligence prototype.
     --------------------------------------------------------------------- */
  /* ---------- IM-03 GuidedIntake ----------
     props: {title, lede, disclaimer, fields:[{id, label, options:[{value, text}]}], context?:{label, placeholder}, attach?:{label, note},
             button, evaluate(answers) → {verdict:'ok'|'caution'|'stop', title, explanation, direction?}, foot} */
  V.GuidedIntake = function (t, p) {
    var u = 'gi' + Math.random().toString(36).slice(2, 7);
    var h = '<section class="vac-gi"><div class="hd"><div><h4>' + p.title + '</h4>' + (p.lede ? '<p>' + p.lede + '</p>' : '') + '</div>' + (p.disclaimer ? '<span class="dc">' + p.disclaimer + '</span>' : '') + '</div><form novalidate><div class="fs">' +
      p.fields.map(function (f) { return '<label><span>' + f.label + '</span><select name="' + f.id + '">' + f.options.map(function (o) { var v = typeof o === 'object' ? o : { value: o, text: o }; return '<option value="' + esc(v.value) + '">' + v.text + '</option>'; }).join('') + '</select></label>'; }).join('') + '</div>' +
      (p.context ? '<label class="wide"><span>' + p.context.label + ' <em>optional</em></span><input type="text" name="_context" placeholder="' + esc(p.context.placeholder || '') + '"></label>' : '') +
      (p.attach ? '<div class="wide"><span class="lb">' + p.attach.label + ' <em>optional</em></span><label class="drop" for="' + u + 'f"><input type="file" id="' + u + 'f" name="_file"><span data-fn>Drop a file here, or choose one</span></label>' + (p.attach.note ? '<p class="nt">' + p.attach.note + '</p>' : '') + '</div>' : '') +
      '<div class="go"><button type="submit" class="vac-btn solid">' + (p.button || 'Get guidance') + '</button></div></form><div class="out" aria-live="polite"></div>' + (p.foot ? '<p class="vac-note">' + p.foot + '</p>' : '') + '</section>';
    var r = mount(t, h), form = r.querySelector('form'), fi = r.querySelector('input[type=file]');
    var drop = r.querySelector('.drop');
    if (fi) {
      fi.addEventListener('change', function () { r.querySelector('[data-fn]').textContent = fi.files.length ? 'Attached: ' + fi.files[0].name : 'Drop a file here, or choose one'; });
      ['dragover', 'dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.toggle('over', ev === 'dragover'); if (ev === 'drop' && e.dataTransfer.files.length) { try { fi.files = e.dataTransfer.files; } catch (x) {} r.querySelector('[data-fn]').textContent = 'Attached: ' + e.dataTransfer.files[0].name; } }); });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var a = {}; p.fields.forEach(function (f) { a[f.id] = form.elements[f.id].value; }); if (form.elements._context) a.context = form.elements._context.value;
      var o = p.evaluate(a) || {}, w = { ok: ['ok', 'Go ahead'], caution: ['mid', 'Check first'], stop: ['warn', 'Stop'] }[o.verdict] || ['', 'Guidance'];
      r.querySelector('.out').innerHTML = '<div class="res ' + (o.verdict || '') + '"><p class="vd"><span class="vac-pill ' + w[0] + '">' + w[1] + '</span><b>' + (o.title || '') + '</b></p>' + (o.explanation ? '<p>' + o.explanation + '</p>' : '') + (o.direction ? '<div class="dir"><small>What to do</small><p>' + o.direction + '</p></div>' : '') + '</div>';
    });
    return r;
  };

  /* ---------------------------------------------------------------------
     MK-01 PhoneMockup · v1 · Mockups
     First logged from Twin Health Prep Guide.
     --------------------------------------------------------------------- */
  /* props: {phones:[{caption, kind:'rich'|'simple', ...content}], notes:[[...]], howto:[{title, text}]} */
  V.PhoneMockup = function (t, p) {
    function rich(d) { return '<div class="hd"><b>' + d.greeting + '</b><span>' + d.day + '</span></div><div class="cd"><small>' + d.metric.label + '</small><b>' + d.metric.value + '</b><svg viewBox="0 0 200 34" width="100%" height="34" aria-hidden="true"><polyline points="0,22 20,20 40,24 60,18 80,21 100,14 120,17 140,10 160,15 180,12 200,16" fill="none" stroke-width="1.8" style="stroke:var(--accent)"/></svg></div><div class="rw">' + d.tiles.map(function (x) { return '<div class="cd"><small>' + x[0] + '</small><b>' + x[1] + '</b></div>'; }).join('') + '</div><div class="cd"><small>Today’s plan</small>' + d.plan.map(function (x) { return '<span class="mchip">' + x + '</span>'; }).join('') + '</div><div class="cd"><small>Insight</small><b style="font-size:var(--fs-md, 13px)">' + d.insight + '</b></div><div class="tab"><span>Home</span><span>Log</span><span>Insights</span><span>Chat</span></div>'; }
    function simple(d) { return '<div class="hd"><b>' + d.greeting + '</b></div><div class="note">' + d.note + '</div>' + d.tasks.map(function (x) { return '<div class="task' + (x.done ? ' done' : '') + '"><i>' + (x.done ? '✓' : '') + '</i>' + x.text + '</div>'; }).join('') + d.buttons.map(function (b, i) { return '<span class="bigbtn' + (i ? ' alt' : '') + '">' + b + '</span>'; }).join('') + '<div class="tab"><span>Today</span><span>My progress</span><span>Help</span></div>'; }
    return mount(t, '<div class="vac-phones">' + p.phones.map(function (ph, i) { return '<div><p class="vac-phone-cap" style="font-size:var(--fs-xs, 11px);font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin:0 0 8px">' + ph.caption + '</p><div class="vac-phone' + (ph.kind === 'simple' ? ' big' : '') + '"><div class="notch"><i></i></div><div class="scr">' + (ph.kind === 'simple' ? simple(ph) : rich(ph)) + '</div></div>' + (p.notes && p.notes[i] ? '<ul class="vac-phone-notes">' + p.notes[i].map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>' : '') + '</div>'; }).join('') + (p.howto ? '<div style="flex:1;min-width:0"><p style="font-size:var(--fs-xs, 11px);font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin:0 0 8px">How to talk through it</p><div class="vac-howto" style="border:1px solid var(--line);border-radius:12px;padding:14px">' + p.howto.map(function (h, i) { return '<div><em>' + (i + 1) + '</em><div><b>' + h.title + '</b><p>' + h.text + '</p></div></div>'; }).join('') + '</div></div>' : '') + '</div>');
  };


  /* ---------------------------------------------------------------------
     MK-02 ScreenFrame · v1 · Mockups
     First logged from gap fills, round 3.
     --------------------------------------------------------------------- */
  /* ---------- MK-02 ScreenFrame ----------
     {chrome?:'browser'|'laptop', url?, width?:760, height?:440, image?:{src, alt}, html?, onScreen?(el),
      callouts?:[{x, y, title, text}] (x, y in % of the screen), notes?:'right'|'below', caption?, title?} */
  V.ScreenFrame = function (t, p) {
    var ch = p.chrome || 'browser', w = p.width || 760, h = p.height || 440, cos = p.callouts || [], sid = nid('sf');
    var bar = ch === 'browser' ? '<div class="bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="url">' + esc(p.url || '') + '</span></div>' : '';
    var content = p.image ? '<img src="' + esc(p.image.src) + '" alt="' + esc(p.image.alt || '') + '">' : (p.html || '');
    var marks = cos.map(function (co, i) { return '<span class="mk" data-n="' + (i + 1) + '" style="left:' + co.x + '%;top:' + co.y + '%" aria-hidden="true">' + (i + 1) + '</span>'; }).join('');
    var dev = '<div class="dev" style="width:' + w + 'px">' + bar + '<div class="scr" style="height:' + h + 'px"><div class="sc" id="' + sid + '">' + content + '</div>' + marks + '</div></div>' + (ch === 'laptop' ? '<div class="base" style="width:' + (w + 80) + 'px" aria-hidden="true"></div>' : '');
    var notes = cos.length ? '<ol class="notes" aria-label="Callouts">' + cos.map(function (co, i) { return '<li data-n="' + (i + 1) + '"><span class="n" aria-hidden="true">' + (i + 1) + '</span><div><b><span class="vac-sr">' + (i + 1) + '. </span>' + co.title + '</b>' + (co.text ? '<p>' + co.text + '</p>' : '') + '</div></li>'; }).join('') + '</ol>' : '';
    var r = mount(t, '<figure class="vac-scrf ' + ch + (p.notes === 'below' ? ' below' : '') + '" style="--w:' + (w + (ch === 'laptop' ? 80 : 0)) + 'px">' + (p.title ? '<h3 class="vac-h3">' + p.title + '</h3>' : '') + '<div class="lay"><div class="devw">' + dev + (p.caption ? '<figcaption>' + p.caption + '</figcaption>' : '') + '</div>' + notes + '</div></figure>');
    var el = r.querySelector('#' + sid);
    if (p.onScreen && el) p.onScreen(el);
    r.querySelectorAll('.notes li').forEach(function (li) {
      var mk = r.querySelector('.mk[data-n="' + li.getAttribute('data-n') + '"]');
      li.addEventListener('mouseenter', function () { if (mk) mk.classList.add('on'); });
      li.addEventListener('mouseleave', function () { if (mk) mk.classList.remove('on'); });
    });
    return r;
  };
  /* ---------------------------------------------------------------------
     MP-01 FlyerSheet · v1 · Marketing & print
     First logged from SimpleTherapy flyers.
     --------------------------------------------------------------------- */
  /* ---------- MP-01 FlyerSheet ----------
     props: {size?:'letter'|'a4', kicker, title, lede?, hero?:{value, label}, footer?:{method?, sources?, note?}, onBody(el)} */
  V.FlyerSheet = function (t, p) {
    var r = mount(t, '<article class="vac-fly ' + (p.size === 'a4' ? 'a4' : 'letter') + '"><header class="hd"><div class="tx">' + (p.kicker ? '<p class="k"><i aria-hidden="true"></i>' + p.kicker + '</p>' : '') + '<h1>' + p.title + '</h1>' + (p.lede ? '<p class="ld">' + p.lede + '</p>' : '') + '</div>' +
      (p.hero ? '<div class="hero"><b>' + p.hero.value + '</b><span>' + p.hero.label + '</span></div>' : '') + '</header><div class="bd" data-body></div>' +
      (p.footer ? '<footer class="ft">' + (p.footer.method ? '<p><b>Method:</b> ' + p.footer.method + '</p>' : '') + (p.footer.note ? '<p>' + p.footer.note + '</p>' : '') + (p.footer.sources ? '<p><b>Sources:</b> ' + p.footer.sources + '</p>' : '') + '</footer>' : '') + '</article>');
    if (p.onBody) p.onBody(r.querySelector('[data-body]'));
    return r;
  };

  /* ---------------------------------------------------------------------
     MP-02 OfferPanel · v1 · Marketing & print
     First logged from SimpleTherapy flyers.
     --------------------------------------------------------------------- */
  /* ---------- MP-02 OfferPanel ----------
     props: {variant?:'grid'|'strip'|'pills', kicker?, title?, features?:[{text, sub?, color?}], facts?:[html], items?:[{title, text}], pills?:[{lead, text}], foot?} */
  V.OfferPanel = function (t, p) {
    var v = p.variant || 'grid', h = '<section class="vac-offer ' + v + '">';
    if (v === 'strip') {
      h += '<p class="lab">' + (p.title || 'Included') + '</p>' + p.items.map(function (k) { return '<div class="it"><b>' + k.title + '</b><span>' + k.text + '</span></div>'; }).join('');
    } else {
      h += '<div class="hd">' + (p.kicker ? '<p class="k">' + p.kicker + '</p>' : '') + (p.title ? '<h3>' + p.title + '</h3>' : '') + '</div>';
      if (v === 'pills') h += '<ul class="pl">' + p.pills.map(function (k) { return '<li><b>' + k.lead + '</b> ' + (k.text || '') + '</li>'; }).join('') + '</ul>';
      else h += '<div class="bdy"><ul class="ft">' + p.features.map(function (k) { return '<li style="--c:' + c(k.color || 'accent') + ';--cf:' + I.onFill(k.color || 'accent') + '"><i aria-hidden="true">' + esc(String(k.text).replace(/<[^>]+>/g, '').charAt(0)) + '</i><span>' + k.text + (k.sub ? '<small>' + k.sub + '</small>' : '') + '</span></li>'; }).join('') + '</ul>' + (p.facts ? '<ul class="fa">' + p.facts.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' : '') + '</div>';
      if (p.foot) h += '<p class="fo">' + p.foot + '</p>';
    }
    return mount(t, h + '</section>');
  };

  /* ---------------------------------------------------------------------
     MP-03 CtaBand · v1 · Marketing & print
     First logged from SimpleTherapy flyers.
     --------------------------------------------------------------------- */
  /* ---------- MP-03 CtaBand ----------
     props: {variant?:'band'|'line', title?, text, tag?, qr?:true|string, button?:{text, href}} */
  V.CtaBand = function (t, p) {
    if (p.variant === 'line') return mount(t, '<p class="vac-cta line">' + (p.tag ? '<span class="tg">' + p.tag + '</span>' : '') + '<span class="tx">' + p.text + '</span>' + (p.button ? '<a class="bt" href="' + esc(p.button.href || '#') + '">' + p.button.text + '</a>' : '') + '</p>');
    return mount(t, '<section class="vac-cta band">' + (p.qr ? '<span class="qr" role="img" aria-label="' + esc(typeof p.qr === 'string' ? p.qr : 'QR code placeholder') + '">QR</span>' : '') + '<div class="tx">' + (p.title ? '<h3>' + p.title + '</h3>' : '') + '<p>' + p.text + '</p></div>' + (p.button ? '<a class="bt" href="' + esc(p.button.href || '#') + '">' + p.button.text + '</a>' : '') + '</section>');
  };

  /* ---------------------------------------------------------------------
     FC-01 FormField · v1 · Forms & controls
     First logged from gap fills, round 1.
     --------------------------------------------------------------------- */
  /* ---------- FC-01 FormField ----------
     props: {cols?:1|2|3, fields:[{id, label, type?:'text'|'email'|'number'|'date'|'select'|'textarea', value?, placeholder?, options?, help?, error?, required?, prefix?, suffix?, wide?}], onChange?(values)} */
  V.FormField = function (t, p) {
    var u = uid_b10('ff');
    var h = '<div class="vac-form" style="--n:' + (p.cols || 2) + '">' + p.fields.map(function (f) {
      var id = u + f.id, d = [], ty = f.type || 'text';
      if (f.help) d.push(id + 'h'); if (f.error) d.push(id + 'e');
      var at = ' id="' + id + '" name="' + esc(f.id) + '"' + (f.required ? ' required aria-required="true"' : '') + (f.error ? ' aria-invalid="true"' : '') + (d.length ? ' aria-describedby="' + d.join(' ') + '"' : '');
      var ctl = ty === 'select' ? '<select' + at + '>' + (f.placeholder ? '<option value="">' + esc(f.placeholder) + '</option>' : '') + (f.options || []).map(function (o) { var v = typeof o === 'object' ? o : { value: o, text: o }; return '<option value="' + esc(v.value) + '"' + (String(v.value) === String(f.value) ? ' selected' : '') + '>' + v.text + '</option>'; }).join('') + '</select>'
        : ty === 'textarea' ? '<textarea rows="3"' + at + ' placeholder="' + esc(f.placeholder || '') + '">' + esc(f.value || '') + '</textarea>'
        : '<input type="' + ty + '"' + at + ' value="' + esc(f.value == null ? '' : f.value) + '" placeholder="' + esc(f.placeholder || '') + '">';
      if (f.prefix || f.suffix) ctl = '<span class="af">' + (f.prefix ? '<em>' + f.prefix + '</em>' : '') + ctl + (f.suffix ? '<em>' + f.suffix + '</em>' : '') + '</span>';
      return '<div class="fld' + (f.error ? ' err' : '') + (f.wide ? ' wide' : '') + '"><label for="' + id + '">' + f.label + (f.required ? '<span class="rq" aria-hidden="true"> *</span>' : '') + '</label>' + ctl + (f.help ? '<p class="hp" id="' + id + 'h">' + f.help + '</p>' : '') + (f.error ? '<p class="er" id="' + id + 'e"><b aria-hidden="true">!</b> ' + f.error + '</p>' : '') + '</div>';
    }).join('') + '</div>';
    var r = mount(t, h);
    if (p.onChange) r.addEventListener('input', function () { var o = {}; r.querySelectorAll('[name]').forEach(function (x) { o[x.name] = x.value; }); p.onChange(o); });
    return r;
  };

  /* ---------------------------------------------------------------------
     FC-02 ChoiceGroup · v1 · Forms & controls
     First logged from gap fills, round 1.
     --------------------------------------------------------------------- */
  /* ---------- FC-02 ChoiceGroup ----------
     props: {variant:'switch'|'checkbox'|'radio', legend, help?, items:[{id, text, sub?, on?, disabled?}], inline?, onChange?(state)} */
  V.ChoiceGroup = function (t, p) {
    var u = uid_b10('cg'), v = p.variant || 'checkbox';
    var items = p.items.map(function (k) {
      var id = u + k.id;
      if (v === 'switch') return '<div class="sw"><span><label for="' + id + '">' + k.text + '</label>' + (k.sub ? '<small>' + k.sub + '</small>' : '') + '</span><button type="button" role="switch" id="' + id + '" data-id="' + esc(k.id) + '" aria-checked="' + !!k.on + '"' + (k.disabled ? ' disabled' : '') + '><i aria-hidden="true"></i><em aria-hidden="true">' + (k.on ? 'On' : 'Off') + '</em></button></div>';
      return '<label class="ch" for="' + id + '"><input type="' + v + '" id="' + id + '" name="' + u + '" data-id="' + esc(k.id) + '"' + (k.on ? ' checked' : '') + (k.disabled ? ' disabled' : '') + '><span>' + k.text + (k.sub ? '<small>' + k.sub + '</small>' : '') + '</span></label>';
    }).join('');
    var r = mount(t, '<fieldset class="vac-choice ' + v + (p.inline ? ' inline' : '') + '"><legend>' + p.legend + '</legend>' + (p.help ? '<p class="hp">' + p.help + '</p>' : '') + '<div class="its">' + items + '</div></fieldset>');
    function state() { var s = {}; r.querySelectorAll('[data-id]').forEach(function (x) { s[x.dataset.id] = x.getAttribute('role') === 'switch' ? x.getAttribute('aria-checked') === 'true' : x.checked; }); return s; }
    r.addEventListener('click', function (e) { var b = e.target.closest('[role="switch"]'); if (!b || b.disabled) return; var on = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', on); b.querySelector('em').textContent = on ? 'On' : 'Off'; p.onChange && p.onChange(state()); });
    r.addEventListener('change', function () { p.onChange && p.onChange(state()); });
    return r;
  };

  /* ---------------------------------------------------------------------
     FC-03 ButtonSet · v1 · Forms & controls
     First logged from gap fills, round 1.
     --------------------------------------------------------------------- */
  /* ---------- FC-03 ButtonSet ----------
     props: {groups:[{label?, buttons:[{text, kind?:'primary'|'secondary'|'ghost'|'danger', size?:'sm'|'md'|'lg', disabled?, loading?, href?}]}]} */
  V.ButtonSet = function (t, p) {
    return mount(t, '<div class="vac-btns">' + p.groups.map(function (g) {
      return '<div class="row">' + (g.label ? '<p class="lab">' + g.label + '</p>' : '') + '<div class="bs">' + g.buttons.map(function (b) {
        var cls = 'vac-b ' + (b.kind || 'primary') + ' ' + (b.size || 'md') + (b.loading ? ' busy' : ''), inner = (b.loading ? '<i class="sp" aria-hidden="true"></i>' : '') + '<span>' + b.text + '</span>';
        return b.href ? '<a class="' + cls + '" href="' + esc(b.href) + '">' + inner + '</a>' : '<button type="button" class="' + cls + '"' + (b.disabled ? ' disabled' : '') + (b.loading ? ' aria-busy="true" aria-disabled="true"' : '') + '>' + inner + '</button>';
      }).join('') + '</div></div>';
    }).join('') + '</div>');
  };

  /* ---------------------------------------------------------------------
     FC-04 Tabs · v2 · Forms & controls
     First logged from gap fills, round 1. Layers, newest checked first:
       · build 11, ST Product Marketing Hub: tabs[].sub (a second line under each label)
           when p.tabs.some(function (k) { return k.sub; })
       · otherwise: the default renderer
     --------------------------------------------------------------------- */
  V.Tabs = layers([
    /* ---------- FC-04 Tabs ----------
       props: {variant?:'line'|'pill', tabs:[{id, text, count?, panel (html)}], selected?, onChange?(id)} — roving tabindex, arrow keys, Home/End */
    function (t, p) {
      var u = uid_b10('tb'), sel = p.selected || p.tabs[0].id;
      var r = mount(t, '<div class="vac-tabs ' + (p.variant || 'line') + '"><div class="tl" role="tablist">' + p.tabs.map(function (k) { var on = k.id === sel; return '<button type="button" role="tab" id="' + u + k.id + 't" aria-controls="' + u + k.id + 'p" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" data-id="' + esc(k.id) + '">' + k.text + (k.count != null ? '<em>' + k.count + '</em>' : '') + '</button>'; }).join('') + '</div>' +
        p.tabs.map(function (k) { return '<div role="tabpanel" id="' + u + k.id + 'p" aria-labelledby="' + u + k.id + 't" tabindex="0"' + (k.id === sel ? '' : ' hidden') + '>' + (k.panel || '') + '</div>'; }).join('') + '</div>');
      var tabs = [].slice.call(r.querySelectorAll('[role="tab"]'));
      function pick(b, focus) { tabs.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; r.querySelector('#' + x.getAttribute('aria-controls')).hidden = !on; }); if (focus) b.focus(); p.onChange && p.onChange(b.dataset.id); }
      r.addEventListener('click', function (e) { var b = e.target.closest('[role="tab"]'); if (b) pick(b); });
      r.addEventListener('keydown', function (e) { var i = tabs.indexOf(document.activeElement); if (i < 0) return; var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null; if (n == null) return; e.preventDefault(); pick(tabs[(n + tabs.length) % tabs.length], true); });
      return r;
    },
    /* ---------- FC-04 Tabs v2: tabs[].sub (a second line under each label) ---------- */
    { when: function (p) { return p.tabs.some(function (k) { return k.sub; }); },
      render: function (t, p, older) {
        var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; });
        q.tabs = p.tabs.map(function (k) { var o = {}; Object.keys(k).forEach(function (x) { o[x] = k[x]; }); o.text = '<span class="tl2"><span>' + k.text + '</span>' + (k.sub ? '<small>' + k.sub + '</small>' : '') + '</span>'; return o; });
        var r = older(t, q); r.querySelector('.vac-tabs').classList.add('subbed'); return r;
      } }
  ]);

  /* ---------------------------------------------------------------------
     SF-01 EmptyState · v1 · States & feedback
     First logged from gap fills, round 1.
     --------------------------------------------------------------------- */
  (function () {
    var GLYPH = { empty: '<rect x="10" y="14" width="28" height="22" rx="3"/><path d="M10 22h28"/>', search: '<circle cx="21" cy="21" r="9"/><path d="M28 28l8 8"/>', error: '<path d="M24 9l16 28H8z"/><path d="M24 20v8M24 32v1"/>', locked: '<rect x="12" y="22" width="24" height="16" rx="3"/><path d="M17 22v-5a7 7 0 0114 0v5"/>', done: '<circle cx="24" cy="24" r="14"/><path d="M17 24l5 5 9-10"/>' };
    /* ---------- SF-01 EmptyState ----------
       props: {kind?:'empty'|'search'|'error'|'locked'|'done', title, text?, actions?:[{text, kind?, href?}], compact?} */
    V.EmptyState = function (t, p) {
      var k = p.kind || 'empty';
      return mount(t, '<section class="vac-empty ' + k + (p.compact ? ' compact' : '') + '" role="status"><svg viewBox="0 0 48 48" aria-hidden="true">' + GLYPH[k] + '</svg><h4>' + p.title + '</h4>' + (p.text ? '<p>' + p.text + '</p>' : '') + (p.actions ? '<div class="ac">' + p.actions.map(function (a) { var cls = 'vac-b ' + (a.kind || 'secondary') + ' sm'; return a.href ? '<a class="' + cls + '" href="' + esc(a.href) + '">' + a.text + '</a>' : '<button type="button" class="' + cls + '">' + a.text + '</button>'; }).join('') + '</div>' : '') + '</section>');
    };
  })();

  /* ---------------------------------------------------------------------
     SF-02 Skeleton · v1 · States & feedback
     First logged from gap fills, round 1.
     --------------------------------------------------------------------- */
  /* ---------- SF-02 Skeleton ----------
     props: {variant:'rows'|'cards'|'chart'|'spinner', n?, label?} — what loading looks like; announces the label once */
  V.Skeleton = function (t, p) {
    var v = p.variant || 'rows', n = p.n || (v === 'cards' ? 3 : 4), lab = p.label || 'Loading';
    var b = v === 'spinner' ? '<span class="sp" aria-hidden="true"></span><span class="tx">' + lab + '…</span>'
      : v === 'cards' ? '<div class="cards" style="--n:' + n + '">' + Array(n + 1).join('<div class="cd"><i class="l w40"></i><i class="l big w60"></i><i class="l w90"></i><i class="l w70"></i></div>') + '</div>'
      : v === 'chart' ? '<div class="ch"><i class="l w40"></i><i class="l w60 thin"></i><div class="bars">' + [60, 85, 45, 70, 95, 55, 75].map(function (h) { return '<i style="height:' + h + '%"></i>'; }).join('') + '</div></div>'
      : '<div class="rows">' + Array(n + 1).join('<div class="rw"><i class="av"></i><i class="l w30"></i><i class="l w50"></i><i class="l w15"></i></div>') + '</div>';
    return mount(t, '<div class="vac-skel ' + v + '" role="status" aria-live="polite" aria-busy="true"><span class="vac-sr">' + lab + '</span>' + b + '</div>');
  };

  /* ---------------------------------------------------------------------
     SF-03 Toast · v1 · States & feedback
     First logged from gap fills, round 1.
     --------------------------------------------------------------------- */
  (function () {
    var TONE = { success: ['ok', 'Success'], info: ['accent', 'Note'], warning: ['series-4', 'Warning'], error: ['warn', 'Error'] };
    /* ---------- SF-03 Toast ----------
       props: {variant?:'inline'|'stack', items:[{tone:'success'|'info'|'warning'|'error', title, text?, action?:{text, href?}, dismiss?:true}]} */
    V.Toast = function (t, p) {
      var r = mount(t, '<div class="vac-toasts ' + (p.variant || 'inline') + '" role="region" aria-label="Notifications" aria-live="polite">' + p.items.map(function (k, i) {
        var tn = TONE[k.tone] || TONE.info;
        return '<div class="vac-toast ' + k.tone + '" style="--c:' + c(tn[0]) + '" role="' + (k.tone === 'error' ? 'alert' : 'status') + '"><span class="ic" aria-hidden="true">' + ({ success: '✓', info: 'i', warning: '!', error: '×' })[k.tone] + '</span><div class="bd"><b><span class="vac-sr">' + tn[1] + ': </span>' + k.title + '</b>' + (k.text ? '<p>' + k.text + '</p>' : '') + '</div>' + (k.action ? '<a class="act" href="' + esc(k.action.href || '#') + '">' + k.action.text + '</a>' : '') + (k.dismiss !== false ? '<button type="button" class="x" data-x="' + i + '" aria-label="Dismiss: ' + esc(String(k.title).replace(/<[^>]+>/g, '')) + '">×</button>' : '') + '</div>';
      }).join('') + '</div>');
      r.addEventListener('click', function (e) { var b = e.target.closest('[data-x]'); if (b) b.closest('.vac-toast').remove(); });
      return r;
    };
  })();

  /* ---------------------------------------------------------------------
     SF-04 ConfirmDialog · v1 · States & feedback
     First logged from Growth Planning Asset Library.
     --------------------------------------------------------------------- */
  (function () {
    function dlgHTML(p, id) { return '<div class="vac-dlg2' + (p.danger ? ' danger' : '') + '" role="' + (p.inline ? 'group' : 'alertdialog') + '"' + (p.inline ? '' : ' aria-modal="true"') + ' aria-labelledby="' + id + 'h" aria-describedby="' + id + 'd"><h4 id="' + id + 'h">' + (p.danger ? '<span class="ic" aria-hidden="true">!</span>' : '') + p.title + '</h4><p id="' + id + 'd">' + p.text + '</p><div class="ac"><button type="button" class="vac-b secondary md" data-r="0">' + (p.cancel || 'Cancel') + '</button><button type="button" class="vac-b ' + (p.danger ? 'dangerfill' : 'primary') + ' md" data-r="1">' + p.confirm + '</button></div></div>'; }
    /* ---------- SF-04 ConfirmDialog ----------
       VAC.ConfirmDialog(target, {title, text, confirm, cancel?, danger?, inline?:true, onConfirm?, onCancel?}) — inline:true draws it in place (for docs and previews); otherwise it opens as a modal with a focus trap
       VAC.ConfirmDialog.open({...}) returns a Promise<boolean> */
    V.ConfirmDialog = function (t, p) {
      if (p.inline) { var r = mount(t, '<div class="vac-dlg2-demo">' + dlgHTML(p, I.nid('cd')) + '</div>'); r.addEventListener('click', function (e) { var b = e.target.closest('[data-r]'); if (b) (b.dataset.r === '1' ? p.onConfirm : p.onCancel) && (b.dataset.r === '1' ? p.onConfirm() : p.onCancel()); }); return r; }
      var host = I.el(t); host.addEventListener('click', function () { V.ConfirmDialog.open(p).then(function (ok) { (ok ? p.onConfirm : p.onCancel) && (ok ? p.onConfirm() : p.onCancel()); }); }); return host;
    };
    V.ConfirmDialog.open = function (p) {
      return new Promise(function (res) {
        var back = document.activeElement, id = I.nid('cd'), wrap = document.createElement('div'); wrap.className = 'vac-scrim'; wrap.innerHTML = dlgHTML(p, id); document.body.appendChild(wrap);
        var btns = wrap.querySelectorAll('button'), main = btns[1]; main.focus();
        function done(v) { document.removeEventListener('keydown', key, true); wrap.remove(); if (back && back.focus) back.focus(); res(v); }
        function key(e) { if (e.key === 'Escape') { e.preventDefault(); done(false); } if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === btns[0] ? btns[1] : btns[0]).focus(); } }
        document.addEventListener('keydown', key, true);
        wrap.addEventListener('click', function (e) { var b = e.target.closest('[data-r]'); if (b) done(b.dataset.r === '1'); else if (e.target === wrap) done(false); });
      });
    };
  })();

  window.VAC = V;
})();
