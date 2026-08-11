import Reveal from "./Reveal";
import { skills } from "@/data/content";

const groups = [
  { title: "Frontend", icon: "🎨", items: skills.frontend, highlight: false },
  { title: "Backend", icon: "⚙️", items: skills.backend, highlight: false },
  { title: "Testing & Qualité", icon: "✅", items: skills.testing, highlight: true },
  { title: "Outils & DevOps", icon: "🛠️", items: skills.tools, highlight: false },
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-24 bg-white/50 dark:bg-white/[0.03]">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">Compétences</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent" />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 100}>
              <div
                className={`h-full rounded-2xl border p-6 transition-transform hover:-translate-y-1 ${
                  group.highlight
                    ? "border-primary bg-primary/5 dark:bg-primary/10 shadow-lg shadow-primary/10"
                    : "border-ink/10 dark:border-surface/10 bg-white dark:bg-white/5"
                }`}
              >
                <div className="text-2xl">{group.icon}</div>
                <h3
                  className={`mt-3 text-lg font-bold ${
                    group.highlight ? "text-primary" : ""
                  }`}
                >
                  {group.title}
                </h3>
                {group.highlight && (
                  <p className="mt-1 text-xs font-mono text-primary">
                    Mon point fort
                  </p>
                )}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        group.highlight
                          ? "bg-primary text-white"
                          : "bg-secondary/5 dark:bg-surface/10 text-ink dark:text-surface"
                      }`}
                    >
                      {item}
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
