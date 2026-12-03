// reveal.js setup for the academy deck.
// Classic script on purpose (no type="module"): the deck must also work
// opened straight from the file system, for the ?print-pdf export.
Reveal.initialize({
  hash: true,
  transition: "fade",
  backgroundTransition: "fade",
  controls: false,
  progress: false,
  slideNumber: false,
  // every slide is a full 1280x720 canvas, vertical centring would be a no-op
  // here; and in the PDF export (?print-pdf) reveal measures the slide height
  // in a collapsed print layout and would then centre each page's content
  // ~150px too low (checked page by page, 02/12/2026). 16:9 rule, SPECS.md §1
  center: false,
  width: 1280,
  height: 720,
  margin: 0,
  plugins: [RevealNotes]
});

// blurred backdrop: on each slide change, mirror the slide's background image
// into #backdrop (heavily blurred + darkened via CSS) so the letterbox bands
// (top/bottom on non-16:9 windows) blend with the composition instead of
// showing raw white.
const backdrop = document.getElementById("backdrop");
function syncBackdrop() {
  const slide = Reveal.getCurrentSlide();
  const img = slide ? slide.dataset.backgroundImage : null;
  backdrop.style.backgroundImage = img ? `url(${img})` : "none";
}
Reveal.on("ready", syncBackdrop);
Reveal.on("slidechanged", syncBackdrop);

// slide 5 background: override reveal's inline background-size/position so the
// two bison heads (at ~57% height, 50% width of the photo) are visible on the
// right side of the slide. auto 100% scales by height; left-align exposes the
// left half of the photo (where both heads sit at x≈50% = 540px of 1080px
// rendered width).
function fixSlide5Background() {
  const slides = document.querySelectorAll(".slide-background");
  // slide 5 is index 4 (0-based)
  const bg5 = slides[4];
  if (!bg5) return;
  const content = bg5.querySelector(".slide-background-content");
  if (!content) return;
  content.style.backgroundSize = "auto 100%";
  content.style.backgroundPosition = "left center";
}
Reveal.on("ready", fixSlide5Background);
Reveal.on("slidechanged", fixSlide5Background);

// custom discreet arrows in the bottom bar (pagination number removed)
const navPrev = document.getElementById("nav-prev");
const navNext = document.getElementById("nav-next");
navPrev.addEventListener("click", () => Reveal.prev());
navNext.addEventListener("click", () => Reveal.next());

function updateArrows() {
  navPrev.classList.toggle("disabled", Reveal.isFirstSlide());
  navNext.classList.toggle("disabled", Reveal.isLastSlide());
}
Reveal.on("ready", updateArrows);
Reveal.on("slidechanged", updateArrows);
