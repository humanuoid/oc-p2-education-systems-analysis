// Charts of the academy deck, rendered as inline SVG with D3 (assets/vendor/d3).
// Classic script on purpose, like main.js: the deck must also work opened from
// the file system. Each chart fills its container (viewBox + CSS 100%).
//
// Layout rule for chart slides: title on TOP (numbers inside it use the mono
// font, see .num in custom.css), chart anchored to the BOTTOM of the slide
// (bars grow from the bottom edge), values INSIDE the bars. Slide 3
// (02/12/2026): glass cards over the user's photo background.
//
// Every number here is computed in the notebooks: slide 3 uses notebook 02
// section 3.5 (3665 rows in EdStatsSeries.csv, 13 topics kept out of 37 ->
// 2682 indicators, 983 dropped). Charter: numbers in Lora (the display font),
// no thousands separator.
(function () {
  // glass cards on the dark photo (decision 02/12/2026): translucent fills
  // fading to transparent toward the bottom (defs below), a same-colour
  // border slightly more opaque, light legends and values
  // slide 3: the passage 3665 -> 2682 indicators (13 topics kept out of 37)
  const el = document.getElementById("chart-topics");
  if (!el) return;

  const W = 1136; // container .chart-bottom: left 72 -> right 72 of a 1280 slide
  const H = 472; // container: top 190 -> bottom 58 of a 720 slide
  const svg = d3
    .select(el)
    .append("svg")
    .attr("viewBox", `0 0 ${W} ${H}`)
    .attr("preserveAspectRatio", "xMidYMax meet") // stick to the bottom of the container
    .attr("role", "img")
    .attr("aria-label", "Deux barres : 3665 indicateurs au total, 2682 retenus dans les 13 thèmes gardés sur 37, soit 983 écartés");

  // glass fades (decision 02/12/2026): the cards melt into the footer, no hard
  // bottom edge - fill and border both fade to transparent toward the bottom.
  // Card 1 = slate of the control colours, card 2 = the dark accent
  const defs = svg.append("defs");
  [
    { id: "fade-fill-slate", alpha: 0.14, color: "203, 213, 225" },
    { id: "fade-stroke-slate", alpha: 0.5, color: "203, 213, 225" },
    { id: "fade-fill-blue", alpha: 0.31, color: "59, 130, 246" },
    { id: "fade-stroke-blue", alpha: 0.65, color: "59, 130, 246" },
  ].forEach((gf) => {
    const grad = defs
      .append("linearGradient")
      .attr("id", gf.id)
      .attr("x1", 0)
      .attr("y1", 0)
      .attr("x2", 0)
      .attr("y2", 1);
    grad.append("stop").attr("offset", "0%").attr("stop-color", `rgb(${gf.color})`).attr("stop-opacity", gf.alpha);
    grad.append("stop").attr("offset", "100%").attr("stop-color", `rgb(${gf.color})`).attr("stop-opacity", 0);
  });

  const total = 3665;
  const kept = 2682;
  const data = [
    { value: total, fill: "url(#fade-fill-slate)", edge: "url(#fade-stroke-slate)", valueClass: "light" },
    { value: kept, fill: "url(#fade-fill-blue)", edge: "url(#fade-stroke-blue)", valueClass: "light" },
  ];

  const baseline = H; // cards sit on the footer, no gap
  const maxH = 380; // height of the tallest bar
  const bw = 240; // bar width
  const xs = [192, 492]; // card centers grouped left, 60px gap (the arrow is gone)
  const scale = (v) => (v / total) * maxH;

  const g = svg.append("g");

  data.forEach((d, i) => {
    const x = xs[i] - bw / 2;
    const h = scale(d.value);
    const y = baseline - h;
    // square corners, no bottom border: the open path fills the full card and
    // strokes only left, top and right, so the cards grow out of the footer.
    // Thin 1.5 border, faded toward the bottom with the fill
    g.append("path")
      .attr("d", `M ${x} ${y + h} L ${x} ${y} L ${x + bw} ${y} L ${x + bw} ${y + h}`)
      .attr("fill", d.fill)
      .attr("stroke", d.edge)
      .attr("stroke-width", 1.5);
    // value inside the bar, a bit lower from its top edge (decision 02/12/2026)
    g.append("text")
      .attr("x", xs[i])
      .attr("y", y + 88)
      .attr("text-anchor", "middle")
      .attr("class", `chart-value-in ${d.valueClass}`)
      .text(d.value);
  });
})();
