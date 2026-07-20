"use client";

import { IconMoon, IconSun } from "@/components/Icons";

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    root.classList.toggle("dark");
    try {
      localStorage.setItem(
        "theme",
        root.classList.contains("dark") ? "dark" : "light",
      );
    } catch {
      /* private mode — preference just won't persist */
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-edge text-muted transition-colors hover:border-accent/50 hover:text-accent"
    >
      <span className="hidden dark:inline">
        <IconSun />
      </span>
      <span className="inline dark:hidden">
        <IconMoon />
      </span>
    </button>
  );
}
