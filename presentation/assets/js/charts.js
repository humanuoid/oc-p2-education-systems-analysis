// Charts of the academy deck, rendered as inline SVG with D3 (assets/vendor/d3).
// Classic script on purpose, like main.js: the deck must also work opened from
// the file system. Each chart fills its container (viewBox + CSS 100%).
//
// Updated 03/12/2026: slide 4 becomes a waterfall (3665→14, four filter steps);
// new slide 5 gets an arc diagram (14→9, pairs correlated >= 0.70, dropped
// indicators in red). Numbers from notebooks 02 (sections 3.5, 4.5, 6.7) and
// 03 (sections 4.2, 4.5, 4.7). Charter: numbers in Fraunces, no thousands sep.

// ---------------------------------------------------------------------------
// Slide 4 · dot matrix: 3665 → 14 (four filter steps)
// 200 proxy dots (1 dot ≈ 18.3 indicators) fill three separate blocks,
// each block = one filter, separated by a visible gutter.
// The 14 kept indicators are drawn as their true count: 14 real blue dots,
// isolated in their own small block to the right.
// No legend: the number + description float next to each block.
// ---------------------------------------------------------------------------
(function () {
  const el = document.getElementById("chart-waterfall");
  if (!el) return;

  const W = 760;
  const H = 480;
  const svg = d3
    .select(el)
    .append("svg")
    .attr("viewBox", `0 0 ${W} ${H}`)
    .attr("preserveAspectRatio", "xMidYMid meet")
    .attr("role", "img")
    .attr("aria-label",
      "Dot matrix : 200 points proportionnels, groupés par filtre. " +
      "−983 hors thème, −2020 trop peu renseignés, −648 hors périmètre, 14 retenus.");

  const UNIT  = 3665 / 200; // ≈ 18.3 indicators per proxy dot
  const nA    = Math.round(983  / UNIT); // 54
  const nB    = Math.round(2020 / UNIT); // 110
  const nC    = 200 - nA - nB;           // 36  (≈ 648)

  const C_DROP1  = "rgba(15,23,42,0.20)";
  const C_DROP2  = "rgba(15,23,42,0.35)";
  const C_DROP3  = "rgba(15,23,42,0.52)";
  const C_RESULT = "rgb(37, 99, 235)";

  // Layout constants
  const COLS   = 18;   // columns shared by all proxy blocks
  const DOT_R  = 7;    // dot radius
  const PITCH  = 20;   // centre-to-centre spacing (horizontal & vertical)
  const GUTTER = 28;   // vertical gap between blocks
  const MARGIN_X = 16; // left margin for the dot area
  const MARGIN_Y = 14; // top margin

  // Draw a rectangular block of dots starting at (x0, y0).
  // Returns the y coordinate just below the block.
  function drawBlock(g, count, color, x0, y0) {
    for (let i = 0; i < count; i++) {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      g.append("circle")
        .attr("cx", x0 + col * PITCH + DOT_R)
        .attr("cy", y0 + row * PITCH + DOT_R)
        .attr("r",  DOT_R)
        .attr("fill", color);
    }
    const rows = Math.ceil(count / COLS);
    return y0 + rows * PITCH; // bottom of block
  }

  // Label (number + description) to the right of each block, vertically centred.
  function drawLabel(g, num, desc, x0, blockY0, blockYBot, isAccent) {
    const midY = (blockY0 + blockYBot) / 2;
    const lx   = x0 + COLS * PITCH + 20;
    g.append("text")
      .attr("x", lx).attr("y", midY - 8)
      .attr("text-anchor", "start")
      .attr("class", isAccent ? "chart-legend-num accent" : "chart-legend-num")
      .text(num);
    g.append("text")
      .attr("x", lx).attr("y", midY + 16)
      .attr("text-anchor", "start")
      .attr("class", "chart-legend-label")
      .text(desc);
  }

  const g = svg.append("g");

  // Block A: −983
  const yA0  = MARGIN_Y;
  const yA1  = drawBlock(g, nA, C_DROP1, MARGIN_X, yA0);
  drawLabel(g, "−983",  "hors des 13 thèmes",    MARGIN_X, yA0, yA1, false);

  // Block B: −2020
  const yB0  = yA1 + GUTTER;
  const yB1  = drawBlock(g, nB, C_DROP2, MARGIN_X, yB0);
  drawLabel(g, "−2020", "trop peu renseignés",   MARGIN_X, yB0, yB1, false);

  // Block C: −648
  const yC0  = yB1 + GUTTER;
  const yC1  = drawBlock(g, nC, C_DROP3, MARGIN_X, yC0);
  drawLabel(g, "−648",  "hors périmètre métier", MARGIN_X, yC0, yC1, false);

  // Block D: 14 real dots — own tighter grid (7 cols), isolated below with
  // a wider gutter to mark the break between "dropped" and "kept".
  const COLS_D  = 7;
  const yD0     = yC1 + GUTTER * 1.6;
  for (let i = 0; i < 14; i++) {
    const col = i % COLS_D;
    const row = Math.floor(i / COLS_D);
    g.append("circle")
      .attr("cx", MARGIN_X + col * PITCH + DOT_R)
      .attr("cy", yD0 + row * PITCH + DOT_R)
      .attr("r",  DOT_R)
      .attr("fill", C_RESULT);
  }
  const yD1 = yD0 + Math.ceil(14 / COLS_D) * PITCH;
  drawLabel(g, "= 14",  "retenus", MARGIN_X, yD0, yD1, true);
})();

// Slide 5 · arc diagram removed (03/12/2026): replaced by an HTML two-column
// grid (dropped / kept) in index.html. No D3 chart on this slide.

// slide 3 (inserted 02/12/2026): the time window, over the user's white
// Macintosh Plus photo (slide claire, palette light). A schematic timeline,
// not a data chart, two regimes only (user, 02/12/2026): a solid light line
// over the measured years 2000-2015 (recent years weigh more: the weighted
// mean stays in the speech notes, the slide only tells it in plain words),
// a light dotted one from 2015 to the arrow — no more measured years, the
// EdStats projections start in 2020. Title explains why 2000 (internet),
// the growing dots carry the weighting. The Mac lives bottom center: the
// whole drawing sits above it.
(function () {
  const el = document.getElementById("chart-years");
  if (!el) return;

  const W = 1136; // container .chart-years: left 72 -> right 72 of a 1280 slide
  const H = 280; // container: top 190 -> bottom 250 of a 720 slide
  const svg = d3
    .select(el)
    .append("svg")
    .attr("viewBox", `0 0 ${W} ${H}`)
    .attr("preserveAspectRatio", "xMidYMid meet")
    .attr("role", "img")
    .attr("aria-label", "Frise : trait plein sur les mesures 2000-2015, des points de plus en plus gros (les années récentes pèsent plus), trait pointillé au-delà (les projections EdStats commencent en 2020)");

  const midY = 130; // the timeline axis
  const axisX0 = 48; // 2000: set right of the edge so the centered label fits
  const axisX1 = 1118; // just before the arrow
  const measX1 = 620; // 2015: the measures end, the dotted future begins
  const g = svg.append("g");

  // two regimes only (user, 02/12/2026): a solid light line over the
  // measures, a light dotted one for the projections — the change of
  // texture marks the end of the measured years. userSpaceOnUse is
  // mandatory: a plain horizontal line has a zero-height bounding box,
  // objectBoundingBox gradients silently fail on it. Light-slide accent
  // #2563eb (Couleur 1); the fade keeps the weighting: recent years denser
  const defs = svg.append("defs");
  const grad = defs
    .append("linearGradient")
    .attr("id", "years-line")
    .attr("gradientUnits", "userSpaceOnUse")
    .attr("x1", axisX0)
    .attr("x2", measX1)
    .attr("y1", midY)
    .attr("y2", midY);
  [
    { at: 0, opacity: 0.45 },      // 2000: light
    { at: measX1, opacity: 0.95 }, // 2015: full blue
  ].forEach((s) => {
    grad.append("stop").attr("offset", s.at).attr("stop-color", "rgb(37, 99, 235)").attr("stop-opacity", s.opacity);
  });

  // the measured years: a solid light line, 2000-2015
  g.append("line")
    .attr("x1", axisX0)
    .attr("x2", measX1)
    .attr("y1", midY)
    .attr("y2", midY)
    .attr("stroke", "url(#years-line)")
    .attr("stroke-width", 2.5);

  // beyond 2015: a light dotted line to the arrow, a bit bigger and tighter
  // than the solid one so the future still reads (user, 02/12/2026)
  g.append("line")
    .attr("x1", measX1)
    .attr("x2", axisX1)
    .attr("y1", midY)
    .attr("y2", midY)
    .attr("stroke", "rgb(37, 99, 235)")
    .attr("stroke-width", 3)
    .attr("stroke-linecap", "round")
    .attr("stroke-dasharray", "0.1 11");

  // the growing dots sit ON the axis, 2000-2015: solid fill so the line
  // never shows through (user, 02/12/2026), the weighting told in sizes,
  // not in a legend (one dot every 3 years)
  [
    { fx: 0, r: 7 },
    { fx: 0.2, r: 9.5 },
    { fx: 0.4, r: 12 },
    { fx: 0.6, r: 15 },
    { fx: 0.8, r: 18 },
    { fx: 1, r: 21 },
  ].forEach((d) => {
    g.append("circle")
      .attr("cx", axisX0 + d.fx * (measX1 - axisX0))
      .attr("cy", midY)
      .attr("r", d.r)
      .attr("fill", "rgb(37, 99, 235)");
  });

  // the arrow closes the axis: the projections run 2020-2100 (detailed on
  // the last slide). Ends on the right content margin (the point lands on
  // 1136, mirroring the 72px left margin)
  const projX1 = axisX1;
  g.append("path")
    .attr("d", `M ${projX1 + 3} ${midY - 11} L ${projX1 + 18} ${midY} L ${projX1 + 3} ${midY + 11} Z`)
    .attr("fill", "rgb(37, 99, 235)");

  // the 2020+ label rides centered on the dotted stretch (user, 02/12/2026)
  const projLabelX = (measX1 + axisX1) / 2; // 869

  // year marks centered under their dot (user, 02/12/2026), a bit more air
  // between the axis and its labels (user, 02/12/2026)
  g.append("text").attr("class", "chart-year").attr("x", axisX0).attr("y", 186).attr("text-anchor", "middle").text("2000");
  g.append("text").attr("class", "chart-year-note").attr("x", axisX0).attr("y", 212).attr("text-anchor", "middle").text("l\u2019\u00e8re internet");
  g.append("text").attr("class", "chart-year").attr("x", measX1).attr("y", 186).attr("text-anchor", "middle").text("2015");
  g.append("text").attr("class", "chart-year-note").attr("x", measX1).attr("y", 212).attr("text-anchor", "middle").text("fin des mesures");
  g.append("text").attr("class", "chart-year").attr("x", projLabelX).attr("y", 186).attr("text-anchor", "middle").text("2020+");
  g.append("text").attr("class", "chart-year-note").attr("x", projLabelX).attr("y", 212).attr("text-anchor", "middle").text("projections");
})();
