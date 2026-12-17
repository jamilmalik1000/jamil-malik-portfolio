import type Lenis from "lenis";

/**
 * Shared mutable state read inside the render loop.
 * Mutated directly (no React state) so scrolling never triggers re-renders.
 */
export const scrollState = {
  /** 0 → 1 over the whole page */
  progress: 0,
  /** 0 → 1 while the hero scrolls out of view */
  hero: 0,
  /** scroll velocity, smoothed by Lenis */
  velocity: 0,
  lenis: null as Lenis | null,
};

export const pointerState = { x: 0, y: 0 };

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (scrollState.lenis) {
    scrollState.lenis.scrollTo(el, { offset: id === "home" ? 0 : -40, duration: 1.6 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
