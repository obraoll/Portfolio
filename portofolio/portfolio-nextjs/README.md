# Portfolio Next.js - Dawn-Smith Obraoll

Portfolio moderne développé avec **React**, **TypeScript**, **Next.js** et **Tailwind CSS**, intégrant les technologies modernes comme **Three.js**, **Framer Motion**, et **GSAP**.

## 🚀 Technologies utilisées

### Frontend Moderne
- **React 18** - Bibliothèque UI moderne
- **TypeScript** - Typage statique pour JavaScript
- **Next.js 14** - Framework React avec App Router
- **Tailwind CSS** - Framework CSS utilitaire

### Animations & 3D
- **Three.js** - Rendu 3D et particules interactives
- **Framer Motion** - Animations React déclaratives
- **GSAP** - Animations haute performance
- **Typed.js** - Animation de frappe de texte
- **AOS** - Animate On Scroll

### Outils & Intégrations
- **Lucide React** - Icônes modernes
- **GitHub API** - Chargement dynamique des projets
- **EmailJS** - Formulaire de contact fonctionnel
- **ESLint** - Linting du code

## 📦 Installation

```bash
# Cloner le projet
cd portfolio-nextjs

# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build pour production
npm run build

# Lancer en production
npm start
```

## 🎨 Fonctionnalités

### ✨ Interface Moderne
- Design responsive (mobile, tablette, desktop)
- Navigation sticky avec effet de transparence
- Animations fluides au scroll et hover
- Mode sombre/clair (optionnel)

### 🎭 Animations Avancées
- **Hero Section** avec particules Three.js animées
- **Typed.js** pour l'animation du texte de présentation
- **Framer Motion** pour les transitions de page
- **AOS** pour les révélations au scroll
- **GSAP** pour les animations complexes

### 📊 Contenu Dynamique
- **GitHub API** - Chargement automatique des derniers projets
- **Formulaire de contact** avec validation et envoi
- **Projets** avec filtrage par technologie
- **Timeline** interactive du parcours

### 🔧 Sections Complètes
1. **Hero** - Présentation avec animation 3D
2. **À propos** - Description et bouton CV
3. **Projets** - Portfolio GitHub dynamique
4. **Compétences** - 6 catégories de technologies
5. **Parcours** - Timeline formation/expérience
6. **Contact** - Formulaire + informations

## 🎯 Structure du Projet

```
portfolio-nextjs/
├── app/
│   ├── globals.css          # Styles globaux + Tailwind
│   ├── layout.tsx           # Layout principal
│   └── page.tsx             # Page d'accueil
├── components/
│   ├── Navigation.tsx       # Header avec navigation
│   ├── HeroSection.tsx      # Section hero avec 3D
│   ├── AboutSection.tsx     # Section à propos
│   ├── ProjectsSection.tsx  # Projets GitHub
│   ├── SkillsSection.tsx    # Compétences tech
│   ├── TimelineSection.tsx  # Parcours timeline
│   ├── ContactSection.tsx   # Formulaire contact
│   ├── ThreeBackground.tsx  # Arrière-plan 3D
│   └── Footer.tsx           # Footer
├── package.json             # Dépendances
├── tailwind.config.ts       # Config Tailwind
├── tsconfig.json            # Config TypeScript
└── next.config.js           # Config Next.js
```

## 🎨 Personnalisation

### Couleurs (Tailwind)
```css
/* tailwind.config.ts */
colors: {
  primary: {
    500: '#3b82f6',  // Bleu principal
    600: '#2563eb',  // Bleu foncé
    700: '#1d4ed8',  // Bleu très foncé
  }
}
```

### Informations Personnelles
Modifier dans les composants :
- `HeroSection.tsx` - Nom et titre
- `AboutSection.tsx` - Description
- `ContactSection.tsx` - Email et réseaux
- `ProjectsSection.tsx` - Username GitHub

### GitHub API
```javascript
// ProjectsSection.tsx
const response = await fetch('https://api.github.com/users/obraoll/repos')
```

## 🚀 Déploiement

### Vercel (Recommandé)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Upload du dossier .next vers Netlify
```

### GitHub Pages
```bash
npm run build
npm run export
# Upload du dossier out/
```

## 📱 Responsive Design

- **Mobile** : < 640px - Navigation hamburger, layout vertical
- **Tablette** : 640px - 1024px - Grilles adaptées
- **Desktop** : > 1024px - Layout complet avec sidebar

## ⚡ Performance

- **Next.js 14** avec App Router pour des performances optimales
- **Lazy loading** des composants et images
- **Tree shaking** automatique
- **Code splitting** par route
- **Optimisation** des bundles JavaScript

## 🎯 SEO Optimisé

- **Métadonnées** complètes (title, description, OG)
- **JSON-LD** pour les données structurées
- **Sitemap** automatique
- **Robots.txt** configuré

## 📧 Contact & Support

- **Email** : contact@example.com
- **GitHub** : [github.com/obraoll](https://github.com/obraoll)
- **LinkedIn** : Profil LinkedIn

---

**Développé avec ❤️ par Dawn-Smith Obraoll**  
*Étudiant en BTS SIO (SLAM) - Passionné par les technologies modernes*
