"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { experience } from "@/data/portfolio";
import { Icon, Rich, SectionHeading } from "../ui";

export default function Timeline() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // The beam draws itself as you scroll through the section
      gsap.fromTo(
        "[data-beam]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-track]", start: "top 70%", end: "bottom 60%", scrub: true },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-node]").forEach((node) => {
        gsap.fromTo(
          node,
          { scale: 0.4, boxShadow: "0 0 0 0 rgba(33,158,188,0)" },
          {
            scale: 1,
            boxShadow: "0 0 0 6px rgba(33,158,188,0.18), 0 0 30px rgba(251,133,0,0.7)",
            duration: 0.6,
            ease: "back.out(3)",
            scrollTrigger: { trigger: node, start: "top 65%", toggleActions: "play none none reverse" },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section id="experience" ref={root} className="relative z-10 py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Experience"
          title="Where I've been"
          accent="shipping."
          intro="Four tracks that run in parallel: voice automation, product engineering, telephony, and client delivery."
        />

        <div data-track className="relative">
          {/* rail */}
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-fg/10 md:left-1/2" />
          <div
            data-beam
            className="absolute left-[11px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-ocean via-amber to-tangerine md:left-1/2"
          />

          <ol className="space-y-14 md:space-y-24">
            {experience.map((item, i) => {
              const right = i % 2 === 1;
              return (
                <li key={item.title} className="relative grid md:grid-cols-2 md:gap-16">
                  <span
                    data-node
                    className="absolute left-0 top-2 h-[23px] w-[23px] rounded-full border border-ocean/60 bg-ink md:left-1/2 md:-ml-[11.5px]"
                  >
                    <span className="absolute inset-[6px] rounded-full bg-gradient-to-br from-ocean to-amber" />
                  </span>

                  <div className={`pl-12 md:pl-0 ${right ? "md:col-start-2" : "md:text-right"}`}>
                    <p data-reveal>
                      <span className="inline-block rounded-full bg-ocean/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-ocean ring-1 ring-ocean/30">
                        {item.period}
                      </span>
                    </p>
                    <h3 data-reveal className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">{item.title}</h3>
                    <p data-reveal className="mt-1.5 font-medium text-soft">{item.org}</p>
                  </div>

                  <div
                    data-reveal
                    className={`mt-6 pl-12 md:mt-0 md:pl-0 ${right ? "md:col-start-1 md:row-start-1" : ""}`}
                  >
                    <div className="rounded-3xl glass p-6 md:p-7">
                      <p className="text-[1.05rem] leading-relaxed text-soft">
                        <Rich text={item.summary} />
                      </p>
                      <ul className="mt-5 space-y-2.5">
                        {item.points.map((p) => (
                          <li key={p} className="flex gap-3 text-[0.95rem] leading-relaxed text-soft">
                            <Icon.check className="mt-1 h-4 w-4 shrink-0 text-tangerine" />
                            <span>
                              <Rich text={p} />
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.tags.map((t) => (
                          <span key={t} className="rounded-lg bg-fg/[0.05] px-2.5 py-1 font-mono text-[11px] text-soft">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
