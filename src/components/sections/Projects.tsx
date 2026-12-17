"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { builds, products, profile, studio, type Build, type Product } from "@/data/portfolio";
import { scrollState, scrollToId } from "@/lib/scroll-state";
import { Icon, SectionHeading } from "../ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const pad = (n: number) => String(n).padStart(2, "0");
const whatsappLink = (text: string) => `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;

/* ─────────────────────────────────────────────────────────────
   Product panel — one slide of the horizontal gallery
   ───────────────────────────────────────────────────────────── */
function ProductPanel({ p, index, onOpen }: { p: Product; index: number; onOpen: () => void }) {
  return (
    <article
      data-panel
      className="group/panel relative w-full shrink-0 rounded-[28px] glass p-4 md:p-5 lg:grid lg:h-[min(74vh,640px)] lg:w-[min(84vw,1120px)] lg:grid-cols-[1.45fr_1fr] lg:gap-8 lg:p-6"
    >
      {/* Screenshot */}
      <button
        onClick={onOpen}
        aria-label={`Open ${p.name} details`}
        data-cursor
        className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-fg/10 lg:aspect-auto lg:h-full"
      >
        <div data-shot className="absolute inset-y-0 -left-[7%] w-[114%]">
          <Image
            src={p.image}
            alt={`${p.name}: ${p.category} screenshot`}
            fill
            sizes="(max-width: 1024px) 92vw, 62vw"
            className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/panel:scale-[1.04]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/panel:opacity-100" />
        <span className="absolute bottom-4 left-4 flex translate-y-3 items-center gap-2 rounded-full btn-primary px-4 py-2 text-xs font-semibold opacity-0 transition-all duration-500 group-hover/panel:translate-y-0 group-hover/panel:opacity-100">
          View case details <Icon.arrow className="h-3.5 w-3.5" />
        </span>
      </button>

      {/* Copy */}
      <div className="relative flex flex-col pt-6 lg:pt-2">
        <div className="flex items-end gap-4">
          <span aria-hidden className="num-accent font-display text-6xl font-bold leading-[0.85] tracking-tighter lg:text-7xl">
            {pad(index + 1)}
          </span>
          <div className="pb-1">
            <span className="block h-0.5 w-10 rounded-full bg-gradient-to-r from-amber to-tangerine" />
            <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-ocean">{p.category}</p>
          </div>
        </div>
        <h3 className="mt-3 font-display text-4xl font-semibold tracking-tight lg:text-5xl">{p.name}</h3>
        <p className="mt-4 max-w-md leading-relaxed text-soft">{p.short}</p>

        <ul className="mt-6 space-y-2.5">
          {p.features.slice(0, 3).map((f) => (
            <li key={f} className="flex gap-2.5 text-sm text-mute">
              <Icon.check className="mt-0.5 h-4 w-4 shrink-0 text-tangerine" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {p.stack.slice(0, 4).map((s) => (
            <span key={s} className="rounded-lg border border-fg/10 bg-fg/[0.04] px-2.5 py-1 font-mono text-[11px] text-soft">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          <button
            onClick={onOpen}
            className="group flex items-center gap-2 rounded-xl btn-primary px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.04]"
          >
            Case details
            <Icon.arrow className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </button>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl glass px-5 py-3 text-sm font-medium transition-colors hover:text-ocean"
          >
            Visit product
          </a>
          <span className="ml-auto hidden font-mono text-[11px] text-mute xl:block">{p.meta}</span>
        </div>
      </div>
    </article>
  );
}

/* ─────────────────────────────────────────────────────────────
   Horizontal, pinned gallery (desktop) / stacked cards (mobile)
   ───────────────────────────────────────────────────────────── */
function Gallery({ onOpen }: { onOpen: (i: number) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const total = products.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => track.current!.scrollWidth - window.innerWidth;

        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
              if (counter.current) {
                const i = Math.min(total, Math.max(1, Math.round(self.progress * (total + 1))));
                counter.current.textContent = pad(i);
              }
            },
          },
        });

        // Panels sharpen into focus as they reach centre stage
        gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((panel) => {
          gsap.fromTo(
            panel,
            { opacity: 0.35, scale: 0.9, rotateY: -8 },
            {
              opacity: 1,
              scale: 1,
              rotateY: 0,
              ease: "none",
              scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 100%", end: "left 40%", scrub: true },
            },
          );
        });

        // Screenshot parallax inside each frame
        gsap.utils.toArray<HTMLElement>("[data-shot]").forEach((shot) => {
          gsap.fromTo(
            shot,
            { xPercent: 5 },
            {
              xPercent: -5,
              ease: "none",
              scrollTrigger: { trigger: shot.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
      });

      mm.add("(max-width: 1023.98px), (prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray<HTMLElement>("[data-panel], [data-intro]").forEach((el) => {
          gsap.from(el, {
            y: 60,
            opacity: 0,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className="relative lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
      <div
        ref={track}
        className="flex flex-col gap-6 px-[clamp(1.25rem,4vw,2.5rem)] [perspective:1600px] lg:w-max lg:flex-row lg:items-center lg:gap-10 lg:pl-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))] lg:pr-[12vw]"
      >
        {/* Intro panel: the studio */}
        <div data-intro className="w-full shrink-0 lg:w-[min(30vw,420px)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-mute">Product studio</p>
          <h3 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight lg:text-5xl">
            Built at <span className="text-gradient">{studio.name}</span>
          </h3>
          <p className="mt-4 leading-relaxed text-soft">{studio.description}</p>
          <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-fg/10">
            <Image src={studio.image} alt={`${studio.name}: business command center`} fill sizes="(max-width: 1024px) 92vw, 420px" className="object-cover" />
          </div>
          <div className="mt-6 flex items-center gap-4">
            <a
              href={studio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-sm font-medium text-ocean"
            >
              infinitycodeworks.com
              <Icon.arrow className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
            <span className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-mute lg:flex">
              Scroll
              <span className="inline-block h-px w-10 bg-gradient-to-r from-ocean to-tangerine" />
            </span>
          </div>
        </div>

        {products.map((p, i) => (
          <ProductPanel key={p.id} p={p} index={i} onOpen={() => onOpen(i)} />
        ))}

        {/* Outro panel */}
        <div data-intro className="flex w-full shrink-0 flex-col justify-center rounded-[28px] border border-dashed border-fg/15 p-8 lg:h-[min(74vh,640px)] lg:w-[min(32vw,440px)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-mute">Next up</p>
          <h3 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight">
            Your product <span className="text-gradient">could be here.</span>
          </h3>
          <p className="mt-4 text-soft">From POS suites to AI voice agents, let&apos;s scope what you need.</p>
          <button
            onClick={() => scrollToId("contact")}
            className="group mt-8 flex w-fit items-center gap-2 rounded-xl btn-primary px-5 py-3 text-sm font-semibold"
          >
            Start a project
            <Icon.arrow className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </button>
        </div>
      </div>

      {/* Progress HUD (desktop only) */}
      <div className="container-x mt-8 hidden items-center gap-5 lg:flex">
        <span className="font-mono text-xs text-mute">
          <span ref={counter} className="text-fg">01</span> / {pad(total)}
        </span>
        <div className="h-px flex-1 overflow-hidden bg-fg/10">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-ocean via-amber to-tangerine" />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Case-detail modal with prev/next navigation
   ───────────────────────────────────────────────────────────── */
function ProjectModal({ index, onClose, onNav }: { index: number; onClose: () => void; onNav: (dir: 1 | -1) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const p = products[index];
  const closing = useRef(false);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    gsap
      .timeline({ onComplete: onClose })
      .to(sheet.current, { y: 40, opacity: 0, scale: 0.97, duration: 0.35, ease: "power3.in" })
      .to(root.current, { opacity: 0, duration: 0.25 }, "<0.1");
  }, [onClose]);

  // Open animation + scroll lock
  useEffect(() => {
    scrollState.lenis?.stop();
    gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.35 });
    gsap.fromTo(
      sheet.current,
      { y: 60, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "expo.out" },
    );
    return () => {
      scrollState.lenis?.start();
    };
  }, []);

  // Content swap on prev/next
  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
    gsap.fromTo("[data-modal-in]", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "expo.out", stagger: 0.04 });
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, onNav]);

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={`${p.name} details`}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/60 p-0 backdrop-blur-md md:items-center md:p-6"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div
        ref={sheet}
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[28px] border border-fg/10 bg-ink shadow-2xl md:rounded-[28px]"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-fg/10 px-5 py-4 md:px-7">
          <p className="font-mono text-xs text-mute">
            <span className="font-semibold text-tangerine">{pad(index + 1)}</span> / {pad(products.length)} · {p.category}
          </p>
          <div className="flex items-center gap-2">
            <button onClick={() => onNav(-1)} aria-label="Previous project" className="grid h-9 w-9 place-items-center rounded-lg border border-fg/10 transition-colors hover:border-ocean hover:text-ocean">
              <Icon.arrow className="h-4 w-4 -rotate-[135deg]" />
            </button>
            <button onClick={() => onNav(1)} aria-label="Next project" className="grid h-9 w-9 place-items-center rounded-lg border border-fg/10 transition-colors hover:border-ocean hover:text-ocean">
              <Icon.arrow className="h-4 w-4 rotate-45" />
            </button>
            <button onClick={close} aria-label="Close" className="ml-2 grid h-9 w-9 place-items-center rounded-lg bg-fg/[0.06] transition-colors hover:bg-tangerine hover:text-navy">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <div ref={body} data-lenis-prevent className="overflow-y-auto overscroll-contain">
          <div data-modal-in className="relative aspect-[16/9] w-full bg-ink-2">
            <Image key={p.image} src={p.image} alt={`${p.name} screenshot`} fill sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
          </div>

          <div className="grid gap-10 p-6 md:grid-cols-[1.5fr_1fr] md:p-8">
            <div>
              <h3 data-modal-in className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{p.name}</h3>
              <p data-modal-in className="mt-4 leading-relaxed text-soft">{p.description}</p>
              <p data-modal-in className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-mute">Key features</p>
              <ul data-modal-in className="mt-4 grid gap-3 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5 rounded-xl bg-fg/[0.03] p-3 text-sm text-soft ring-1 ring-fg/5">
                    <Icon.check className="mt-0.5 h-4 w-4 shrink-0 text-tangerine" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <aside data-modal-in className="space-y-6">
              <dl className="space-y-5 rounded-2xl glass p-5">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">Built for</dt>
                  <dd className="mt-1.5 text-sm">{p.industry}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">Platforms</dt>
                  <dd className="mt-1.5 text-sm">{p.meta}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">Stack</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span key={s} className="rounded-md bg-ocean/10 px-2 py-1 font-mono text-[11px] text-ocean">{s}</span>
                    ))}
                  </dd>
                </div>
              </dl>
              <div className="space-y-3">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl btn-primary py-3.5 text-sm font-semibold"
                >
                  Visit product page
                  <Icon.arrow className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </a>
                <a
                  href={whatsappLink(`Hi Jamil, I saw ${p.name} on your portfolio and I'd like to discuss a similar project.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 py-3.5 text-sm font-medium text-[#1fae55] transition-colors hover:bg-[#25D366]/10"
                >
                  <Icon.whatsapp className="h-4 w-4" />
                  Discuss on WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   "More builds": editorial index list with filters
   ───────────────────────────────────────────────────────────── */
const FILTERS = ["All", "Web & App", "E-commerce", "POS"] as const;

/* Category art direction for build cards (palette: sky · ocean · navy · amber · orange) */
const TYPE_STYLE: Record<Build["type"], { bg: string; label: string; glyph: (p: { className?: string }) => React.ReactNode }> = {
  "Web & App": {
    bg: "linear-gradient(135deg, #219ebc 0%, #023047 100%)",
    label: "Web & App",
    glyph: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" {...p}><rect x="2.5" y="4" width="14" height="11" rx="2" /><rect x="15" y="8" width="6.5" height="12" rx="1.6" /><path d="M6 19h6" /></svg>,
  },
  "E-commerce": {
    bg: "linear-gradient(135deg, #ffb703 0%, #fb8500 100%)",
    label: "E-commerce",
    glyph: (p) => <Icon.cart {...p} />,
  },
  POS: {
    bg: "linear-gradient(135deg, #8ecae6 0%, #219ebc 100%)",
    label: "POS",
    glyph: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="3" width="16" height="10" rx="2" /><path d="M8 7h8M3 17h18l-1.5 4h-15L3 17ZM12 13v4" /></svg>,
  },
};

function BuildCard({ b, n }: { b: Build; n: number }) {
  const host = b.url.replace(/^https?:\/\//, "").split("/")[0];
  const style = TYPE_STYLE[b.type];

  return (
    <a
      href={b.url}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className="spotlight group flex w-full flex-col overflow-hidden rounded-[26px] glass transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
    >
      {/* Screenshot header in a browser frame, tinted by category */}
      <div className="relative p-3 pb-0" style={{ background: style.bg }}>
        <div className="overflow-hidden rounded-t-xl bg-white shadow-[0_-10px_30px_-12px_rgb(2_48_71/0.5)]">
          <div className="flex items-center gap-1.5 border-b border-black/5 bg-[#f4f7f9] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            <span className="ml-2 truncate rounded-md bg-[#023047]/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-[#023047]/70">
              {host}
            </span>
            <span className="ml-auto grid h-6 w-6 shrink-0 place-items-center rounded-md text-white" style={{ background: style.bg }}>
              {style.glyph({ className: "h-3.5 w-3.5" })}
            </span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-[#f4f7f9]">
            <Image
              src={b.image}
              alt={`${b.name} website screenshot`}
              fill
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
              className={`object-cover object-top ${
                b.tall
                  ? "transition-[object-position] duration-[5s] ease-in-out group-hover:object-bottom"
                  : "transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              }`}
            />
          </div>
        </div>
        <span className="absolute bottom-3 left-6 flex translate-y-1 items-center gap-1.5 rounded-full bg-navy/85 px-2.5 py-1 text-[10px] font-medium text-white opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {b.tall ? "Scrolling live site" : "Live site"}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between">
          <span className="num-accent font-display text-2xl font-bold leading-none">{pad(n)}</span>
          <span className="rounded-full border border-fg/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-soft">
            {style.label}
          </span>
        </div>
        <h4 className="mt-4 font-display text-2xl font-semibold tracking-tight">{b.name}</h4>
        <p className="mt-1 font-mono text-xs text-ocean">{host}</p>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-mute">{b.description}</p>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-fg/10 pt-5">
          <div className="flex flex-wrap gap-1.5">
            {b.stack.slice(0, 2).map((s) => (
              <span key={s} className="rounded-md bg-fg/[0.05] px-2 py-1 font-mono text-[10.5px] text-soft">{s}</span>
            ))}
            <span className="self-center pl-1 text-xs text-mute">{b.region}</span>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-fg/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-tangerine group-hover:text-navy">
            <Icon.arrow className="h-4 w-4" />
          </span>
        </div>
      </div>
    </a>
  );
}

function BuildsIndex() {
  const root = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = builds.filter((b) => filter === "All" || b.type === filter);
  const first = useRef(true);

  useGSAP(
    () => {
      const isFirst = first.current;
      first.current = false;
      gsap.fromTo(
        "[data-row]",
        { opacity: 0, y: isFirst ? 40 : 16 },
        {
          opacity: 1,
          y: 0,
          duration: isFirst ? 1 : 0.6,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: isFirst ? { trigger: "[data-rows]", start: "top 88%", once: true } : undefined,
        },
      );
    },
    { scope: root, dependencies: [filter], revertOnUpdate: false },
  );

  return (
    <div ref={root} className="mt-28 md:mt-36">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p data-reveal className="font-mono text-xs uppercase tracking-[0.35em] text-mute">More builds</p>
          <h3 data-reveal className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-5xl">
            Platforms, apps <span className="text-gradient">&amp; storefronts.</span>
          </h3>
        </div>
        <div data-reveal role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-1 rounded-2xl glass p-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-xl px-4 py-2 text-sm transition-all duration-300 ${
                filter === f ? "btn-primary font-semibold" : "text-mute hover:text-fg"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <ul data-rows className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((b) => (
          <li key={b.name} data-row className="flex">
            <BuildCard b={b} n={builds.indexOf(b) + 1} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────── */
export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const nav = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + products.length) % products.length)),
    [],
  );
  const closeModal = useCallback(() => setOpen(null), []);

  return (
    <section id="projects" className="relative z-10 pt-28 md:pt-40">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Projects"
          title="Products that run"
          accent="real businesses."
          intro="Six software products I've engineered: offline-first, multi-platform, and used daily by pharmacies, retailers, tailors, teams and travellers. Open any one for the full case."
        />
      </div>

      <Gallery onOpen={setOpen} />

      <div className="container-x pb-28 md:pb-40">
        <BuildsIndex />
      </div>

      {/* Portal to <body> so the dialog escapes this section's stacking context (nav is z-50) */}
      {open !== null && createPortal(<ProjectModal index={open} onClose={closeModal} onNav={nav} />, document.body)}
    </section>
  );
}
