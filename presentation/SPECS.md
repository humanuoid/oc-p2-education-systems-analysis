# Specs design - Présentation EdStats (academy)

Version validée avec l'utilisateur le 30/11/2026. Charte inspirée d'OpenClassrooms, branding "academy".

## 1. Outil et livrables

- Deck en **reveal.js** (HTML), dossier `presentation/` : `index.html` + `assets/` (racine statique unique : `css/`, `js/`, `fonts/`, `vendor/reveal/` copié depuis npm et ignoré par git, visuels SVG dans `charts/` commitées), `scripts/` (sync vendor, serveur local avec live reload, build du HTML autonome), `Makefile`, `package.json` / `package-lock.json`, `make_charts.py` (régénère les visuels depuis `data/output/`). Dépendances npm : `reveal.js` 5.2.1, `@fontsource/inter` (woff2 pour le deck), `@expo-google-fonts/inter` (ttf pour matplotlib, FreeType ne lit ni woff2 ni woff). Aucune font n'est commitée. Le build final est `dist/index.html`.
- Livrables : le deck reveal.js servi en local (`make start`, live reload) pour itérer sur les slides, et le build compilé autonome `dist/index.html` (`make build` / `npm run build`).
- Notes de speech : page dédiée dans **Notion** (source), copiées dans les `<aside class="notes">` de chaque slide (jour J, touche S dans reveal.js).
- Graphiques : **recréés en propre**, générés en SVG par `make_charts.py` (matplotlib), stylés selon la charte. Pas de screenshots bruts de notebooks.

## 2. Charte graphique (inspirée d'OpenClassrooms, branding academy)

Tokens officiels OpenClassrooms (Style Dictionary, openclassrooms.com) :

| Rôle | Couleur | Code hex |
| --- | --- | --- |
| Fond | Blanc | `#FFFFFF` |
| Fond alternatif (sections) | Violet très clair | `#F6F4FD` |
| Texte | Violet foncé (jamais noir pur) | `#271A38` |
| Texte secondaire | Gris violacé | `#605B68` |
| Accent primaire (titres, barres) | Violet OC | `#7451EB` |
| Accent secondaire (mise en valeur, top 5) | Jaune OC (texte dessus en `#271A38`) | `#F2E93F` |
| Bordures fines | Gris clair | `#DAD9DC` |

- Police : **Inter**, sans serif, graisses 400 / 500 / 700, via Google Fonts (c'est aussi la police officielle d'OpenClassrooms).
- 2 couleurs d'accent maximum (violet + jaune), hiérarchie par la graisse. Harmonie complémentaire (violet/jaune), conforme à la roue chromatique.
- Un seul masque simple, répété à l'identique. Pas de logo image : wordmark texte "academy" en Inter bold, violet `#7451EB`.
- Pas d'animations, pas de transitions.

## 3. Règles de lisibilité (fiche "Le support de présentation")

- 1 idée par slide, ~6 mots ou une phrase courte maximum sur la slide.
- 1 minute de parole par slide maximum ; deck de 8 slides pour une présentation courte devant décideurs (3-5 min) + questions.
- Le texte à dire vit dans les notes de la slide, jamais sur la slide.
- Graphiques : axes X et Y lisibles, un message annoté par graphique, donnée traduite en sens quand pertinent.

## 4. Storyboard (8 slides, 5 actes du récit)

Audience : Mark et des décideurs non techniciens. Héros du récit : academy. La fin est annoncée dès la slide 2 ("commencer par la fin").

| # | Acte | Titre (proposé) | Idée unique | Visuel |
| --- | --- | --- | --- | --- |
| 1 | - | Quels pays pour academy ? | Titre + sous-titre : analyse EdStats (Banque mondiale) | Aucun, texte seul, wordmark academy |
| 2 | Résolution annoncée | Cinq pays ressortent | La reco en une phrase : États-Unis, Royaume-Uni, France, Corée du Sud, Japon + 1 ligne de contexte (5 CSV, 886 930 mesures, 242 pays x 3 665 indicateurs, 1970-2100) | 5 noms en grand, pastilles jaune |
| 3 | Situation + perturbation | Du brut bruyant au jeu fiable | Les données sont massives et trouées (2017 vide à 0,02 %) ; assainissement : 214 pays ISO, 13 topics, années 2000-2015, seuil Q3 22,5 % | Pipeline en 4 étapes + 1 graphique complétude par année |
| 4 | Péripétie | De 14 à 9 indicateurs indépendants | Corrélation : on garde un seul indicateur par paire au-delà de 0,70, au nom de la pertinence métier | Chips avant/après (9 gardés en violet, 5 écartés barrés) ; la heatmap complète reste dans `assets/correlation_heatmap.svg` pour les questions |
| 5 | Péripétie | Neuf indicateurs, un sens chacun | Chaque indicateur traduit en français + son sens métier (lecture "maturité", tous positifs) | Tableau 9 lignes |
| 6 | Dénouement | Le score des pays | 3 familles à 1/3 chacune (capacité client, taille du marché, culture éducative), moyenne de rangs, 134 pays complets | Schéma 3 familles + barres horizontales du top 10 |
| 7 | Résolution | Le top 5 | USA, GBR, FRA, KOR, JPN + solidité (croisement avec les top 5 par indicateur) | 5 barres en jaune, pastilles "top 5 individuel" |
| 8 | Résolution | Pistes concrètes | Recommandation + indicateurs de suivi + limites (23,7 % de couples sur 1-2 ans, projections 2020-2100) + "Questions ?" | 3 blocs |

## 5. Production des visuels (`make_charts.py`)

- Lit `data/output/country_indicator_reduced.csv` (+ `country_indicator_final.csv` si besoin), génère des **SVG** dans `presentation/assets/`.
- Style charte : fond blanc, texte `#271A38`, violet `#7451EB`, jaune `#F2E93F`, police Inter, grandes tailles pour la lisibilité en présentation.
- Un graphique = une idée : titre portant le message, annotation du point clé, pas de légende superflue, axes X/Y nommés et lisibles.
- Le score du classement est recalculé avec la méthode du notebook 04 (rangs, 3 familles à 1/3, pays complets 9/9) ; vérification : le top 5 recalculé doit être USA, GBR, FRA, KOR, JPN.
- Tout chiffre affiché sur une slide existe dans les notebooks.

## 6. Hors périmètre

- Pas de référence aux numéros d'issues GitHub dans le deck.
- Pas de workflow (statuts, tâches) dans la présentation.
- Rien n'est commit/push sans l'accord de l'utilisateur.
