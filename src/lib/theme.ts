"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY as KEY } from "./theme-script";

export type Theme = "dark" | "light";
const EVENT = "themechange";

export function getTheme(): Theme {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

export function setTheme(next: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-transition");
  root.classList.toggle("light", next === "light");
  try {
    localStorage.setItem(KEY, next);
  } catch {}
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#f3f9fc" : "#011823");
  window.dispatchEvent(new Event(EVENT));
  window.setTimeout(() => root.classList.remove("theme-transition"), 600);
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => "dark");
}
