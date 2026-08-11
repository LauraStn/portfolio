import Reveal from "./Reveal";
import { about, profile } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-bold">À propos</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent" />
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-8 text-base sm:text-lg leading-relaxed text-ink/80 dark:text-surface/80">
            {about.text}
          </p>
        </Reveal>
        <Reveal delay={200}>
          <a
            href={profile.cvPath}
            download
            className="focus-ring mt-8 inline-flex items-center gap-2 rounded-lg border-2 border-primary px-6 py-3 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5 hover:bg-primary hover:text-white"
          >
            📄 Voir mon CV
          </a>
        </Reveal>
      </div>
    </section>
  );
}
