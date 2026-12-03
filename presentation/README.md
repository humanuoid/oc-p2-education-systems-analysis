# Présentation EdStats (academy)

Deck reveal.js « Quels pays pour academy ? » — voir `SPECS.md` pour la charte et le storyboard.

## Structure

```
presentation/
  index.html            le deck (ne référence que des fichiers sous assets/)
  Makefile              raccourcis : make / make build / make clean
  package.json          dépendances npm + scripts
  package-lock.json     versions verrouillées (commité)
  scripts/
    sync-vendor.mjs     copie reveal.js + d3 + fonts woff2 depuis node_modules vers assets/
    serve.mjs           serveur statique zero-dep avec live reload (SSE)
    build.mjs           compile le livrable final : dist/index.html autonome
  assets/               racine statique servie au navigateur
    css/custom.css      structure générale : charte academy, composants réutilisables
    css/slides.css      spécificités de toutes les slides (une section par slide)
    js/main.js          initialisation reveal.js
    js/charts.js        graphiques D3 en SVG inline (une fonction par slide à graphique)
    js/livereload.js    client live reload (injecté par serve.mjs uniquement)
    fonts/              100 % généré depuis npm : woff2 (@fontsource/fraunces + @fontsource-variable/inter)
    vendor/reveal/      reveal.css, reveal.js, notes.js copiés depuis npm
    vendor/d3/          d3.min.js copié depuis npm
    img/                visuels (ex. slide-1.png, slide-2.png, nommage par slide)
  dist/                 build généré (ignoré par git)
```

Sont ignorés par git (`.gitignore`) et **régénérés par `npm install`** (postinstall,
plus les hooks `prestart`/`prebuild`) : `node_modules/`, `assets/vendor/`,
`assets/fonts/` (entièrement), `dist/`. Aucune font n'est commitée : les woff2
viennent de `@fontsource/fraunces` et `@fontsource-variable/inter`.

## Graphiques

Les slides à graphique les rendent en **SVG inline avec D3** (`assets/js/charts.js`,
une fonction par slide, viewBox 1280x720 plein écran). Les chiffres affichés sont
ceux calculés dans les notebooks (commentés dans `charts.js`).

## Commandes

| Commande | Effet |
| --- | --- |
| `make` ou `make start` | installe les deps si besoin, resynchronise vendor + fonts woff2 (`prestart`), sert le deck sur http://localhost:8080 avec **live reload** |
| `make build` | resynchronise vendor + fonts woff2 (`prebuild`), puis compile le livrable HTML : `dist/index.html` (HTML unique et autonome) |
| `make pdf` | exporte le livrable **PDF** : `dist/presentation.pdf`, pages de 1280×720 px (16:9), via `?print-pdf` + Chrome headless DevTools |
| `make shots` | rendus d'inspection : `dist/shots/slide-N.png`, exactement 1280×720 (16:9) |
| `make clean` | supprime `dist/` |

Équivalents npm : `npm start`, `npm run build`, `npm run vendor`, `npm run pdf`, `npm run shots`. Les scripts `start` et `build` resynchronisent toujours `assets/vendor/` et les woff2 avant de tourner, donc les fonts sont présents que le deck soit servi ou buildé.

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

`make pdf` produit le livrable **PDF** (`dist/presentation.pdf`) : pages de
1280×720 px (16:9), rendues par Chrome headless sur la vue `?print-pdf` de
reveal. Règle complète (cadrage 16:9, calques photo, pièges du print) :
`SPECS.md` §1bis.

## Notes de speech

Touche `S` dans reveal.js (plugin notes). Source : page Notion dédiée, copiée dans les `<aside class="notes">` de chaque slide.
