// ⚠️ DONNÉES FICTIVES — remplace tout ce fichier par tes vraies infos avant déploiement.

export const profile = {
  name: "Jeanne Dupont",
  initials: "JD",
  title: "Développeuse Fullstack | Spécialiste en Qualité de Code",
  location: "Chambéry, France | Télétravail",
  email: "jeanne.dupont.dev@example.com",
  linkedin: "https://linkedin.com/in/jeanne-dupont-dev",
  github: "https://github.com/jeanne-dupont-dev",
  tagline: "90-100% test coverage. Cypress. Code robuste.",
  cvPath: "/cv.pdf",
};

export const about = {
  text: `Développeuse fullstack passionnée par la qualité de code, j'aborde chaque fonctionnalité avec la même exigence : un code robuste, testé, et maintenable. Mon approche fullstack me permet de naviguer aussi bien côté frontend (React, Vue, Nuxt) que backend (Node.js, Laravel), avec un réflexe systématique — écrire les tests avant de considérer une fonctionnalité terminée. Curieuse et autonome, j'aime comprendre l'ensemble d'une chaîne technique plutôt que de me limiter à une couche.`,
};

export const skills = {
  frontend: ["React", "Vue.js", "Nuxt", "Next.js", "HTML/CSS/JS"],
  backend: ["Node.js", "Express", "Nest.js", "PHP", "Laravel"],
  testing: [
    "Jest",
    "Cypress",
    "Tests unitaires",
    "90-100% coverage",
    "Cahiers de recette",
    "Méthodes agiles",
  ],
  tools: ["Git/GitHub", "Linux", "VS Code"],
};

export type ProjectStatus = "En production" | "Beta" | "En développement";

export interface Project {
  title: string;
  description: string;
  role: string;
  stack: string[];
  coverage: string;
  status: ProjectStatus;
  github: string;
  live: string;
  note?: string;
}

export const projects: Project[] = [
  {
    title: "Site de Conciergerie",
    description:
      "Plateforme web complète pour la gestion de services de conciergerie : réservation de prestations, suivi des demandes clients et back-office pour les prestataires.",
    role: "Développeuse fullstack",
    stack: ["Vue.js", "Nuxt", "Node.js", "Laravel"],
    coverage: "Tests: Cypress + Coverage 90%",
    status: "En développement",
    github: "https://github.com/jeanne-dupont-dev/conciergerie-app", // TODO: remplacer par le vrai repo
    live: "#", // TODO: lien Vercel/Netlify une fois déployé
  },
  {
    title: "Application de Facturation",
    description:
      "Outil de facturation collaboratif avec gestion des devis, des paiements et suivi en temps réel de l'état des factures pour plusieurs utilisateurs.",
    role: "Développeuse fullstack",
    stack: ["React", "Node.js", "Express"],
    coverage: "Tests: Cypress + Coverage 95%",
    status: "Beta",
    github: "https://github.com/jeanne-dupont-dev/facturation-collab", // TODO: remplacer par le vrai repo
    live: "#", // TODO: lien démo
    note: "Projet collaboratif",
  },
  {
    title: "Projet Titre Professionnel DWWM",
    description:
      "Application développée dans le cadre de l'examen du Titre Professionnel Développeur Web et Web Mobile, validant les compétences fullstack et les bonnes pratiques de test.",
    role: "Développeuse fullstack",
    stack: ["JavaScript", "React", "Node.js"],
    coverage: "Tests: Jest + Coverage 92%",
    status: "En production",
    github: "https://github.com/jeanne-dupont-dev/projet-dwwm", // TODO: remplacer par le vrai repo
    live: "#",
  },
];

export interface ExperienceItem {
  company: string;
  title: string;
  duration: string;
  description: string;
  achievements: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Thomyris",
    title: "Développeuse Web",
    duration: "Juin 2025 - Présent",
    description:
      "Développement fullstack sur plusieurs solutions critiques. Frontend Vue.js/Nuxt pour gestionnaire de mots de passe. Backend PHP/Laravel et Node.js pour solution anti-spam/antivirus. Implémentation systématique de tests (Cypress, Jest) avec 90-100% de coverage. Mise à jour des cahiers de recette applicatifs.",
    achievements: [
      "Développement fullstack (Vue, React, Laravel, Node.js)",
      "Tests automatisés Cypress",
      "Coverage 90-100%",
      "Code review & qualité",
    ],
  },
];
