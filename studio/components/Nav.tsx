"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SITE } from "@/lib/site-config";

// Section links carry the leading "/" so they still work from a page that
// isn't the homepage (e.g. /pay) — clicking "Pricing" from there navigates
// to the homepage and lands on that section, rather than trying to scroll
// to an id that doesn't exist on the current page and doing nothing.
const links = [
  { id: "work", href: "/#work", label: "Work" },
  { id: "process", href: "/#process", label: "Process" },
  { id: "pricing", href: "/#pricing", label: "Pricing" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

const SECTION_IDS = links.map((l) => l.id);

/**
 * Which section is "current" while scrolling — the section whose top edge
 * has most recently crossed a band near the vertical center of the
 * viewport. IntersectionObserver rather than a scroll listener, same
 * reasoning as RevealSection elsewhere on this page: cheaper, and the
 * browser handles the throttling instead of us.
 */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        const topmost = visible.reduce((a, b) => (a.boundingClientRect.top <= b.boundingClientRect.top ? a : b));
        setActive(topmost.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const reduceMotion = useReducedMotion();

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
          <a href="/" className="font-mono text-[12px] uppercase tracking-[0.14em] text-paper">
            Ju Ju
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative pb-1 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-300 hover:text-glow ${
                    isActive ? "text-paper" : "text-fog"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute inset-x-0 -bottom-0 h-px bg-glow"
                      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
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
