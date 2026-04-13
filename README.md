# Portfolio — MALEKA Dawn-smith

Site vitrine personnel pour une recherche d’**alternance** (3 jours entreprise / 2 jours école), dans le cadre d’un **BTS SIO option SLAM**. Le dépôt regroupe le **portfolio statique principal** (HTML/CSS), des **variantes expérimentales**, des **scripts outils** (génération de documents BTS) et les **livrables** associés.

**Lien portfolio (dépôt public) :** [https://github.com/obraoll/Portfolio](https://github.com/obraoll/Portfolio)

---

## Sommaire

- [Aperçu](#aperçu)
- [Structure du dépôt](#structure-du-dépôt)
- [Portfolio statique (principal)](#portfolio-statique-principal)
- [Autres frontaux dans `portofolio/`](#autres-frontaux-dans-portofolio)
- [Outils & livrables BTS](#outils--livrables-bts)
- [Prévisualisation locale](#prévisualisation-locale)
- [Déploiement (GitHub Pages)](#déploiement-github-pages)
- [Formulaire de contact](#formulaire-de-contact)
- [Fichiers annexes](#fichiers-annexes)

---

## Aperçu

| Élément | Détail |
|--------|--------|
| **Profil affiché** | MALEKA Dawn-smith — développeur web |
| **Formation visée** | BTS SIO SLAM (INSTA Paris) |
| **Stack mise en avant** | HTML, CSS, JavaScript, PHP, .NET/C#, MySQL, outils design (Figma, etc.) |
| **Contenu** | Projets (e-commerce, gestion de parc), expériences (KLARK, UGOP), formations, veille techno, contact |

Le site principal est **sans build** : fichiers HTML servis tels quels, avec une feuille de styles partagée et des scripts légers en inline sur chaque page.

---

## Structure du dépôt

```
Portfolio/
├── index.html              # Accueil
├── projets.html
├── experiences.html
├── formations.html
├── a-propos.html
├── veille-technologique.html
├── contact.html
├── styles.css              # Styles communs aux pages « intérieures »
├── favicon.svg
├── main.js                 # JS générique (autre maquette / navbar scroll — pas toutes les pages)
├── test-redirection.html   # Test / redirection
├── Untitled-2.html / Untitled-2.js   # Brouillon / prototype (Bootstrap, etc.)
├── output/
│   └── spreadsheet/        # Copie du tableau de synthèse BTS généré (voir ci-dessous)
├── tmp/                    # Scripts Python et traces d’inspection (openpyxl)
└── portofolio/             # Variantes de portfolio (Next.js, autre site statique)
    ├── portfolio-nextjs/   # App Next.js 14 (expérimentale)
    └── portfolio-site/     # Ancienne variante statique
```

> **Note :** le dossier `portofolio/` est volontairement orthographié ainsi dans le dépôt. Les dépendances Node (`node_modules`, `.next`) ne doivent pas être versionnées si vous publiez le dépôt : ajoutez-les au `.gitignore` si ce n’est pas déjà fait.

---

## Portfolio statique (principal)

### Pages

| Fichier | Rôle |
|---------|------|
| `index.html` | Hero, présentation, liens vers les sections ; styles d’accueil en grande partie **inline** dans la page |
| `projets.html` | Mise en avant e-commerce (PHP/MySQL) et gestion de parc automobile (.NET/C#) + liens GitHub |
| `experiences.html` | KLARK (UI/UX, vidéo), UGOP (développeur web) |
| `formations.html` | BTS SIO, L2 Data Science, Bac technique |
| `a-propos.html` | Parcours, compétences, atouts |
| `veille-technologique.html` | Veille CMS no-code (Framer, Webflow) |
| `contact.html` | Formulaire + coordonnées |

### Technologies

- HTML5, CSS3 (variables, grid, flex, media queries)
- Police : [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (Google Fonts)
- JavaScript minimal : année dans le footer, menu mobile, `IntersectionObserver` pour les animations « reveal »

### Fichiers d’assets

- `favicon.svg` — icône du site
- `styles.css` — feuille partagée (`?v=2` en query pour invalidation de cache)

---

## Autres frontaux dans `portofolio/`

### `portfolio-nextjs/`

Application **Next.js 14** + **React 18**, **Tailwind**, **Framer Motion**, **Three.js**, **GSAP**, **AOS**, etc. Projet **expérimental**, distinct du portfolio HTML principal.

```bash
cd portofolio/portfolio-nextjs
npm install
npm run dev
```

Scripts utiles : `npm run build`, `npm start`, `npm run lint`.

### `portfolio-site/`

Autre variante de site statique (HTML + effets type Three.js / particules selon la version). À traiter comme **archive ou prototype** si le livrable officiel reste la racine du dépôt.

---

## Outils & livrables BTS

### Tableau de synthèse (Épreuve E4)

- **Script :** `tmp/fill_tableau_synthese.py`  
  Copie le modèle Excel depuis `Downloads`, remplit les champs à partir du contenu du portfolio, puis enregistre :
  - une copie dans **Téléchargements** : `Tableau_de_synthese_MALEKA_Dawn-smith.xlsx`
  - une copie versionnée : `output/spreadsheet/Tableau_de_synthese_MALEKA_Dawn-smith.xlsx`

**Prérequis :**

```bash
pip install openpyxl
python tmp/fill_tableau_synthese.py
```

Le **fichier modèle** d’origine (`Tableau_de_synthese_dylan_Zhang.xlsx` ou équivalent) doit être présent au chemin attendu par le script (voir en-tête du fichier Python).

### Fichiers d’inspection

Sous `tmp/` : scripts et exports texte (`inspect_synthese.py`, `inspect_synthese_out.txt`, etc.) utilisés pour cartographier le classeur sans casser fusions et styles.

---

## Prévisualisation locale

À la racine du dépôt (là où se trouve `index.html`) :

```bash
# Python 3
python -m http.server 8080
```

Puis ouvrir `http://localhost:8080` dans le navigateur.

Sous **VS Code / Cursor**, l’extension « Live Server » ou équivalent donne le même résultat.

---

## Déploiement (GitHub Pages)

Le dépôt est prévu pour être servi comme site statique (branche `main` / `gh-pages`, dossier racine ou `/docs` selon votre réglage GitHub).

1. Pousser le contenu du **portfolio principal** (fichiers HTML/CSS/JS à la racine).
2. Dans **Settings → Pages**, choisir la source (branche + dossier).
3. Si vous publiez aussi une **GitHub Pages** (`https://<user>.github.io/<repo>/`), ajoutez-la sur le site ou dans le tableau de synthèse en complément du dépôt [obraoll/Portfolio](https://github.com/obraoll/Portfolio).

---

## Formulaire de contact

Dans `contact.html`, l’action Formspree est un **placeholder** :

```html
action="https://formspree.io/f/YOUR_FORM_ID"
```

Remplacez `YOUR_FORM_ID` par l’identifiant fourni après création d’un formulaire sur [Formspree](https://formspree.io/) (ou basculez vers un autre backend).

---

## Fichiers annexes

| Fichier | Usage |
|---------|--------|
| `test-redirection.html` | Test de redirection / comportement navigateur |
| `Untitled-2.html` / `Untitled-2.js` | Prototype (ex. Bootstrap) — non intégré au parcours principal |
| `main.js` | Logique pour une autre structure de navbar (`#navbar`, menu mobile) ; les pages actuelles utilisent surtout le script inline par page |

---

## Auteur & liens

- **Portfolio (usage public) :** MALEKA Dawn-smith  
- **Dépôt GitHub du portfolio :** [github.com/obraoll/Portfolio](https://github.com/obraoll/Portfolio)  
- **Profil GitHub :** [github.com/obraoll](https://github.com/obraoll)  
- **Email (site) :** indiqué sur les pages `a-propos` et `contact`

---

*README généré pour décrire l’ensemble du dépôt « Portfolio » ; adaptez les chemins absolus Windows si vous documentez une autre machine.*
