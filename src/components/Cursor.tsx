"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/** Dot + lagging ring cursor. Grows over links, buttons and [data-cursor] targets. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });

    let shown = false;
    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY });
        gsap.to(dot.current, { opacity: 1, duration: 0.3 });
        gsap.to(ring.current, { opacity: 0.5, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest("a, button, [data-cursor]");
      gsap.to(ring.current, { scale: t ? 2.2 : 1, opacity: t ? 0.9 : 0.5, duration: 0.4, ease: "expo.out" });
      gsap.to(dot.current, { scale: t ? 0 : 1, duration: 0.3 });
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        className="cursor-ui pointer-events-none fixed left-0 top-0 z-[90] -ml-5 -mt-5 h-10 w-10 rounded-full border border-ocean/60 opacity-0"
        style={{ boxShadow: "0 0 24px rgb(var(--ocean-rgb) / 0.35)" }}
      />
      <div
        ref={dot}
        className="cursor-ui pointer-events-none fixed left-0 top-0 z-[91] -ml-1 -mt-1 h-2 w-2 rounded-full bg-fg opacity-0"
      />
    </>
  );
}
