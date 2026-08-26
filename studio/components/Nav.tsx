"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site-config";

const links = [
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 8);
        ticking = false;
      });
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ease-out ${
        scrolled ? "border-b border-ash bg-void/80 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="flex h-12 items-center justify-between px-[var(--pad)] md:h-14">
        {/* Wordmark and nav share one left-aligned group instead of
            floating apart across the bar — a wide centered gap between
            them was the generic-template tell. */}
        <div className="flex items-center gap-8 md:gap-10">
          <a href="#top" className="font-mono text-[12px] uppercase tracking-[0.14em] text-paper">
            Julian Hamoui
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-fog transition-colors duration-300 hover:text-glow"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Phone reads as a deliberate action, not text parked in the
            corner — bordered pill, matching the button chrome used
            elsewhere on the page rather than a bare link. */}
        <a
          href={SITE.phoneHref}
          className="rounded-full border border-ash bg-room/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-fog transition-[color,border-color,background-color] duration-300 hover:border-glow hover:bg-room hover:text-glow md:hidden"
        >
          Call
        </a>
        <a
          href={SITE.phoneHref}
          className="hidden rounded-full border border-ash bg-room/60 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-fog transition-[color,border-color,background-color] duration-300 hover:border-glow hover:bg-room hover:text-glow md:block"
        >
          {SITE.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
