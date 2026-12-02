// Copies the third-party files the deck needs from node_modules into assets/,
// so index.html only ever references committed files under assets/.
// Runs on `npm install` (postinstall) and manually via `npm run vendor`.
import { copyFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const nm = join(root, "node_modules");

const copies = [
  ["reveal.js/dist/reveal.css", "assets/vendor/reveal/reveal.css"],
  ["reveal.js/dist/reveal.js", "assets/vendor/reveal/reveal.js"],
  ["reveal.js/plugin/notes/notes.js", "assets/vendor/reveal/notes.js"],
  // d3 for the inline SVG charts (assets/js/charts.js)
  ["d3/dist/d3.min.js", "assets/vendor/d3/d3.min.js"],
  // woff2 for the deck (web), soft serif + sans from @fontsource (02/12/2026:
  // Fraunces for titles and key figures, Manrope for text and UI)
  ["@fontsource/fraunces/files/fraunces-latin-400-normal.woff2", "assets/fonts/fraunces-400.woff2"],
  ["@fontsource/fraunces/files/fraunces-latin-500-normal.woff2", "assets/fonts/fraunces-500.woff2"],
  ["@fontsource/fraunces/files/fraunces-latin-600-normal.woff2", "assets/fonts/fraunces-600.woff2"],
  ["@fontsource/fraunces/files/fraunces-latin-700-normal.woff2", "assets/fonts/fraunces-700.woff2"],
  ["@fontsource/manrope/files/manrope-latin-400-normal.woff2", "assets/fonts/manrope-400.woff2"],
  ["@fontsource/manrope/files/manrope-latin-500-normal.woff2", "assets/fonts/manrope-500.woff2"],
  ["@fontsource/manrope/files/manrope-latin-600-normal.woff2", "assets/fonts/manrope-600.woff2"],
  ["@fontsource/manrope/files/manrope-latin-700-normal.woff2", "assets/fonts/manrope-700.woff2"],
  ["@fontsource/manrope/files/manrope-latin-800-normal.woff2", "assets/fonts/manrope-800.woff2"],
];

// start from a clean vendor and fonts dir so stale files never linger
rmSync(join(root, "assets/vendor"), { recursive: true, force: true });
rmSync(join(root, "assets/fonts"), { recursive: true, force: true });

for (const [src, dest] of copies) {
  const from = join(nm, src);
  if (!existsSync(from)) {
    console.error(`missing ${from} - run npm install first`);
    process.exit(1);
  }
  const to = join(root, dest);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  console.log(`${src} -> ${dest}`);
}
