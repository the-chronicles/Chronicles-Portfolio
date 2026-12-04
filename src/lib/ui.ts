// Small browser helpers shared by the header, command palette and motion layer.
import type Lenis from "lenis";

export const ACCENTS = ["#2f5bff", "#ff4f1f", "#0f9d6b", "#d6336c"];

const store = {
  get(key: string) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* storage unavailable */
    }
  },
};

export function toggleTheme() {
  const root = document.documentElement;
  const current = root.dataset.theme;
  const dark = current ? current === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  store.set("ch-theme", root.dataset.theme);
}

export function currentAccent() {
  return Number(store.get("ch-accent") ?? 0) || 0;
}

export function setAccent(index: number) {
  const i = ((index % ACCENTS.length) + ACCENTS.length) % ACCENTS.length;
  document.documentElement.style.setProperty("--accent", ACCENTS[i]);
  store.set("ch-accent", String(i));
  return i;
}

export function cycleAccent() {
  return setAccent(currentAccent() + 1);
}

/* Lenis instance, set by SmoothScroll so other components can scroll smoothly. */
let lenis: Lenis | null = null;
export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -70 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export const PALETTE_EVENT = "chronicles:palette";
export const GRID_EVENT = "chronicles:grid";
export const RELEASE_EVENT = "chronicles:release-log";
