"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { about, education, profile } from "@/data/portfolio";
import { Icon, SectionHeading } from "../ui";

export default function About() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Photo: parallax reveal through a clip mask
      gsap.fromTo(
        "[data-photo-mask]",
        { clipPath: "inset(18% 18% 18% 18% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 28px)",
          ease: "none",
          scrollTrigger: { trigger: "[data-photo-mask]", start: "top 90%", end: "top 35%", scrub: true },
        },
      );
      gsap.fromTo(
        "[data-photo-img]",
        { scale: 1.3, yPercent: -6 },
        {
          scale: 1.05,
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: "[data-photo-mask]", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      // Stat counters
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const raw = el.dataset.count!;
        const num = parseInt(raw, 10);
        if (Number.isNaN(num)) return;
        const suffix = raw.replace(String(num), "");
        const obj = { v: 0 };
        gsap.to(obj, {
          v: num,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v) + suffix),
        });
      });
    },
    { scope: root },
  );

  // 3D tilt on the portrait
  const onMove = (e: React.PointerEvent) => {
    const r = card.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(card.current, { rotateY: x * 12, rotateX: -y * 12, duration: 0.6, ease: "power3.out" });
  };
  const onLeave = () => gsap.to(card.current, { rotateX: 0, rotateY: 0, duration: 1, ease: "elastic.out(1,0.5)" });

  return (
    <section id="about" ref={root} className="relative z-10 py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="01"
          label="About"
          title="Engineer by craft,"
          accent="builder by obsession."
        />

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Portrait */}
          <div className="[perspective:1200px]" data-reveal>
            <div
              ref={card}
              onPointerMove={onMove}
              onPointerLeave={onLeave}
              data-cursor
              className="relative mx-auto max-w-md [transform-style:preserve-3d]"
            >
              <div className="absolute -inset-6 rounded-[36px] bg-gradient-to-br from-ocean/40 via-amber/30 to-tangerine/30 opacity-60 blur-3xl" />
              <div data-photo-mask className="relative aspect-[4/5] overflow-hidden rounded-[28px] ring-1 ring-fg/10">
                <div data-photo-img className="absolute inset-0">
                  <Image
                    src={profile.photo}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 440px"
                    className="object-cover object-[50%_22%]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-ocean/15 to-amber/20 mix-blend-overlay" />
                <div className="absolute inset-x-5 bottom-5 [transform:translateZ(40px)]">
                  <p className="font-display text-2xl font-semibold">{profile.name}</p>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-soft/80">{profile.role}</p>
                </div>
              </div>
              <div className="absolute -right-3 top-8 rounded-2xl glass px-4 py-3 [transform:translateZ(70px)] md:-right-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">Stack</p>
                <p className="font-display text-sm font-medium">MERN · MEAN</p>
              </div>
              <div className="absolute -left-3 bottom-28 rounded-2xl glass px-4 py-3 [transform:translateZ(60px)] md:-left-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">Focus</p>
                <p className="font-display text-sm font-medium">Voice AI · VoIP</p>
              </div>
            </div>
          </div>

          {/* Story */}
          <div>
            <div className="space-y-5 text-lg leading-relaxed text-soft/90 md:text-xl">
              {about.paragraphs.map((p, i) => (
                <p key={i} data-reveal className={i === 0 ? "text-fg" : ""}>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-2 gap-3 md:gap-4">
              {about.stats.map((s) => (
                <div key={s.label} data-reveal className="rounded-2xl glass p-5 md:p-6">
                  <p data-count={s.value} className="font-display text-4xl font-semibold text-gradient md:text-5xl">
                    {s.value}
                  </p>
                  <p className="mt-2 text-sm text-mute">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="mt-12">
              <p data-reveal className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-mute">
                <Icon.cap className="h-4 w-4 text-amber" /> Education
              </p>
              {education.map((e) => (
                <div key={e.degree} data-reveal className="spotlight group relative overflow-hidden rounded-2xl glass p-6"
                  onPointerMove={(ev) => {
                    const r = ev.currentTarget.getBoundingClientRect();
                    ev.currentTarget.style.setProperty("--mx", `${ev.clientX - r.left}px`);
                    ev.currentTarget.style.setProperty("--my", `${ev.clientY - r.top}px`);
                  }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-medium">{e.degree}</h3>
                    <span className="font-mono text-xs text-ocean">{e.period}</span>
                  </div>
                  <p className="mt-1 text-soft">{e.institution}</p>
                  <p className="mt-3 text-sm text-mute">{e.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
