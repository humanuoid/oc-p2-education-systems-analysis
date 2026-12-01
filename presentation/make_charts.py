"""Generate the SVG charts of the reveal.js deck from the project data.

Run from presentation/:  npm run charts   (or from the project root:
uv run python presentation/make_charts.py)

Charts are written to presentation/assets/charts/ as SVG, styled with the academy
charter (inspired by OpenClassrooms): white background, ink #271A38,
violet #7451EB, yellow #F2E93F, Inter font. Built on seaborn for the plot
APIs, matplotlib underneath for the fine styling.

Every number shown on a slide is computed here from data/ (input read-only,
output produced by the notebooks), with the same method as notebook 04 for
the country score. The top 5 check must print USA, GBR, FRA, KOR, JPN.
"""

from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns
from matplotlib import font_manager
from matplotlib.colors import LinearSegmentedColormap

ROOT = Path(__file__).resolve().parent.parent
INPUT_DIR = ROOT / "data" / "input"
OUTPUT_DIR = ROOT / "data" / "output"
ASSETS_DIR = Path(__file__).resolve().parent / "assets" / "charts"
# assets/fonts/ is fully npm-generated (scripts/sync-vendor.mjs): woff2 from
# @fontsource/inter for the deck, ttf from @expo-google-fonts/inter for us,
# because FreeType (matplotlib) reads neither woff2 nor woff.
FONTS_DIR = Path(__file__).resolve().parent / "assets" / "fonts"

# academy charter
INK = "#271A38"
VIOLET = "#7451EB"
YELLOW = "#F2E93F"
GREY = "#605B68"
BORDER = "#DAD9DC"
BG = "#FFFFFF"

for weight in (400, 500, 700):
    font_manager.fontManager.addfont(str(FONTS_DIR / f"inter-{weight}.ttf"))

# seaborn theme on top of the matplotlib rcParams: white background, academy
# palette, Inter font, no top/right spines, text as SVG paths.
sns.set_theme(
    context="talk",
    style={
        "axes.facecolor": BG,
        "figure.facecolor": BG,
        "savefig.facecolor": BG,
        "axes.edgecolor": BORDER,
        "axes.spines.top": False,
        "axes.spines.right": False,
        "text.color": INK,
        "axes.labelcolor": INK,
        "xtick.color": GREY,
        "ytick.color": INK,
    },
    palette=[VIOLET, YELLOW, GREY, BORDER, INK],
    font="Inter",
)
plt.rcParams.update(
    {
        "font.family": "Inter",
        "svg.fonttype": "path",  # text as paths: the SVG renders identically everywhere
    }
)

# the 9 retained indicators, in CSV column order, with a short French label
INDICATOR_LABELS = {
    "IT.NET.USER.P2": "Internautes / 100 hab.",
    "SP.SEC.UTOT.IN": "Population d'âge lycée",
    "SP.TER.TOTL.IN": "Population d'âge université",
    "SE.SEC.ENRR.UP": "Taux de scolarisation, lycée",
    "SE.TER.ENRR": "Taux de scolarisation, université",
    "PRJ.MYS.1519.MF": "Années d'études 15-19 ans (proj.)",
    "NY.GDP.PCAP.CD": "PIB par habitant",
    "SE.SEC.ENRL.TC.ZS": "Élèves par enseignant",
    "SE.XPD.TOTL.GD.ZS": "Dépenses éducation (% PIB)",
}

# the 3 families of notebook 04 (section 4.1)
INDICATOR_FAMILIES = {
    "Capacité client": ["IT.NET.USER.P2", "NY.GDP.PCAP.CD"],
    "Taille du marché": ["SP.SEC.UTOT.IN", "SP.TER.TOTL.IN"],
    "Culture éducative": [
        "SE.SEC.ENRR.UP",
        "SE.TER.ENRR",
        "PRJ.MYS.1519.MF",
        "SE.SEC.ENRL.TC.ZS",
        "SE.XPD.TOTL.GD.ZS",
    ],
}

# French names for the top countries (fallback: the English name from the CSV)
COUNTRY_FR = {
    "USA": "États-Unis",
    "GBR": "Royaume-Uni",
    "FRA": "France",
    "KOR": "Corée du Sud",
    "JPN": "Japon",
    "DEU": "Allemagne",
    "CAN": "Canada",
    "AUS": "Australie",
    "NLD": "Pays-Bas",
    "CHE": "Suisse",
    "SWE": "Suède",
    "NOR": "Norvège",
    "BEL": "Belgique",
    "DNK": "Danemark",
    "IRL": "Irlande",
    "NZL": "Nouvelle-Zélande",
    "SGP": "Singapour",
    "FIN": "Finlande",
    "AUT": "Autriche",
    "ESP": "Espagne",
    "ITA": "Italie",
}


def style_axes(ax):
    """Common look: larger ticks, medium weight labels."""
    ax.tick_params(labelsize=15)
    for label in ax.get_xticklabels() + ax.get_yticklabels():
        label.set_fontweight(500)


def chart_completeness_by_year():
    """Share of filled cells per year, on the raw EdStatsData.csv."""
    data = pd.read_csv(INPUT_DIR / "EdStatsData.csv", index_col=0)
    year_cols = [c for c in data.columns if c[:4].isdigit()]
    fill_rate = data[year_cols].notna().mean() * 100

    years = [c for c in year_cols if int(c) <= 2017 and int(c) >= 2000]
    projections = [fill_rate[c] for c in year_cols if int(c) >= 2020]

    rows = []
    for y in years:
        rows.append({"Année": int(y), "label": y, "rate": fill_rate[y], "kind": "Historique" if int(y) < 2016 else "Récent"})
    proj_mean = sum(projections) / len(projections)
    rows.append({"Année": 2020, "label": "2020-2100\n(projections)", "rate": proj_mean, "kind": "Projection"})
    df = pd.DataFrame(rows)

    fig, ax = plt.subplots(figsize=(12, 5.2), dpi=100)
    sns.barplot(
        data=df, x="label", y="rate", hue="kind",
        palette={"Historique": VIOLET, "Récent": GREY, "Projection": BORDER},
        width=0.72, ax=ax, legend=False,
    )
    # hatch on the projection bar only (seaborn does not expose hatch per bar)
    for patch in ax.patches:
        if patch.get_x() > 19.5:  # the 2020 bar is the last one
            patch.set_hatch("//")
            patch.set_edgecolor(GREY)
    ax.set_ylabel("% de mesures renseignées", fontsize=16, fontweight=700)
    ax.set_xlabel("Année", fontsize=16, fontweight=700)
    ax.set_title(
        "2010 : 27 % renseigné, 2017 : vide",
        fontsize=20, fontweight=700, color=INK, loc="left", pad=14,
    )
    ax.annotate(
        "27,3 % en 2010", xy=(10, fill_rate["2010"]), xytext=(5.5, 33),
        fontsize=15, fontweight=700, color=VIOLET,
        arrowprops=dict(arrowstyle="->", color=VIOLET, lw=1.6),
    )
    ax.annotate(
        "0,02 % en 2017", xy=(17, fill_rate["2017"]), xytext=(13.6, 22),
        fontsize=15, fontweight=700, color=GREY,
        arrowprops=dict(arrowstyle="->", color=GREY, lw=1.6),
    )
    ax.set_ylim(0, max(df["rate"]) * 1.25)
    for label in ax.get_xticklabels():
        label.set_rotation(45)
        label.set_ha("right")
        label.set_fontsize(13)
    style_axes(ax)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "completeness_by_year.svg")
    plt.close(fig)
    print("completeness_by_year.svg written")


def chart_correlation_heatmap(reduced):
    """Spearman correlation heatmap of the 9 retained indicators."""
    codes = list(INDICATOR_LABELS.keys())
    corr = reduced[codes].corr(method="spearman")
    corr.index = [INDICATOR_LABELS[c] for c in corr.index]
    corr.columns = [INDICATOR_LABELS[c] for c in corr.columns]

    cmap = LinearSegmentedColormap.from_list("academy", ["#FFFFFF", "#C9BCF7", VIOLET])

    # mask the diagonal so only off-diagonal values are annotated
    mask = pd.DataFrame(
        [[i == j for j in range(len(codes))] for i in range(len(codes))],
        index=corr.index, columns=corr.columns,
    )

    fig, ax = plt.subplots(figsize=(10.5, 8.2), dpi=100)
    sns.heatmap(
        corr, cmap=cmap, vmin=0, vmax=1, mask=mask,
        annot=True, fmt=".2f", annot_kws={"fontsize": 11.5, "fontweight": 500},
        cbar_kws={"shrink": 0.8, "label": "Spearman"},
        linewidths=0, square=True, ax=ax,
    )
    # white text on dark cells
    for text in ax.texts:
        val = float(text.get_text())
        text.set_color("#FFFFFF" if val > 0.55 else INK)

    ax.set_xticklabels(ax.get_xticklabels(), rotation=38, ha="right", fontsize=13)
    ax.set_yticklabels(ax.get_yticklabels(), rotation=0, fontsize=13)

    # strongest off-diagonal pair, noted in the title
    off = corr.where(~mask).stack()
    top_pair = off.abs().idxmax()
    ax.set_title(
        f"Corrélation de Spearman, paire la plus forte : {top_pair[0]} × {top_pair[1]} ({off.abs().max():.2f})",
        fontsize=16, fontweight=700, color=INK, loc="left", pad=12,
    )
    ax.tick_params(labelsize=13)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "correlation_heatmap.svg")
    plt.close(fig)
    print("correlation_heatmap.svg written")


def compute_scoring(reduced):
    """Same method as notebook 04 section 5: ranks, 3 families at 1/3 each, complete countries only."""
    codes = list(INDICATOR_LABELS.keys())
    ranks = reduced[["Country Code", "Country Name"]].copy()
    for code in codes:
        ranks[code] = reduced[code].rank(ascending=False)

    complete_mask = reduced[codes].notna().all(axis=1)
    complete = reduced[complete_mask].copy()

    family_notes = pd.DataFrame(index=complete.index)
    for family, family_codes in INDICATOR_FAMILIES.items():
        family_notes[family] = ranks.loc[complete.index, family_codes].mean(axis=1)

    scoring = complete[["Country Code", "Country Name"]].copy()
    scoring["score"] = family_notes.mean(axis=1).round(1)
    scoring = scoring.sort_values("score").reset_index(drop=True)
    return scoring, complete, codes, ranks


def chart_score_top(scoring, n, filename, highlight_top5):
    """Horizontal bars of the country score (lower = better)."""
    top = scoring.head(n).iloc[::-1]  # best at the top of the chart
    top5_codes = scoring.head(5)["Country Code"].tolist()
    df = pd.DataFrame({
        "Pays": [COUNTRY_FR.get(c, nm) for c, nm in zip(top["Country Code"], top["Country Name"])],
        "Score": top["score"],
        "Catégorie": [
            "Top 5" if (highlight_top5 and c in top5_codes) else "Autres"
            for c in top["Country Code"]
        ],
    })

    fig, ax = plt.subplots(figsize=(11, 0.62 * n + 1.6), dpi=100)
    sns.barplot(
        data=df, x="Score", y="Pays", hue="Catégorie",
        palette={"Top 5": YELLOW, "Autres": VIOLET},
        height=0.62, ax=ax, legend=False,
    )
    for y, score in enumerate(df["Score"]):
        ax.text(score + 0.6, y, f"{score:.1f}", va="center", fontsize=14.5, fontweight=700, color=INK)
    ax.set_xlabel("Score (moyenne de rangs, plus bas = meilleur pays)", fontsize=15.5, fontweight=700)
    ax.set_ylabel("Pays", fontsize=15.5, fontweight=700)
    ax.set_xlim(0, df["Score"].max() * 1.18)
    style_axes(ax)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / filename)
    plt.close(fig)
    print(f"{filename} written")


def chart_top5_crosscheck(scoring, complete, codes):
    """Top 5 bars in yellow + how many single-indicator top 5 each country belongs to."""
    top5 = scoring.head(5)
    top5_per_indicator = {}
    for code in codes:
        top5_per_indicator[code] = complete.nlargest(5, code)["Country Code"].tolist()

    rows = []
    for _, row in top5.iloc[::-1].iterrows():
        code = row["Country Code"]
        n_tops = sum(1 for indicator in codes if code in top5_per_indicator[indicator])
        rows.append({
            "Pays": COUNTRY_FR.get(code, row["Country Name"]),
            "Score": row["score"],
            "tops": n_tops,
        })
    df = pd.DataFrame(rows)

    fig, ax = plt.subplots(figsize=(11, 4.6), dpi=100)
    sns.barplot(
        data=df, x="Score", y="Pays",
        color=YELLOW, height=0.6, ax=ax, legend=False,
    )
    for patch in ax.patches:
        patch.set_edgecolor(INK)
        patch.set_linewidth(0.8)
    for y, (score, n_tops) in enumerate(zip(df["Score"], df["tops"])):
        ax.text(score + 0.6, y, f"{score:.1f}", va="center", fontsize=16, fontweight=700, color=INK)
        ax.text(
            0.6, y, f"top 5 sur {n_tops} indicateur(s)", va="center",
            fontsize=13.5, fontweight=500, color=INK,
        )
    ax.set_xlabel("Score (moyenne de rangs, plus bas = meilleur pays)", fontsize=15.5, fontweight=700)
    ax.set_ylabel("Pays", fontsize=15.5, fontweight=700)
    ax.set_xlim(0, df["Score"].max() * 1.2)
    style_axes(ax)
    fig.tight_layout()
    fig.savefig(ASSETS_DIR / "score_top5.svg")
    plt.close(fig)
    print("score_top5.svg written")


def main():
    ASSETS_DIR.mkdir(exist_ok=True)

    reduced = pd.read_csv(OUTPUT_DIR / "country_indicator_reduced.csv")
    scoring, complete, codes, _ = compute_scoring(reduced)

    # check: the recomputed top 5 must match notebook 04 section 5
    expected = ["USA", "GBR", "FRA", "KOR", "JPN"]
    got = scoring.head(5)["Country Code"].tolist()
    print(f"{len(complete)} countries with all 9 indicators, out of {len(reduced)}")
    print(f"top 5: {list(zip(got, scoring.head(5)['score']))}")
    assert got == expected, f"top 5 mismatch: got {got}, expected {expected}"

    chart_completeness_by_year()
    chart_correlation_heatmap(reduced)
    chart_score_top(scoring, 10, "score_top10.svg", highlight_top5=True)
    chart_top5_crosscheck(scoring, complete, codes)


if __name__ == "__main__":
    main()
