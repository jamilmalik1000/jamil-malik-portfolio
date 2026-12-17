"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pointerState, scrollState } from "@/lib/scroll-state";

gsap.registerPlugin(ScrollTrigger);

const Scene = dynamic(() => import("./three/Scene"), { ssr: false });

/**
 * Global runtime: Lenis smooth scroll synced to GSAP's ticker,
 * scroll/pointer state for the 3D scene, reveal-on-scroll, and the fixed canvas.
 */
export default function Experience() {
  const canvasWrap = useRef<HTMLDivElement>(null);
  const [mountScene, setMountScene] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({ duration: 1.25, smoothWheel: !reduce, wheelMultiplier: 0.95 });
    scrollState.lenis = lenis;

    lenis.on("scroll", (l: Lenis) => {
      ScrollTrigger.update();
      scrollState.progress = l.limit > 0 ? l.scroll / l.limit : 0;
      scrollState.hero = Math.min(l.scroll / window.innerHeight, 1);
      scrollState.velocity = l.velocity;
    });

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onPointer = (e: PointerEvent) => {
      pointerState.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerState.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // Mount WebGL after first paint so it never blocks LCP
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 200));
    idle(() => setMountScene(true));

    // Generic reveal for anything marked data-reveal
    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.set("[data-reveal]", { y: 48, opacity: 0, filter: "blur(8px)" });
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.08,
              clearProps: "filter",
            }),
        });
      }
      // Fade the 3D layer back a little once the hero is passed so content stays readable
      gsap.to(canvasWrap.current, {
        opacity: 0.22,
        ease: "none",
        scrollTrigger: { trigger: "#about", start: "top bottom", end: "top center", scrub: true },
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onPointer);
      lenis.destroy();
      scrollState.lenis = null;
    };
  }, []);

  return (
    <>
      <div ref={canvasWrap} aria-hidden className="pointer-events-none fixed inset-0 z-0">
        {/* Gradient backdrop that shows instantly while WebGL boots */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgb(var(--amber-rgb)/0.07),transparent_55%),radial-gradient(ellipse_at_20%_80%,rgb(var(--ocean-rgb)/0.12),transparent_55%)]" />
        {mountScene && (
          // Theme-tuned base visibility: the scene supports the content, never competes with it
          <div className="absolute inset-0 opacity-[0.85] light:opacity-[0.65] max-md:opacity-55 max-md:light:opacity-45">
            <div className="absolute inset-0 opacity-0" style={{ animation: "fadeIn 1.8s ease forwards" }}>
              <Scene />
            </div>
          </div>
        )}
      </div>
      <div className="grain" aria-hidden />
    </>
  );
}
