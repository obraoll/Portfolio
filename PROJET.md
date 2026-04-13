# Explication du projet Portfolio

Ce document décrit **ce qu’est le projet**, **à qui il s’adresse** et **comment les différentes parties du dépôt s’articulent**. Pour les commandes, la structure des dossiers et la configuration (serveur local, GitHub Pages, Formspree), voir le fichier **[README.md](README.md)**.

**Lien officiel du portfolio :** [https://github.com/obraoll/Portfolio](https://github.com/obraoll/Portfolio)

---

## 1. Objectif

Ce dépôt sert de **support de candidature** et de **preuve de compétences** pour une recherche d’**alternance** en développement web, dans le cadre d’un **BTS SIO option SLAM** (Services Informatiques aux Organisations — Solutions Logicielles et Applications Métiers).

L’objectif affiché sur le site est clair : **3 jours en entreprise / 2 jours en école**, avec un profil centré sur le **développement web** (front-end, back-end, bases de données) et des compétences transverses (design, UX/UI, veille).

---

## 2. Ce que le visiteur trouve sur le site principal

Le **portfolio public** est le site statique à la **racine du dépôt** (fichiers `index.html`, `projets.html`, etc.). Il permet de :

- **Se présenter** : parcours, compétences, localisation, objectifs professionnels (`a-propos.html`, accueil).
- **Montrer des réalisations** : notamment un **e-commerce** (PHP, MySQL, authentification, interface responsive) et une application **gestion de parc automobile** (Windows Forms, .NET, C#, MySQL, CRUD) (`projets.html`), avec liens vers les dépôts GitHub.
- **Documenter l’expérience pro** : stages ou missions (ex. **KLARK** — UI/UX et vidéo ; **UGOP** — développement web, SEO, responsive) (`experiences.html`).
- **Tracer le parcours académique** : BTS SIO, Licence 2 Data Science, baccalauréat technique (`formations.html`).
- **Rendre compte d’une veille** : ici orientée **CMS no-code** (Framer, Webflow) (`veille-technologique.html`).
- **Être contacté** : formulaire et coordonnées (`contact.html`).

Le ton et le contenu sont alignés sur un **profil étudiant / junior** qui sait à la fois **coder**, **structurer une base de données** et **soigner l’interface** ou la communication digitale.

---

## 3. Choix technique du site principal (en bref)

Le site principal est volontairement **simple à héberger et à montrer** : **HTML, CSS et un peu de JavaScript**, sans étape de compilation obligatoire. Cela convient bien à un portfolio BTS (démonstration directe des bases web, déploiement sur GitHub Pages ou tout hébergeur statique).

La page d’accueil repose en grande partie sur des **styles intégrés** dans le fichier ; les autres pages partagent **`styles.css`** pour garder une identité visuelle cohérente (navigation, cartes, mise en page responsive).

---

## 4. Autres dossiers dans le même dépôt

Le dossier **`portofolio/`** (orthographe du dépôt) contient des **variantes** du portfolio :

- **`portfolio-nextjs/`** : version **Next.js / React**, plus riche en animations et en stack moderne ; utile pour expérimenter, pas nécessairement le livrable « officiel » BTS si l’établissement attend un site statique simple.
- **`portfolio-site/`** : autre prototype ou ancienne version statique.

Ces dossiers montrent une **évolution** ou des **essais** ; le **cœur du message** (parcours, projets, stages) reste porté par les pages HTML à la racine.

Les dossiers **`tmp/`** et **`output/`** servent aux **outils** (par exemple génération d’un **tableau de synthèse Excel** pour l’épreuve E4 du BTS) : ce ne sont pas des pages visibles par le recruteur sur le site public, mais des **livrab les ou scripts** liés au cursus.

---

## 5. En résumé

| Question | Réponse courte |
|----------|----------------|
| **C’est quoi ?** | Un portfolio web + dépôt Git qui regroupe le site, des essais techniques et des outils BTS. |
| **Pour qui ?** | Recruteurs, entreprises en alternance, jury / professeurs BTS. |
| **Qu’est-ce qui compte le plus ?** | Les pages HTML à la racine : elles constituent le **portfolio de référence**. |
| **Lien à partager** | **[github.com/obraoll/Portfolio](https://github.com/obraoll/Portfolio)** |
| **Où sont les détails pratiques ?** | Dans **[README.md](README.md)** (lancement local, déploiement, dépendances Next.js, script Excel). |

---

*Document d’explication du projet — à jour avec la structure habituelle du dépôt « Portfolio ».*
