"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { profile } from "@/data/portfolio";
import { scrollToId } from "@/lib/scroll-state";
import { Icon } from "../ui";

function Magnetic({ children }: { children: React.ReactNode }) {
  const el = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={el}
      className="inline-block"
      onPointerMove={(e) => {
        const r = el.current!.getBoundingClientRect();
        gsap.to(el.current, {
          x: (e.clientX - r.left - r.width / 2) * 0.35,
          y: (e.clientY - r.top - r.height / 2) * 0.35,
          duration: 0.5,
          ease: "power3.out",
        });
      }}
      onPointerLeave={() => gsap.to(el.current, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1,0.4)" })}
    >
      {children}
    </div>
  );
}

const SERVICES = ["AI Voice Agent", "Web App", "Mobile App", "POS / Business Suite", "VoIP / Dialer", "E-commerce Store"];

const waLink = (text: string) => `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;

const channels = [
  { label: "WhatsApp", handle: profile.phoneDisplay, href: waLink("Hi Jamil, I found you through your portfolio."), Glyph: Icon.whatsapp },
  { label: "LinkedIn", handle: "in/jamil-malik", href: profile.socials.linkedin, Glyph: Icon.linkedin },
  { label: "GitHub", handle: "@jamilmalik1000", href: profile.socials.github, Glyph: Icon.github },
];

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: "", message: "" });
  const [services, setServices] = useState<string[]>([]);
  const [error, setError] = useState(false);

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-big] > span > span",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-big]", start: "top 85%", once: true },
        },
      );
    },
    { scope: root },
  );

  const compose = () => {
    const lines = [`Hi Jamil, I'm ${form.name.trim() || "reaching out from your portfolio"}.`];
    if (services.length) lines.push(`Interested in: ${services.join(", ")}`);
    if (form.message.trim()) lines.push("", form.message.trim());
    return lines.join("\n");
  };

  const toggle = (s: string) => setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError(true);
      return;
    }
    setError(false);
    window.open(waLink(compose()), "_blank", "noopener,noreferrer");
  };

  const sendEmail = () => {
    const subject = encodeURIComponent(`Project inquiry from ${form.name || "your portfolio"}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(compose())}`;
  };

  const field =
    "mt-2 w-full border-b border-fg/15 bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-fg/25 focus:border-ocean";

  return (
    <section id="contact" ref={root} className="relative z-10 overflow-hidden pt-28 pb-10 md:pt-40">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(ellipse_at_50%_100%,rgb(var(--ocean-rgb)/0.22),transparent_65%)]" />
      <div className="container-x relative">
        <p data-reveal className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.35em] text-mute">
          <span className="text-ocean">05</span>
          <span className="h-px w-10 bg-gradient-to-r from-ocean to-transparent" />
          Contact
        </p>
        <h2 data-big className="font-display text-[clamp(3rem,10vw,9rem)] font-semibold leading-[0.9] tracking-[-0.04em]">
          <span className="block overflow-hidden"><span className="block">Let&apos;s build</span></span>
          <span className="block overflow-hidden"><span className="block text-gradient">something that</span></span>
          <span className="block overflow-hidden"><span className="block text-outline">talks back.</span></span>
        </h2>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div data-reveal className="space-y-5">
            <p className="max-w-md text-lg leading-relaxed text-soft">
              Have a product to build, a store to launch, or calls you want an AI to answer? Send me a message on WhatsApp and I&apos;ll get back to you quickly.
            </p>
            <div className="grid gap-3">
              {channels.map(({ label, handle, href, Glyph }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl glass p-4 transition-transform duration-500 hover:translate-x-1"
                >
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-xl ring-1 ring-fg/10 ${
                      label === "WhatsApp" ? "bg-[#25D366] text-white" : "bg-gradient-to-br from-ocean/25 to-amber/20"
                    }`}
                  >
                    <Glyph className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-medium">{label}</span>
                    <span className="block font-mono text-xs text-mute">{handle}</span>
                  </span>
                  <Icon.arrow className="h-4 w-4 text-mute transition-all group-hover:rotate-45 group-hover:text-fg" />
                </a>
              ))}
            </div>
            <div className="hidden pt-6 lg:block">
              <Magnetic>
                <button
                  onClick={() => document.getElementById("contact-name")?.focus()}
                  className="group relative grid h-40 w-40 place-items-center rounded-full btn-primary text-center text-sm font-semibold"
                >
                  <span className="relative">
                    Start a<br />project
                    <Icon.arrow className="mx-auto mt-2 h-5 w-5 transition-transform group-hover:rotate-45" />
                  </span>
                </button>
              </Magnetic>
            </div>
          </div>

          {/* WhatsApp form */}
          <form data-reveal onSubmit={sendWhatsApp} noValidate className="rounded-3xl glass p-6 md:p-8">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-mute">New message</p>
              <span className="flex items-center gap-2 rounded-full bg-[#25D366]/10 px-3 py-1 text-xs font-medium text-[#1fae55] ring-1 ring-[#25D366]/30">
                <Icon.whatsapp className="h-3.5 w-3.5" /> Replies on WhatsApp
              </span>
            </div>

            <label className="mt-6 block">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-mute">Your name</span>
              <input
                id="contact-name"
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={field}
                placeholder="Ayesha Khan"
                aria-invalid={error && !form.name.trim()}
              />
            </label>

            <fieldset className="mt-8">
              <legend className="font-mono text-[11px] uppercase tracking-[0.25em] text-mute">I need help with</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {SERVICES.map((s) => {
                  const on = services.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(s)}
                      className={`rounded-full border px-3.5 py-2 text-sm transition-all duration-300 ${
                        on ? "border-transparent btn-primary font-semibold" : "border-fg/15 text-soft hover:border-ocean hover:text-fg"
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="mt-8 block">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-mute">Project details</span>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} resize-none`}
                placeholder="I need a voice bot that books appointments for my clinic…"
                aria-invalid={error && !form.message.trim()}
              />
            </label>

            {error && (
              <p role="alert" className="mt-4 text-sm text-tangerine">
                Please add your name and a few words about the project.
              </p>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="group flex flex-1 items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] py-4 font-semibold text-[#053b1c] shadow-[0_12px_40px_-12px_rgba(37,211,102,0.7)] transition-transform hover:scale-[1.02]"
              >
                <Icon.whatsapp className="h-5 w-5" />
                Send on WhatsApp
              </button>
              {profile.email && (
                <button
                  type="button"
                  onClick={sendEmail}
                  className="flex items-center justify-center gap-2 rounded-2xl glass px-6 py-4 font-medium"
                >
                  <Icon.mail className="h-4 w-4" /> Email
                </button>
              )}
            </div>
            <p className="mt-4 text-center text-xs text-mute">
              Opens WhatsApp with your message ready to send to {profile.phoneDisplay}.
            </p>
          </form>
        </div>

        <footer className="mt-28 flex flex-col items-center justify-between gap-4 border-t border-fg/5 pt-8 text-sm text-mute md:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. Crafted with Next.js, Three.js &amp; GSAP.</p>
          <button onClick={() => scrollToId("home")} className="group flex items-center gap-2 transition-colors hover:text-fg">
            Back to top
            <Icon.arrow className="h-4 w-4 -rotate-45 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </footer>
      </div>
    </section>
  );
}
