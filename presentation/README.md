# Présentation EdStats (academy)

Deck reveal.js « Quels pays pour academy ? » — voir `SPECS.md` pour la charte et le storyboard.

## Structure

```
presentation/
  index.html            le deck (ne référence que des fichiers sous assets/)
  Makefile              raccourcis : make / make build / make charts / make clean
  package.json          dépendances npm + scripts
  package-lock.json     versions verrouillées (commité)
  scripts/
    sync-vendor.mjs     copie reveal.js + fonts depuis node_modules vers assets/
    serve.mjs           serveur statique zero-dep avec live reload (SSE)
    build.mjs           compile le livrable final : dist/index.html autonome
  assets/               racine statique servie au navigateur
    css/custom.css      structure générale : charte academy, composants réutilisables
    css/slides.css      spécificités de toutes les slides (une section par slide)
    js/main.js          initialisation reveal.js
    js/livereload.js    client live reload (injecté par serve.mjs uniquement)
    fonts/              100 % généré depuis npm : woff2 (@fontsource/inter, deck) + ttf (@expo-google-fonts/inter, matplotlib)
    vendor/reveal/      reveal.css, reveal.js, notes.js copiés depuis npm
    charts/             SVG générés par make_charts.py (commitées : les CSV data/ ne le sont pas)
    img/                visuels dessinés à la main (ex. signpost.svg, libre de droit)
  make_charts.py        régénère assets/charts/ depuis data/output/
  dist/                 build généré (ignoré par git)
```

Sont ignorés par git (`.gitignore`) et **régénérés par `npm install`** (postinstall,
plus les hooks `prestart`/`prebuild`) : `node_modules/`, `assets/vendor/`,
`assets/fonts/` (entièrement), `dist/`. Aucune font n'est commitée : les woff2
viennent de `@fontsource/inter`, les TTF de `@expo-google-fonts/inter` (matplotlib/
FreeType ne lit ni woff2 ni woff, testé).

## Commandes

| Commande | Effet |
| --- | --- |
| `make` ou `make start` | installe les deps si besoin, resynchronise vendor + fonts woff2 (`prestart`), sert le deck sur http://localhost:8080 avec **live reload** |
| `make build` | resynchronise vendor + fonts woff2 (`prebuild`), puis compile le livrable final : `dist/index.html` (HTML unique et autonome) |
| `make charts` | régénère les SVG dans `assets/charts/` depuis `data/output/` |
| `make clean` | supprime `dist/` |

Équivalents npm : `npm start`, `npm run build`, `npm run charts`, `npm run vendor`. Les scripts `start` et `build` resynchronisent toujours `assets/vendor/` et les woff2 avant de tourner, donc les fonts sont présents que le deck soit servi ou buildé.

Ouvrir `index.html` directement en `file://` fonctionne aussi (scripts classiques, pas de modules).

## Live reload

`scripts/serve.mjs` surveille les fichiers du deck et pousse un « reload » en
Server-Sent Events (`/livereload`) à chaque modification : le navigateur recharge
la page tout seul (reveal.js restaure la slide en cours via le hash de l'URL).
Le client (`assets/js/livereload.js`) est injecté à la volée dans le HTML servi ;
il n'apparaît **pas** dans le build `dist/`.

## Livrable final

`make build` produit `dist/index.html` : un seul fichier HTML autonome (reveal.js,
notes, CSS, fonts woff2 et SVG des graphiques tous inlinés en base64). Ouvrir ce
fichier seul suffit, sans serveur ni dossier `assets/`.

## Notes de speech

Touche `S` dans reveal.js (plugin notes). Source : page Notion dédiée, copiée dans les `<aside class="notes">` de chaque slide.
