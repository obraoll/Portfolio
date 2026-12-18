# Portfolio — Obraoll Dawn-Smith

Site personnel de présentation pour ma recherche d'alternance : projets, expériences, formations, veille technologique et contact.

Le site principal est en HTML, CSS et JavaScript, sans étape de compilation : les fichiers à la racine sont servis tels quels.

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil et présentation |
| `projets.html` | Projets (gestion de parc automobile en C#, e-commerce) avec liens GitHub |
| `experiences.html` | Stages chez KLARK et à l'association UGOP |
| `formations.html` | BTS SIO SLAM, Licence Data Science, Bac technique |
| `a-propos.html` | Parcours, compétences, atouts |
| `veille-technologique.html` | Veille technologique |
| `contact.html` | Formulaire et coordonnées |

`styles.css` est la feuille de styles commune, `main.js` gère le menu mobile et l'année du pied de page.

## Structure

```
Portfolio/
├── *.html            # Pages du site
├── styles.css
├── main.js
├── favicon.svg
└── variantes/        # Versions expérimentales du portfolio
    ├── portfolio-nextjs/   # Next.js 14, React, Tailwind
    └── portfolio-site/     # Variante statique avec effets 3D
```

## Lancer en local

```bash
python -m http.server 8080
```

Puis ouvrir http://localhost:8080.

Variante Next.js :

```bash
cd variantes/portfolio-nextjs
npm install
npm run dev
```

## Formulaire de contact

Le formulaire de `contact.html` passe par [Formspree](https://formspree.io/). Remplacer `YOUR_FORM_ID` dans l'attribut `action` par l'identifiant du formulaire.

## Contact

- Email : smithdawnmaleka@gmail.com
- LinkedIn : [linkedin.com/in/dawn-smith-obraoll](https://www.linkedin.com/in/dawn-smith-obraoll)
- GitHub : [github.com/obraoll](https://github.com/obraoll)
