"use client";

import { marqueeRows, skillGroups, type TechChip } from "@/data/portfolio";
import { brandColor, brandIcons, type BrandKey } from "@/lib/tech-icons";
import { Icon, SectionHeading } from "../ui";

function setSpot(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/* Custom glyphs for skills without a brand logo */
const glyph = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", viewBox: "0 0 24 24" } as const;
const customIcons: Record<string, { color: string; svg: React.ReactNode }> = {
  voice: { color: "var(--tangerine)", svg: <svg {...glyph}><path d="M3 12h1M7 8v8M11 5v14M15 8v8M19 10.5v3M22 12h-1" /></svg> },
  headset: { color: "var(--ocean)", svg: <svg {...glyph}><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /><path d="M19 20a4 4 0 0 1-4 2h-2" /></svg> },
  switch: { color: "var(--amber)", svg: <svg {...glyph}><circle cx="5" cy="6" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="19" cy="12" r="2" /><path d="M7 6c5 0 5 6 10 6M7 18c5 0 5-6 10-6" /></svg> },
  crm: { color: "var(--aqua)", svg: <svg {...glyph}><path d="M5 4h3l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2L14 12.5l4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 3 6a2 2 0 0 1 2-2Z" /><path d="M15 3h6M15 7h4" /></svg> },
};

function Chip({ t }: { t: TechChip }) {
  const brand = brandIcons[t.icon as BrandKey];
  const custom = customIcons[t.icon];
  const color = brand ? brandColor(brand.hex) ?? "var(--fg)" : custom?.color ?? "var(--fg)";

  // Solid surface (no backdrop-filter): dozens of blurred layers in constant motion would hurt FPS
  return (
    <div
      className="group/chip flex shrink-0 items-center gap-3.5 rounded-2xl border border-fg/10 bg-ink-2/80 light:bg-white/90 py-3 pl-3 pr-6 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.5)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-ocean/50"
      style={{ ["--chip" as string]: color }}
    >
      <span
        className="chip-icon grid h-11 w-11 place-items-center rounded-xl transition-transform duration-500 group-hover/chip:scale-110 group-hover/chip:rotate-[-6deg]"
        style={{
          background: "color-mix(in oklab, var(--chip) 14%, transparent)",
          boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--chip) 30%, transparent)",
        }}
      >
        {brand ? (
          <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden>
            <path d={brand.path} />
          </svg>
        ) : (
          <span className="block h-[22px] w-[22px]" aria-hidden>{custom?.svg}</span>
        )}
      </span>
      <span className="leading-tight">
        <span className="block whitespace-nowrap font-display text-[17px] font-semibold tracking-tight">{t.name}</span>
        <span className="block whitespace-nowrap font-mono text-[10.5px] uppercase tracking-[0.18em] text-mute">{t.note}</span>
      </span>
    </div>
  );
}

function Marquee({ items, reverse = false, speed }: { items: TechChip[]; reverse?: boolean; speed: number }) {
  // Content doubled so the -50% loop is seamless
  const loop = [...items, ...items];
  return (
    <div className="group/marquee relative flex overflow-hidden py-2.5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div
        className={`marquee-track flex shrink-0 gap-3.5 pr-3.5 group-hover/marquee:[animation-play-state:paused] ${reverse ? "reverse" : ""}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {loop.map((t, i) => (
          <Chip key={`${t.name}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="Skills"
          title="A full-spectrum toolkit,"
          accent="from pixels to phone lines."
          intro="I work across the whole product surface: interfaces, APIs and data, mobile and desktop shells, voice infrastructure, storefronts, and the servers they run on."
        />
      </div>

      <div data-reveal className="relative mb-16 md:mb-24">
        <div className="container-x mb-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.3em] text-mute">
          <span className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-tangerine" />
            Tools I ship with
          </span>
          <span className="hidden sm:block">Hover to pause</span>
        </div>
        <Marquee items={marqueeRows[0]} speed={55} />
        <Marquee items={marqueeRows[1]} speed={65} reverse />
      </div>

      <div className="container-x">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Glyph = Icon[g.icon];
            return (
              <article
                key={g.title}
                data-reveal
                onPointerMove={setSpot}
                className="spotlight group rounded-3xl glass p-7 transition-transform duration-500 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-ocean/20 to-amber/25 ring-1 ring-fg/10 transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110">
                    <Glyph className="h-5 w-5 text-aqua" />
                  </div>
                  <span className="font-mono text-xs text-mute">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium">{g.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{g.blurb}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-fg/10 bg-fg/[0.03] px-3 py-1.5 text-xs text-soft transition-colors duration-300 hover:border-ocean/60 hover:bg-ocean/10 hover:text-fg"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
