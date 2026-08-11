import Reveal from "./Reveal";
import { experience } from "@/data/content";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24 bg-white/50 dark:bg-white/[0.03]">
      <div className="max-w-4xl mx-auto">
        <Reveal className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">Expérience</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent" />
        </Reveal>

        <div className="mt-12 space-y-8">
          {experience.map((exp) => (
            <Reveal key={exp.company}>
              <div className="rounded-2xl border border-ink/10 dark:border-surface/10 bg-white dark:bg-white/5 p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold">{exp.title}</h3>
                    <p className="text-primary font-semibold">{exp.company}</p>
                  </div>
                  <span className="font-mono text-xs text-ink/50 dark:text-surface/50">
                    {exp.duration}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink/80 dark:text-surface/80">
                  {exp.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {exp.achievements.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-sm">
                      <span className="mt-0.5 text-primary">▸</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
