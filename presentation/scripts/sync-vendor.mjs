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
  // woff2 for the deck (web), from @fontsource/inter
  ["@fontsource/inter/files/inter-latin-400-normal.woff2", "assets/fonts/inter-400.woff2"],
  ["@fontsource/inter/files/inter-latin-500-normal.woff2", "assets/fonts/inter-500.woff2"],
  ["@fontsource/inter/files/inter-latin-700-normal.woff2", "assets/fonts/inter-700.woff2"],
  // woff2 for the deck (web), from @fontsource/ibm-plex-mono (mono pairing with Inter)
  ["@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", "assets/fonts/ibm-plex-mono-400.woff2"],
  ["@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2", "assets/fonts/ibm-plex-mono-500.woff2"],
  ["@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-700-normal.woff2", "assets/fonts/ibm-plex-mono-700.woff2"],
  // ttf for make_charts.py (matplotlib/FreeType reads neither woff2 nor woff),
  // from @expo-google-fonts/inter + @expo-google-fonts/ibm-plex-mono
  ["@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf", "assets/fonts/inter-400.ttf"],
  ["@expo-google-fonts/inter/500Medium/Inter_500Medium.ttf", "assets/fonts/inter-500.ttf"],
  ["@expo-google-fonts/inter/700Bold/Inter_700Bold.ttf", "assets/fonts/inter-700.ttf"],
  ["@expo-google-fonts/ibm-plex-mono/400Regular/IBMPlexMono_400Regular.ttf", "assets/fonts/ibm-plex-mono-400.ttf"],
  ["@expo-google-fonts/ibm-plex-mono/500Medium/IBMPlexMono_500Medium.ttf", "assets/fonts/ibm-plex-mono-500.ttf"],
  ["@expo-google-fonts/ibm-plex-mono/700Bold/IBMPlexMono_700Bold.ttf", "assets/fonts/ibm-plex-mono-700.ttf"],
];

// start from a clean vendor dir so stale files never linger
rmSync(join(root, "assets/vendor"), { recursive: true, force: true });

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
