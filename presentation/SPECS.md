# Specs design - Présentation EdStats (academy)

Version validée avec l'utilisateur le 30/11/2026. Charte inspirée d'OpenClassrooms, branding "academy".

## 1. Outil et livrables

- Deck en **reveal.js** (HTML), dossier `presentation/` : `index.html` + `assets/` (racine statique unique : `css/custom.css` = structure générale (charte, composants réutilisables) et `css/slides.css` = spécificités de toutes les slides (une section par slide), liés dans cet ordre ; `js/`, `fonts/`, `vendor/reveal/` copiés depuis npm par `scripts/sync-vendor.mjs` et ignorés par git, visuels SVG dans `charts/` commitées), `scripts/` (sync vendor, serveur local avec live reload, build du HTML autonome), `Makefile`, `package.json` / `package-lock.json`, `make_charts.py` (régénère les visuels depuis `data/output/`). Dépendances npm : `reveal.js` 5.2.1, `d3`, `@fontsource/fraunces` + `@fontsource/manrope` (woff2 pour le deck) ; pour matplotlib, il faudra des TTF de ces mêmes fontes (FreeType ne lit ni woff2 ni woff), à ajouter quand `make_charts.py` sera écrit. Aucune font n'est commitée. Le build final est `dist/index.html`.
- Livrables : le deck reveal.js servi en local (`make start`, live reload) pour itérer sur les slides, et le build compilé autonome `dist/index.html` (`make build` / `npm run build`).
- Notes de speech : page dédiée dans **Notion** (source), copiées dans les `<aside class="notes">` de chaque slide (jour J, touche S dans reveal.js). Les aside présentes dans `index.html` ont été retirées le 01/12/2026 (contenu non à jour) : aucune slide n'a de notes pour l'instant, à recopier depuis Notion jour J.
- Graphiques : **recréés en propre**, générés en SVG par `make_charts.py` (matplotlib), stylés selon la charte. Pas de screenshots bruts de notebooks.

## 2. Charte graphique (branding academy, palette adaptative — 02/12/2026)

Palette adaptative (02/12/2026, remplace la charte violette OpenClassrooms : le violet, le jaune et leurs variantes sont retirés). Chaque rôle existe en version claire et en version sombre ; les tokens CSS portent les deux jeux (`:root` = clair, `.dark` sur la section = sombre). Les slides photo du deck sont sombres.

| Élément | Slide claire | Slide sombre | Rôle |
| --- | --- | --- | --- |
| Fond du slide | `#F8FAFC` | `#0B1120` | Bleu nuit profond (plus moderne que le noir pur) |
| Titre principal (H1) | `#0F172A` | `#F8FAFC` | Contraste maximal (> 14:1) |
| Sous-titre / accroche | `#475569` | `#94A3B8` | Gris ardoise, ne concurrence pas le titre |
| Couleur 1 (CTA / accent) | `#2563EB` (texte `#FFFFFF`) | `#3B82F6` (texte `#FFFFFF`) | Accent légèrement éclairci sur fond sombre pour garder du relief |
| Couleur 2 (badge / tag) | fond `#ECFDF5` / texte `#065F46` | fond `#064E3B` / texte `#34D399` | Tags « Nouveau », « Bootcamp », « +12h de code » |
| Contrôles (flèches / dots) | `#CBD5E1` (actif `#2563EB`) | `#334155` (actif `#3B82F6`) | Pagination et flèches discrètes |
| Panneaux / bordures (clair) | `#F1F5F9` / `#E2E8F0` | — | Panneaux doux et filets, tons slate (choix cohérent avec la palette, non spécifié) |

- Polices (02/12/2026, remplace Plus Jakarta Sans / JetBrains Mono) : **deux polices seulement**, via Google Fonts (packages fontsource) — **Fraunces** (sérif doux, empattements organiques) pour les titres et les chiffres clés, **Manrope** (sans-sérif géométrique aux courbes adoucies, panoplie 200-800) pour le texte courant, les badges et l'UI.
- Hiérarchie typographique (02/12/2026, appliquée strictement ; desktop / mobile) :

| Élément | Police | Graisse | Taille | Réglages clés |
| --- | --- | --- | --- | --- |
| Titre principal (H1/H2) | Fraunces | 500 (sombre) / 600 (clair), via `--title-weight` | 42px / 30px | `line-height: 1.15`, `letter-spacing: -0.02em` |
| Chiffres clés / indicateurs | Fraunces | 600 | 24px à 32px (affiches hors échelle : 180 px, 66 px ; le 983 du sous-titre en 32 px) | `font-variant-numeric: tabular-nums` |
| Badge catégorie | Manrope | 700 | 12px / 11px | `uppercase`, `letter-spacing: 0.08em` |
| Description courte | Manrope | 400 | 17px / 15px | `line-height: 1.55` |
| Bouton d'action (CTA) | Manrope | 600 | 15px / 14px | Contraste net sur `#2563EB` / `#3B82F6` |

- Contraste du sérif (02/12/2026) : recommandation initiale Fraunces **600 sur slide sombre** / **700 sur slide clair** pour la tenue des empattements ; **assoupli le 02/12/2026 à la demande de l'utilisateur (moins de graisse) → 500 sombre / 600 clair**, cartes, grand chiffre et 983 du sous-titre également passés de 700 à 600. **Jamais Fraunces sous 20px** : badges, sous-titres, mentions et boutons restent en Manrope. Les grands chiffres d'affiche (3665 à 180 px, valeurs des cartes 66 px) sont hors échelle de taille mais gardent la police des chiffres clés (Fraunces, `tabular-nums`).
- Les **chiffres clés** utilisent Fraunces 700 comme les titres (variable CSS `--num`, décision 02/12/2026 : Fraunces pour titres et chiffres, Manrope pour le texte, les badges et les petits textes — jamais Fraunces sous 20px). Les chiffres s'écrivent **sans espace de millier** (ex. `3665`).
- **Mise en avant** (règle générale, 02/12/2026) : la classe `.em` implique **trois choses ensemble** — l'accent de la slide (`--accent`), **la police de titrage** (Fraunces, via `--num`) et **une taille supérieure** (~1,15× le texte portant). À n'appliquer que sur du texte ≥ 20px ; les petits textes restent en Manrope (accent seul au besoin). Usages : « expansion internationale » (slide 1), « 13 thèmes », « 983 » et « 983 indicateurs de moins... » (slide 3).
- Visuels plein écran (règle overlay, 02/12/2026) : **dégradé linéaire directionnel obligatoire** par-dessus l'image, posé depuis le côté du TEXTE (à gauche si le texte est à gauche, miroir `270deg` s'il est à droite) : `linear-gradient(90deg, #0B1120 40%, rgba(11,17,32,.85) 65%, rgba(11,17,32,0) 100%)` en slide sombre, même dégradé en `#F8FAFC` en slide claire. Le dégradé remplace l'ancien voile uniforme. Opacité assouplie le 02/12/2026 : slide 1 `0.8` → `0.6`, slide 3 `0.65` → `0.45` pour laisser respirer la photo ; slide 2 inchangée.
- Architecture conseillée pour les slides à visuel (02/12/2026) : **split-screen 55/45** — à gauche (55 %) le texte sur fond uni `#F8FAFC` ou `#0B1120`, à droite (45 %) le visuel (extrait d'interface, graphique) ; lisibilité garantie sans retoucher l'image.
- Slide 2 (02/12/2026) : configuration **claire** — l'inversion CSS est retirée, la photo reste telle quelle ; lisibilité par le dégradé clair `#F8FAFC` depuis la droite (règle overlay). Le chiffre 3665 prend l'accent clair `#2563EB` (Couleur 1), la question `#0F172A`. Les slides 1 et 3 restent sombres.
- Un seul masque simple, répété à l'identique. Pas de logo image : wordmark texte "academy" en **Lora bold, blanc** dans le bandeau.
- Transition de slide : fondu (`fade`) léger et uniforme, 150 ms, validé par l'utilisateur le 01/12/2026. Pas d'autre animation.
- Pas de numéro de page. Bandeau bas **bleu nuit `#0B1120` à 50 % d'opacité + flou 8 px**, sur toute la largeur (02/12/2026, remplace le bandeau violet), surmonté d'un **filet 1 px dégradé clair → sombre** (gauche → droite, 02/12/2026) : wordmark "academy" en blanc (Fraunces, police de titrage) à gauche, deux flèches rondes discrètes à droite (couleur contrôle `#CBD5E1`, **survol accent `#3B82F6`** avec fond translucide 15 %) et transition fluide 150 ms, estompées en bout de deck.

## 3. Règles de lisibilité (fiche "Le support de présentation")

- 1 idée par slide, ~6 mots ou une phrase courte maximum sur la slide.
- 1 minute de parole par slide maximum ; deck de 10 slides (révision 01/12/2026) pour une présentation devant décideurs + questions.
- Le texte à dire vit dans les notes de la slide, jamais sur la slide.
- Graphiques : axes X et Y lisibles, un message annoté par graphique, donnée traduite en sens quand pertinent.

### Compréhension autonome, public non data (ajout 01/12/2026)

- Chaque slide doit se comprendre seule, sans celui qui la présente : un lecteur non data saisit l'idée sans explication orale.
- Un graphique qui accompagne une slide est simplifié : un seul message, la donnée traduite en un sens concret, le superflu éliminé. Exemples validés (avant, après) : l'histogramme brut « Taux d'ensoleillement annuel » devient « Septembre, le mois le plus ensoleillé de l'année » annoté « 26 jours de soleil » ; « 47 % des 18-25 ans rêvent de créer leur entreprise » devient « Un jeune sur deux rêve d'entreprendre ».
- Quand une slide n'a pas de graphique, l'illustration est choisie par l'utilisateur, pas par l'IA.
- Valeur métier avant mécanique (ajout 01/12/2026) : chaque slide raconte pourquoi ça compte pour academy, pas comment c'est calculé (ex. filtrage des codes pays ISO, seuils de complétude, corrélation, rangs). Ces détails techniques vivent dans les notes de speech, jamais sur la slide.

## 4. Storyboard (10 slides, validé le 01/12/2026, 5 actes du récit)

Audience : Mark et des décideurs non techniciens. Héros du récit : academy. Révision du 01/12/2026 : la slide 2 n'annonce plus le résultat (jugé prématuré) ; le deck attaque directement sur le choix des indicateurs (slides 2-4), le résultat n'arrive qu'en fin de deck. Depuis le 01/12/2026 (règles de la section 3) : seules les slides 5, 8 et 9 comportent un graphique, simplifié selon la section 3 (SVG régénérés par `make charts`, les fichiers actuels de `assets/charts/` étant obsolètes, voir section 5) ; la heatmap de la slide 6 reste en réserve pour les questions. Les 7 autres slides (1, 2, 3, 4, 6, 7, 10) n'ont aucun graphique : leur illustration est choisie par l'utilisateur.

| # | Acte | Titre (proposé) | Idée unique | Visuel |
| --- | --- | --- | --- | --- |
| 1 | - | Quels pays pour academy ? | Titre en blanc `#F8FAFC` (palette sombre), 44 px (échelle typographique 02/12/2026), sur 4 lignes (« Quels pays / pour l'expansion / internationale / d'academy ? »), « expansion internationale » mis en avant en accent `#3B82F6` (classe `.em`, 02/12/2026), bloc aligné à gauche, ancré en haut de la slide, sans sous-titre | Fond reveal.js : `assets/img/slide-1.jpg` (globe sur fond noir, James Wiseman, crédit dans `CREDITS.md` ; nommage par slide : `slide-N.jpg`) en `auto 100%` + `right center` : l'image 3:2 est plus haute que la slide 16:9, le globe reste entier à droite ; dégradé sombre `#0B1120` depuis la gauche (règle overlay 02/12/2026), fond de secours `#0B1120`. Image jamais modifiée |
| 2 | Situation | Des milliers d'indicateurs, lesquels comptent pour academy ? | Sur la slide, dans cet ordre : le chiffre **3665** (Fraunces, 180 px, sans espace de millier) puis la question en titre. Ni légende, ni source sur la slide. Idée : parmi des milliers de statistiques, lesquelles révèlent le potentiel d'un pays pour des cours en ligne ? La slide 3 en fera émerger les thèmes | Illustration choisie par l'utilisateur : `assets/img/slide-2.jpg` (feuille de chiffres CSV, Mika Baumeister, crédit dans `CREDITS.md`) en fond plein écran via `data-background-*` (`cover`, `left bottom`, chiffres nets à gauche, flou à droite ; `cover` car la couche de fond de reveal.js fait la taille de la fenêtre : plus de bande blanche sur les fenêtres non 16:9). Slide claire (02/12/2026, l'inversion CSS est retirée, la photo reste telle quelle) ; lisibilité par le dégradé clair `#F8FAFC` depuis la droite (règle overlay ; image source jamais modifiée). Bloc texte à droite sur la zone floue, remonté en haut (padding 48 px) : chiffre **3665** (Fraunces, 180 px, sans espace de millier) en accent clair `#2563EB` (Couleur 1), question en `#0F172A` sans ombre portée. Pas de graphique, pas de nuage de codes |
| 3 | Perturbation | Un premier coup de balai s'imposait... | Parmi les 3 665 indicateurs, 13 thèmes décrivent notre marché pour des cours en ligne : 2 682 retenus, 983 écartés — le balai de la photo illustre le tri | Illustration choisie par l'utilisateur : `assets/img/slide-3.jpg` (balai sur parquet sombre, Neal E. Johnson, crédit dans `CREDITS.md`) en fond plein écran via `data-background-*` (`auto 160%`, `left 55%` : zoom vertical pour créer du jeu horizontal et pousser le balai à droite — à `cover` l'image colle exactement à la largeur en 16:9, aucun décalage possible ; couvre tout ratio de fenêtre ≤ ~2.4:1, jamais déformée, image jamais modifiée). Titre d'accroche qui explique l'illustration (02/12/2026). Sous le titre d'accroche « Un premier coup de balai s'imposait... » (Fraunces, 02/12/2026), le second titre porte les données avec deux mises en avant (classe `.em` : accent `#3B82F6` **+ Fraunces**) : « **13 thèmes** décrivent notre marché / et seulement **983 indicateurs de moins...** » — le 983 garde en plus le corps des chiffres clés (Fraunces 600, 32 px), le reste du texte en gris ardoise `#94A3B8`, 28 px / 600 (second titre). Dégradé sombre `#0B1120` depuis la gauche, opacité modérée (règle overlay 02/12/2026). Deux cartes verre translucides groupées à gauche, posées sur le bandeau bas et **fondues par transparence vers le bas** (dégradés SVG sur le remplissage et la bordure : plus de coupure nette au passage du bandeau ; bordure fine 1,5 px) ; slate translucide pour 3665, bleu translucide pour 2682 — Couleur 1 sombre ; angles droits, chiffres en Fraunces 600, plus gros (66 px), placés plus bas dans la carte, pas de légende au-dessus des cartes (02/12/2026, le titre et le sous-titre portent le sens), pas de flèche (décision 02/12/2026, remplace la grille de 14 cartes prévue au storyboard du 01/12) ; les chiffres du titre : seul le **13** est mis en avant en accent `#3B82F6` (classe `.em`), le 37 reprend le blanc du titre (02/12/2026) |
| 4 | Péripétie | Trois familles d'indicateurs | Les 14 se rangent en 3 familles : capacité client (2), taille du marché (4), culture éducative (8) | 3 boîtes avec libellés en clair + pastille de comptage |
| 5 | Situation + perturbation | Des données fiables pour comparer les pays | Massives mais trouées : on ne garde que les mesures assez complètes et assez récentes pour décider sereinement (détails techniques en notes de speech) | Pipeline en 4 étapes + 1 graphique complétude par année |
| 6 | Péripétie | Neuf indicateurs qui ne se répètent pas | On écarte ceux qui disent deux fois la même chose, pour ne pas compter deux fois le même signal (seuil et paires en notes de speech) | Chips avant/après (9 gardés en accent `#2563EB`, 5 écartés barrés) ; la heatmap complète reste dans `assets/correlation_heatmap.svg` pour les questions |
| 7 | Péripétie | Neuf indicateurs, un sens chacun | Chaque indicateur traduit en français + son sens métier (lecture "maturité", tous positifs) | Tableau 9 lignes |
| 8 | Dénouement | Le score des pays | Une note unique par pays, 3 familles à égalité : capacité client, taille du marché, culture éducative (méthode des rangs en notes de speech) | Schéma 3 familles + barres horizontales du top 10 |
| 9 | Résolution | Le top 5 | USA, GBR, FRA, KOR, JPN + solidité (croisement avec les top 5 par indicateur) | 5 barres en accent `#2563EB` (Couleur 1), pastilles "top 5 individuel" |
| 10 | Résolution | Pistes concrètes | Recommandation + indicateurs de suivi + limites (23,7 % de couples sur 1-2 ans, projections 2020-2100) + "Questions ?" | 3 blocs |

## 5. Production des visuels (`make_charts.py`)

- État au 01/12/2026 : les SVG actuellement présents dans `assets/charts/` (`completeness_by_year.svg`, `correlation_heatmap.svg`, `score_top10.svg`, `score_top5.svg`) sont **obsolètes, ne pas s'y baser**. Les graphiques des slides sont régénérés from scratch par `make charts` depuis `data/output/`.
- Lit `data/output/country_indicator_reduced.csv` (+ `country_indicator_final.csv` si besoin), génère des **SVG** dans `presentation/assets/`.
- Style charte : fond `#F8FAFC`, texte `#0F172A`, accent `#2563EB` (Couleur 1), badge `#ECFDF5`/`#065F46` (Couleur 2), police Manrope (titres et chiffres Fraunces), grandes tailles pour la lisibilité en présentation.
- Un graphique = une idée : titre portant le message, annotation du point clé, pas de légende superflue, axes X/Y nommés et lisibles, et donnée traduite en un sens concret quand c'est plus parlant (ex. « un jeune sur deux » plutôt que « 47 % »).
- Le score du classement est recalculé avec la méthode du notebook 04 (rangs, 3 familles à 1/3, pays complets 9/9) ; vérification : le top 5 recalculé doit être USA, GBR, FRA, KOR, JPN.
- Tout chiffre affiché sur une slide existe dans les notebooks.

## 6. Hors périmètre

- **Ne jamais modifier les images sources de `assets/img/`** (ni aucun fichier ressource brut) : recadrer, repositionner, resizer ou décaler une image se fait uniquement en CSS/HTML (`data-background-size`, `data-background-position`). Pas de `data-background-color` uni non plus quand le fond de l'image n'est pas uniforme (dégradé) : la jonction se verrait. Règle d'or validée le 01/12/2026.
- Pas de référence aux numéros d'issues GitHub dans le deck.
- Pas de workflow (statuts, tâches) dans la présentation.
- Rien n'est commit/push sans l'accord de l'utilisateur.
