import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="px-6 py-8 border-t border-ink/10 dark:border-surface/10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink/50 dark:text-surface/50">
        <p>
          © {new Date().getFullYear()} {profile.name}. Tous droits réservés.
        </p>
        <p className="font-mono">Construit avec Next.js & Tailwind CSS</p>
      </div>
    </footer>
  );
}
