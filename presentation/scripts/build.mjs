// Builds the final deliverable: one self-contained HTML file at dist/index.html.
// Inlines reveal.js + notes plugin + main.js, both stylesheets, the woff2 fonts
// (base64 data URIs) and the chart SVGs (base64 data URIs).
// The livereload client is NOT included: it is injected by serve.mjs only.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p));
const b64 = (p) => read(p).toString("base64");

// vendor + woff2 fonts are npm-generated (scripts/sync-vendor.mjs, run by the
// prebuild hook); fail with a clear message if they are missing
for (const required of ["assets/vendor/reveal/reveal.js", "assets/fonts/inter-400.woff2"]) {
  if (!existsSync(join(root, required))) {
    console.error(`missing ${required} - run npm install first`);
    process.exit(1);
  }
}

let html = read("index.html").toString("utf8");

// <link rel="stylesheet" href="..."> -> <style> with url(...) as data URIs
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (m, href) => {
  let css = read(href).toString("utf8");
  css = css.replace(/url\("([^"]+)"\)/g, (m2, url) => {
    const file = join(root, dirname(href), url);
    const mime = url.endsWith(".woff2") ? "font/woff2" : "font/ttf";
    return `url("data:${mime};base64,${readFileSync(file).toString("base64")}")`;
  });
  return `<style>\n${css}\n</style>`;
});

// <script src="..."></script> -> inline <script>
html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, src) => {
  const js = read(src).toString("utf8").replace(/<\/script/gi, "<\\/script");
  return `<script>\n${js}\n</script>`;
});

// chart images -> base64 data URIs
html = html.replace(/src="(assets\/charts\/[^"]+\.svg)"/g, (m, src) => {
  return `src="data:image/svg+xml;base64,${b64(src)}"`;
});

mkdirSync(join(root, "dist"), { recursive: true });
const out = join(root, "dist", "index.html");
writeFileSync(out, html);
console.log(`dist/index.html written (${(statSync(out).size / 1024).toFixed(0)} Ko)`);
