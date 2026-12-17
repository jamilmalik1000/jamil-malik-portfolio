"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { scrollState } from "@/lib/scroll-state";

export const INTRO_EVENT = "intro:done";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const counter = { v: 0 };
    scrollState.lenis?.stop();

    const finish = () => {
      scrollState.lenis?.start();
      (window as any).__introDone = true;
      window.dispatchEvent(new Event(INTRO_EVENT));
    };

    if (reduce) {
      setDone(true);
      finish();
      return;
    }

    const tl = gsap.timeline({ onComplete: () => setDone(true) });
    tl.to(counter, {
      v: 100,
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate: () => {
        if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
      },
    })
      .to("[data-pl-bar]", { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0)
      .to("[data-pl-line]", { yPercent: -110, opacity: 0, duration: 0.6, ease: "expo.in", stagger: 0.05 }, "+=0.1")
      .add(finish, "-=0.1")
      .to("[data-pl-panel]", {
        yPercent: -100,
        duration: 1.1,
        ease: "expo.inOut",
        stagger: 0.06,
      }, "-=0.25");

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[100] flex" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} data-pl-panel className="h-full flex-1 bg-ink-2 border-r border-fg/[0.03]" />
      ))}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
        <div className="overflow-hidden">
          <p data-pl-line className="font-mono text-xs tracking-[0.4em] text-mute uppercase">
            Initializing experience
          </p>
        </div>
        <div className="overflow-hidden">
          <p data-pl-line className="font-display text-6xl font-semibold tracking-tight md:text-8xl">
            <span ref={count} className="text-gradient">000</span>
          </p>
        </div>
        <div data-pl-line className="h-px w-56 overflow-hidden bg-fg/10">
          <div data-pl-bar className="h-full origin-left scale-x-0 bg-gradient-to-r from-ocean via-amber to-aqua" />
        </div>
      </div>
    </div>
  );
}
