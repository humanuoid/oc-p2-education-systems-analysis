// reveal.js setup for the academy deck.
// Classic script on purpose (no type="module"): the deck must also work
// opened straight from the file system, for the ?print-pdf export.
Reveal.initialize({
  hash: true,
  transition: "none",
  controls: false,
  progress: false,
  slideNumber: true,
  width: 1280,
  height: 720,
  margin: 0,
  plugins: [RevealNotes]
});
