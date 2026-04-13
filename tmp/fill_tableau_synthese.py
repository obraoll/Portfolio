"""Remplit le tableau de synthèse BTS SIO à partir du modèle (copie uniquement)."""
from __future__ import annotations

import shutil
from pathlib import Path

from openpyxl import load_workbook

SRC = Path(r"c:\Users\smith\Downloads\Tableau_de_synthese_dylan_Zhang.xlsx")
DST_DOWNLOADS = Path(r"c:\Users\smith\Downloads\Tableau_de_synthese_MALEKA_Dawn-smith.xlsx")
DST_PROJECT = Path(r"C:\Users\smith\Documents\Portfolio\output\spreadsheet\Tableau_de_synthese_MALEKA_Dawn-smith.xlsx")


def main() -> None:
    if not SRC.is_file():
        raise SystemExit(f"Fichier source introuvable : {SRC}")
    DST_PROJECT.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(SRC, DST_DOWNLOADS)
    wb = load_workbook(DST_DOWNLOADS)
    ws = wb.active

    # --- En-tête identité & formation (INSTA inchangé si conforme au portfolio) ---
    ws["A3"] = (
        "NOM et prénom :  OBRAOLL NZONZOLHOT MALEKA "
        "(usage professionnel : MALEKA Dawn-smith)"
    )
    ws["F3"] = "N° candidat : (à compléter — numéro attribué par l'établissement)"
    # A4 centre : identique au modèle INSTA (formations.html)
    ws["A4"] = "Centre de formation : INSTA PARIS - Paris (0755931P)"
    ws["A5"] = (
        "Adresse URL du portfolio : https://obraoll.github.io/Portfolio/ "
        "(à vérifier après déploiement GitHub Pages — sinon remplacer par l’URL définitive)"
    )

    # --- Réalisations 1re année : e-commerce + portfolio (colonnes C–H = référentiel, conservées) ---
    ws["A9"] = (
        "Projet 1 : Site e-commerce (BTS SIO SLAM) — PHP, MySQL, authentification, "
        "front responsive"
    )
    ws["B9"] = "17/10/2024 au 15/06/2025"
    ws["A10"] = (
        "Détail : pages Inscription et Connexion sécurisées ; logique métier PHP/SQL ; "
        "intégration front dynamique."
    )
    ws["B10"] = "20/10/2024 au 10/06/2025"
    ws["A11"] = (
        "Portfolio professionnel statique (HTML, CSS, JavaScript) — projets, veille, contact ; "
        "mise à jour continue."
    )
    ws["B11"] = "01/09/2024 à ce jour"

    # --- Réalisations 2e année ---
    ws["A16"] = (
        "Projet 2 : Gestion de parc automobile — application Windows Forms .NET (C#), "
        "MySQL, authentification (inscription, connexion), opérations CRUD complètes"
    )
    ws["B16"] = "07/11/2025 au 02/03/2026"
    ws["A17"] = (
        "Approfondissement e-commerce / back-office (lien avec le projet web 1re année) — "
        "évolution et bonnes pratiques sécurité."
    )
    ws["B17"] = "15/09/2025 au 15/12/2025"
    ws["A18"] = (
        "Veille intégrée au cursus : CMS no-code (Framer, Webflow) — tendances, "
        "documentation et cas d’usage (voir page Veille du portfolio)."
    )
    ws["B18"] = "2025-2026"
    ws["A19"] = "N/A — (réservé / non mobilisé pour la soutenance)"
    ws["B19"] = None
    ws["A20"] = "N/A — (réservé / non mobilisé pour la soutenance)"
    ws["B20"] = None
    ws["A21"] = (
        "TP / projet Fleet Manager — gestion de flotte (C#, MySQL), aligné avec le projet 2 "
        "ci-dessus (voir dépôt GitHub Fleet_Manager)."
    )
    ws["B21"] = "2025-2026"

    # --- Veille (bloc distinct) ---
    ws["A30"] = (
        "Veille technologique : CMS no-code — Framer et Webflow "
        "(création de sites professionnels, performances, SEO, communautés et documentation)."
    )
    ws["B30"] = "Framer & Webflow — newsletters, blogs, comparatifs marché (Gartner, etc.)."

    # --- Milieu professionnel 1re année : UGOP ---
    ws["A32"] = (
        "Missions — Association UGOP (développeur web), 14 rue Édouard Robert, 75012 Paris"
    )
    ws["B32"] = "01/04/2025 au 30/06/2025"
    ws["A33"] = (
        "Optimisation du design responsive (ordinateur, tablette, mobile) ; collaboration avec "
        "l’équipe communication pour validation des maquettes et mise en ligne."
    )
    ws["B33"] = "01/04/2025 au 30/06/2025"
    ws["C33"] = None
    ws["A34"] = (
        "Amélioration du référencement naturel (SEO) et des performances "
        "(temps de chargement, lisibilité, accessibilité)."
    )
    ws["B34"] = "15/04/2025 au 15/06/2025"
    ws["A35"] = "Outils : Readymag ; compétences UX/UI appliquées au site de l’association."
    ws["B35"] = "01/04/2025 au 30/06/2025"
    ws["A36"] = "Coordination des allers-retours maquettes / recette avant mise en ligne finale."
    ws["B36"] = "01/05/2025 au 20/06/2025"
    ws["A37"] = "Environnement de travail : navigateurs, outils de contrôle visuel et intégration."
    ws["B37"] = "01/04/2025 au 30/06/2025"
    ws["A38"] = (
        "GitHub — code source des projets et portfolio : https://github.com/obraoll "
        "(dépôts Projet-Laravel, Fleet_Manager, etc.)."
    )
    ws["B38"] = "2024 à ce jour"

    # --- Milieu professionnel 2e année : KLARK ---
    ws["A40"] = (
        "Stage — KLARK (Designer UI/UX & monteur vidéo), 5 rue de la Galmy, 77700 Chessy"
    )
    ws["B40"] = "01/01/2026 au 31/03/2026"
    ws["A41"] = (
        "Design du dashboard SaaS : wireframes et maquettes haute fidélité sous Figma ; "
        "compréhension des enjeux produit."
    )
    ws["B41"] = "01/01/2026 au 28/02/2026"
    ws["A42"] = (
        "Création de vidéos motion design pour la présentation produit ; cohérence graphique "
        "avec l’identité de la marque."
    )
    ws["B42"] = "15/01/2026 au 15/03/2026"
    ws["A43"] = (
        "Audit UX/UI global du site et de l’application ; optimisation des parcours utilisateurs."
    )
    ws["B43"] = "01/02/2026 au 31/03/2026"

    wb.save(DST_DOWNLOADS)
    shutil.copy2(DST_DOWNLOADS, DST_PROJECT)
    print("OK:", DST_DOWNLOADS)
    print("OK:", DST_PROJECT)


if __name__ == "__main__":
    main()
