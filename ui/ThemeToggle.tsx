"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY } from "./themeScript";

type Theme = "auto" | "light" | "dark";

const NEXT: Record<Theme, Theme> = { auto: "light", light: "dark", dark: "auto" };

const LABELS: Record<Theme, string> = { auto: "Auto", light: "Light", dark: "Dark" };

// Half filled circle follows the device, sun is light, moon is dark.
const ICONS: Record<Theme, React.ReactNode> = {
  auto: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
    </>
  ),
  light: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.5 1.5M17.6 17.6l1.5 1.5M19.1 4.9l-1.5 1.5M6.4 17.6l-1.5 1.5" />
    </>
  ),
  dark: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />,
};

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
  const next = NEXT[current];
  const label = `Color theme: ${LABELS[current]}. Switch to ${LABELS[next]}`;

  return (
    <button
      type="button"
      data-vb="theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => setTheme(next)}
      className="vb-theme-toggle grid min-h-tap min-w-tap flex-none place-items-center rounded-full border border-photo/20 bg-scrim/55 backdrop-blur-[10px] group-data-solid/top-bar:border-line group-data-solid/top-bar:bg-card"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[current]}
      </svg>
    </button>
  );
}
