"use client";

import { useEffect, useState } from "react";
import { nav, profile } from "@/data/portfolio";
import { scrollState, scrollToId } from "@/lib/scroll-state";
import { setTheme, useTheme } from "@/lib/theme";

function ThemeToggle() {
  const theme = useTheme();
  const light = theme === "light";
  return (
    <button
      onClick={() => setTheme(light ? "dark" : "light")}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      title={light ? "Dark mode" : "Light mode"}
      className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl glass text-fg transition-transform hover:scale-[1.06]"
    >
      {/* Sun */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        className={`absolute h-[18px] w-[18px] text-amber transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          light ? "translate-y-0 rotate-0 opacity-100" : "translate-y-6 rotate-90 opacity-0"
        }`}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      {/* Moon */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`absolute h-[18px] w-[18px] text-aqua transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          light ? "-translate-y-6 -rotate-90 opacity-0" : "translate-y-0 rotate-0 opacity-100"
        }`}
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
    </button>
  );
}

export default function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (open) scrollState.lenis?.stop();
    else scrollState.lenis?.start();
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        aria-label="Primary"
        className={`nav-surface flex w-full max-w-5xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 md:px-5 ${
          scrolled ? "is-scrolled" : ""
        }`}
      >
        <button onClick={() => go("home")} className="group flex items-center gap-2.5" aria-label="Back to top">
          <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#219ebc] to-[#023047] font-display text-sm font-bold text-[#eef7fb]">
            <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-ocean to-amber opacity-0 blur-md transition-opacity group-hover:opacity-70" />
            <span className="relative">JM</span>
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-wide sm:block">{profile.name}</span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <button
                onClick={() => go(n.id)}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active === n.id ? "text-ocean" : "text-soft hover:text-fg"
                }`}
              >
                {active === n.id && (
                  <span className="absolute inset-0 rounded-lg bg-ocean/12 ring-1 ring-ocean/30" />
                )}
                <span className="relative">{n.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => go("contact")}
            className="hidden rounded-xl btn-primary px-4 py-2 text-sm font-semibold transition-transform hover:scale-[1.04] md:block"
          >
            Hire me
          </button>
          <button
          className="relative h-10 w-10 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`absolute left-2 right-2 h-px bg-fg transition-all duration-300 ${open ? "top-1/2 rotate-45" : "top-[14px]"}`} />
          <span className={`absolute left-2 right-2 h-px bg-fg transition-all duration-300 ${open ? "top-1/2 -rotate-45" : "top-[24px]"}`} />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 -z-10 flex flex-col justify-center bg-ink/95 px-8 backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="space-y-2">
          {nav.map((n, i) => (
            <li
              key={n.id}
              className="overflow-hidden"
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
            >
              <button
                onClick={() => go(n.id)}
                className={`flex items-baseline gap-4 font-display text-5xl font-semibold transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "translate-y-0" : "translate-y-full"
                } ${active === n.id ? "text-gradient" : "text-fg"}`}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
              >
                <span className="font-mono text-xs text-mute">0{i + 1}</span>
                {n.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
