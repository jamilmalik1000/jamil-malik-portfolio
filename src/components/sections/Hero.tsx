"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile } from "@/data/portfolio";
import { scrollToId } from "@/lib/scroll-state";
import { INTRO_EVENT } from "../Preloader";
import { Icon, Waveform } from "../ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// background-clip:text doesn't survive transforms on child letters, so each
// letter clips its own slice of the theme gradient (var(--grad)), offset by index.
function Letters({ text, gradient, className }: { text: string; gradient?: boolean; className?: string }) {
  const n = text.length;
  return (
    <span className={`inline-block overflow-hidden pb-[0.08em] align-bottom ${className ?? ""}`} aria-hidden>
      {text.split("").map((c, i) => (
        <span
          key={i}
          data-letter
          className="inline-block will-change-transform"
          style={
            gradient
              ? {
                  backgroundImage: "var(--grad)",
                  backgroundSize: `${n * 100}% 100%`,
                  backgroundPosition: `${n > 1 ? (i / (n - 1)) * 100 : 0}% 0`,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }
              : undefined
          }
        >
          {c}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      gsap.set("[data-letter]", { yPercent: 115, rotate: 6 });
      gsap.set("[data-hero-fade]", { y: 30, opacity: 0 });

      const intro = () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.to("[data-letter]", { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.045 })
          .to("[data-hero-fade]", { y: 0, opacity: 1, duration: 1.2, stagger: 0.09 }, "-=1.0");
      };
      if ((window as any).__introDone || reduce) intro();
      else window.addEventListener(INTRO_EVENT, intro, { once: true });

      // Rotating role ticker
      let i = 0;
      const el = roleRef.current!;
      const rotate = gsap.timeline({ repeat: -1, delay: 3 });
      if (!reduce) {
        rotate
          .to(el, { yPercent: -100, opacity: 0, duration: 0.5, ease: "expo.in", delay: 2.2 })
          .call(() => {
            i = (i + 1) % profile.roles.length;
            el.textContent = profile.roles[i];
          })
          .set(el, { yPercent: 100 })
          .to(el, { yPercent: 0, opacity: 1, duration: 0.7, ease: "expo.out" });
      }

      // Cinematic exit: headline pulls back and blurs as you scroll away
      gsap.to("[data-hero-title]", {
        scale: 0.86,
        yPercent: -18,
        opacity: 0,
        filter: "blur(10px)",
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-side]", {
        yPercent: -60,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "70% top", scrub: true },
      });

      return () => window.removeEventListener(INTRO_EVENT, intro);
    },
    { scope: root },
  );

  return (
    <section
      id="home"
      ref={root}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      <div className="container-x relative z-10">
        <div data-hero-fade className="mb-8 inline-flex items-center gap-3 rounded-full glass px-4 py-2 text-xs text-soft">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-emerald-400" style={{ animation: "pulse-ring 1.8s ease-out infinite" }} />
            <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Open to projects · Currently building AI voice agents
        </div>

        <h1 data-hero-title className="origin-left font-display font-semibold leading-[0.88] tracking-[-0.045em]">
          <span className="sr-only">{profile.name}, {profile.role}</span>
          <span className="block text-[clamp(4rem,15vw,13rem)]">
            <Letters text={profile.firstName} />
          </span>
          <span className="block text-[clamp(4rem,15vw,13rem)]">
            <Letters text={profile.lastName} gradient />
            <span className="text-tangerine">
              <Letters text="." />
            </span>
          </span>
        </h1>

        <div className="mt-8 grid items-end gap-10 md:mt-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p data-hero-fade className="flex h-8 items-center gap-3 overflow-hidden font-mono text-sm uppercase tracking-[0.2em] text-ocean md:text-base">
              <span className="text-mute">&gt;</span>
              <span ref={roleRef} className="inline-block">{profile.roles[0]}</span>
            </p>
            <p data-hero-fade className="mt-4 max-w-xl text-base leading-relaxed text-soft/85 md:text-lg">
              {profile.tagline}
            </p>
            <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollToId("projects")}
                className="group relative overflow-hidden rounded-2xl btn-primary px-6 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.03]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore my work
                  <Icon.arrow className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-fg/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </button>
              <button
                onClick={() => scrollToId("contact")}
                className="rounded-2xl glass px-6 py-3.5 text-sm font-medium transition-colors hover:bg-fg/10"
              >
                Let&apos;s talk
              </button>
              <div className="ml-1 flex gap-2">
                <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-12 w-12 place-items-center rounded-2xl glass text-soft transition-colors hover:text-fg">
                  <Icon.linkedin className="h-4 w-4" />
                </a>
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-12 w-12 place-items-center rounded-2xl glass text-soft transition-colors hover:text-fg">
                  <Icon.github className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Live voice-agent widget */}
          <div data-hero-side className="md:justify-self-end">
            <div data-hero-fade className="w-full max-w-sm rounded-3xl glass p-5" style={{ animation: "float-y 6s ease-in-out infinite" }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-amber to-tangerine">
                    <Icon.wave className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">AI Voice Agent</p>
                    <p className="font-mono text-[11px] text-mute">inbound · live call</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-500 ring-1 ring-emerald-400/30">
                  ● 00:42
                </span>
              </div>
              <Waveform className="mt-5" />
              <div className="mt-4 space-y-2 text-[13px] leading-snug">
                <p className="rounded-xl rounded-tl-sm bg-fg/[0.05] px-3 py-2 text-soft">&ldquo;Hi, I&apos;d like to book a delivery for tomorrow.&rdquo;</p>
                <p className="ml-6 rounded-xl rounded-tr-sm bg-gradient-to-r from-ocean/25 to-amber/25 px-3 py-2">
                  &ldquo;Sure! I have 10am or 2pm open. Which works best?&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollToId("about")}
        data-hero-fade
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.35em] text-mute md:flex"
        aria-label="Scroll to About"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-fg/10">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-ocean to-transparent" style={{ animation: "float-y 1.6s ease-in-out infinite" }} />
        </span>
      </button>
    </section>
  );
}
