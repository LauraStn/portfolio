"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { profile } from "@/data/content";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Contact portfolio — ${form.name || "opportunité"}`
  )}&body=${encodeURIComponent(form.message || "")}`;

  return (
    <section id="contact" className="px-6 py-24">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-bold">Contact</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent" />
          <p className="mt-6 text-ink/70 dark:text-surface/70">
            Ouverte aux opportunités — n&apos;hésitez pas à me contacter.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="focus-ring flex items-center gap-2 rounded-lg border border-ink/15 dark:border-surface/15 px-5 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
            >
              ✉️ {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring flex items-center gap-2 rounded-lg border border-ink/15 dark:border-surface/15 px-5 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
            >
              💼 LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring flex items-center gap-2 rounded-lg border border-ink/15 dark:border-surface/15 px-5 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
            >
              💻 GitHub
            </a>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <form
            action={mailtoHref}
            method="get"
            className="mt-12 mx-auto max-w-xl space-y-4 text-left"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = mailtoHref;
            }}
          >
            <div>
              <label htmlFor="name" className="text-sm font-medium">
                Nom
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="focus-ring mt-1 w-full rounded-lg border border-ink/15 dark:border-surface/15 bg-transparent px-4 py-2.5 text-sm"
                placeholder="Votre nom"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="focus-ring mt-1 w-full rounded-lg border border-ink/15 dark:border-surface/15 bg-transparent px-4 py-2.5 text-sm"
                placeholder="vous@exemple.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="focus-ring mt-1 w-full rounded-lg border border-ink/15 dark:border-surface/15 bg-transparent px-4 py-2.5 text-sm"
                placeholder="Votre message..."
              />
            </div>
            <button
              type="submit"
              className="focus-ring w-full rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Me contacter pour une opportunité
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
