# P2 — Analyse des données des systèmes éducatifs

Analyse exploratoire des données d'éducation de la Banque mondiale (EdStats), dans des notebooks Jupyter, pour repérer les pays à fort potentiel de clients et guider le choix des pays d'implantation d'academy.

## Démarrage

Prérequis : `make` et [uv](https://docs.astral.sh/uv/) (gestionnaire de paquets Python) :

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Puis, à la racine du projet :

```bash
uv sync        # crée le .venv depuis pyproject.toml + uv.lock
make download  # télécharge et extrait les CSV EdStats dans data/input/
make jupyter   # lance JupyterLab sur http://localhost:8888
```

(`make stop` arrête JupyterLab.)

## Notebooks

À exécuter dans l'ordre numérique : `02` écrit les CSV de `data/output/`, `03` et `04` relisent ce qu'il a écrit.

| Notebook | Rôle |
| --- | --- |
| `00_data_overview.ipynb` | Aperçu des données brutes |
| `01_data_quality.ipynb` | Qualité des données |
| `02_dataset_reduction.ipynb` | Réduction du dataset (jeu de données) : 3665 → 14 indicateurs, écrit `data/output/` |
| `03_indicator_correlation.ipynb` | Suppression des indicateurs redondants (corrélés entre eux) |
| `04_country_selection.ipynb` | Analyse des indicateurs retenus et liste de pays proposée |

## Données

Les fichiers CSV EdStats ne sont **pas versionnés** dans ce dépôt (trop volumineux) : le dossier `data/` contient un `.gitignore` qui ignore les `*.csv` récursivement. Après `make download`, `data/input/` contient 5 fichiers CSV bruts, jamais modifiés ; les notebooks écrivent leurs résultats dans `data/output/`.

L'archive originale est disponible à l'URL suivante (déjà câblée dans le `Makefile`) :

https://s3-eu-west-1.amazonaws.com/static.oc-static.com/prod/courses/files/Parcours_data_scientist/Projet+-+Donn%C3%A9es+%C3%A9ducatives/Projet+Python_Dataset_Edstats_csv.zip
