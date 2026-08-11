import Reveal from "./Reveal";
import { projects, ProjectStatus } from "@/data/content";

const statusStyles: Record<ProjectStatus, string> = {
  "En production": "bg-green-600/10 text-green-700 dark:text-green-400",
  Beta: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  "En développement": "bg-primary/10 text-primary",
};

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">Projets</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent" />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 100}>
              <article className="group h-full flex flex-col rounded-2xl border border-ink/10 dark:border-surface/10 bg-white dark:bg-white/5 overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl">
                <div className="h-2 w-full bg-gradient-to-r from-primary to-accent" />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold">{project.title}</h3>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        statusStyles[project.status]
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-1 text-xs font-mono text-ink/50 dark:text-surface/50">
                    {project.role}
                    {project.note ? ` · ${project.note}` : ""}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-ink/80 dark:text-surface/80">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-secondary/5 dark:bg-surface/10 px-3 py-1 text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 inline-flex w-fit items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-mono font-semibold text-primary">
                    🧪 {project.coverage}
                  </p>

                  <div className="mt-auto pt-6 flex items-center gap-4 text-sm font-semibold">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring flex items-center gap-1.5 hover:text-primary transition-colors"
                    >
                      💻 GitHub
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring flex items-center gap-1.5 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                    >
                      🔗 Live
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
