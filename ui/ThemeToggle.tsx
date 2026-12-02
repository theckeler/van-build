"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY } from "./themeScript";

const THEMES = ["auto", "light", "dark"] as const;
type Theme = (typeof THEMES)[number];

const LABELS: Record<Theme, string> = { auto: "Auto", light: "Light", dark: "Dark" };

// <html data-theme> is the source of truth, so the toggle still works with storage blocked.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getTheme(): Theme {
  const value = document.documentElement.dataset.theme;
  return value === "light" || value === "dark" ? value : "auto";
}

function setTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "auto") delete root.dataset.theme;
  else root.dataset.theme = theme;
  try {
    if (theme === "auto") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage blocked: the choice lasts until reload.
  }
  listeners.forEach((listener) => listener());
}

export function ThemeToggle() {
  const current = useSyncExternalStore<Theme>(subscribe, getTheme, () => "auto");

  return (
    <div
      data-vb="theme-toggle"
      role="group"
      aria-label="Color theme"
      className="vb-theme-toggle flex flex-none rounded-full border border-photo/20 bg-scrim/55 backdrop-blur-[10px] group-data-solid/top-bar:border-line group-data-solid/top-bar:bg-card"
    >
      {THEMES.map((theme) => (
        <button
          key={theme}
          type="button"
          aria-pressed={theme === current}
          onClick={() => setTheme(theme)}
          className="min-h-tap min-w-tap rounded-full px-1 text-[12px] font-medium focus-visible:-outline-offset-4 focus-visible:outline-current sm:px-3 sm:text-[13px] aria-pressed:bg-accent aria-pressed:text-accent-ink"
        >
          {LABELS[theme]}
        </button>
      ))}
    </div>
  );
}
