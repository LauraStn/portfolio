"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/content";

const links = [
  { href: "#about", label: "À propos" },
  { href: "#skills", label: "Compétences" },
  { href: "#projects", label: "Projets" },
  { href: "#experience", label: "Expérience" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface/90 dark:bg-secondary/90 backdrop-blur shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="flex items-center gap-3 font-bold text-lg focus-ring rounded"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white text-sm">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium hover:text-primary transition-colors focus-ring rounded"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={toggleDark}
            aria-label="Basculer le mode sombre"
            className="focus-ring h-9 w-9 rounded-full border border-ink/20 dark:border-surface/20 flex items-center justify-center hover:border-primary transition-colors"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleDark}
            aria-label="Basculer le mode sombre"
            className="focus-ring h-9 w-9 rounded-full border border-ink/20 dark:border-surface/20 flex items-center justify-center"
          >
            {dark ? "☀️" : "🌙"}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            className="focus-ring h-9 w-9 rounded-full border border-ink/20 dark:border-surface/20 flex items-center justify-center"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden bg-surface dark:bg-secondary border-t border-ink/10 dark:border-surface/10 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
