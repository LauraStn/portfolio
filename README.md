# Portfolio — Développeuse Fullstack

Portfolio Next.js 14 (App Router + TypeScript + Tailwind CSS), sans dépendance externe superflue. Prêt à personnaliser et déployer.

## ⚠️ Avant de déployer

Tout le contenu (nom, email, liens, projets, expérience) est fictif et centralisé dans **[`data/content.ts`](data/content.ts)**. Ouvre ce fichier unique et remplace :

- `profile` : nom, initiales, email, LinkedIn, GitHub
- `projects` : liens GitHub/Live réels de tes 3 projets, % de coverage exact (marqués `// TODO`)
- `experience` : à ajuster si besoin

Remplace aussi **[`public/cv.pdf`](public/cv.pdf)** (actuellement un PDF placeholder) par ton vrai CV — garde le même nom de fichier `cv.pdf`.

## Lancer en local

```bash
npm install
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

## Build de production (vérification avant déploiement)

```bash
npm run build
npm run start
```

## Déploiement sur Vercel (recommandé, ~2 min)

```bash
npx vercel
```

Ou via l'interface :
1. Pousse ce dossier sur un repo GitHub
2. Va sur [vercel.com/new](https://vercel.com/new), importe le repo
3. Vercel détecte Next.js automatiquement — clique sur **Deploy**

## Déploiement sur Netlify

1. Pousse le repo sur GitHub
2. Sur [app.netlify.com](https://app.netlify.com), "Add new site" → "Import an existing project"
3. Build command: `npm run build` — Netlify détecte Next.js via son plugin officiel automatiquement

## Structure

```
app/            Layout + page principale (App Router)
components/     Header, Hero, About, Skills, Projects, Experience, Contact, Footer
data/content.ts Toutes les données personnalisables (source unique de vérité)
public/cv.pdf   CV téléchargeable (placeholder à remplacer)
```

## Fonctionnalités incluses

- Responsive mobile-first, menu mobile
- Dark mode (toggle, persisté en `localStorage`, respecte la préférence système par défaut)
- Scroll fluide + animations d'apparition au scroll (`IntersectionObserver`)
- Section Testing & Qualité mise en avant visuellement (bordure primary)
- Badges de statut par projet (En production / Beta / En développement)
- Formulaire de contact simple → ouvre le client mail (`mailto:`) avec nom/message pré-remplis
- Accessibilité : focus visible au clavier, labels ARIA sur les boutons icônes, contrastes AA

## Note sécurité

`npm audit` signale des vulnérabilités uniquement corrigées par un passage à Next.js 16 (breaking change), liées aux Server Actions — non utilisées dans ce projet (site 100% statique). Sans risque en l'état, mais à surveiller si tu ajoutes des routes API ou des Server Actions plus tard.
