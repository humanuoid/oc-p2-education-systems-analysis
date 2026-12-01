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
  width: 1280,
  height: 720,
  margin: 0,
  plugins: [RevealNotes]
});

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
