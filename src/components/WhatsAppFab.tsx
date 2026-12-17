"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { Icon } from "./ui";

/** Floating WhatsApp button: appears once the hero is scrolled past. */
export default function WhatsAppFab() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent("Hi Jamil, I found you through your portfolio.")}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${profile.phoneDisplay})`}
      className={`group fixed bottom-5 right-5 z-[70] flex items-center gap-3 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:bottom-8 md:right-8 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
    >
      <span className="hidden translate-x-2 rounded-xl glass px-3 py-2 text-sm font-medium opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        Chat on WhatsApp
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_-8px_rgba(37,211,102,0.8)] transition-transform duration-500 group-hover:scale-110">
        <span className="absolute inset-0 rounded-full bg-[#25D366]" style={{ animation: "pulse-ring 2.4s ease-out infinite" }} />
        <Icon.whatsapp className="relative h-7 w-7" />
      </span>
    </a>
  );
}
