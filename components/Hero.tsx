import { profile } from "@/data/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center px-6 pt-24 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(0,102,204,0.14),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(56,189,248,0.14),transparent_45%)]"
      />
      <div className="max-w-3xl mx-auto text-center animate-fadeUp">
        <span className="flex h-20 w-20 mx-auto items-center justify-center rounded-full bg-primary text-white text-2xl font-bold shadow-lg shadow-primary/30">
          {profile.initials}
        </span>

        <h1 className="mt-8 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
          {profile.name}
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-ink/70 dark:text-surface/70 font-medium">
          {profile.title}
        </p>
        <p className="mt-2 text-sm text-ink/50 dark:text-surface/50">
          {profile.location}
        </p>

        <p className="mt-6 inline-block rounded-full border border-primary/30 bg-primary/5 px-5 py-2 font-mono text-sm text-primary dark:bg-primary/10">
          {profile.tagline}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="focus-ring rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary/30 transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
          >
            Voir mes projets
          </a>
          <a
            href="#contact"
            className="focus-ring rounded-lg border-2 border-primary px-6 py-3 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5 hover:bg-gradient-to-r hover:from-primary hover:to-accent hover:text-white hover:border-transparent"
          >
            Me contacter
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Défiler vers la section À propos"
        className="focus-ring absolute bottom-8 left-1/2 -translate-x-1/2 text-2xl text-ink/40 dark:text-surface/40 animate-bounce"
      >
        ↓
      </a>
    </section>
  );
}
