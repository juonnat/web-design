"use client";

import { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Bakes", href: "#bakes", delay: 100 },
  { label: "Our Starter", href: "#starter", delay: 150 },
  { label: "Find Us", href: "#find-us", delay: 200 },
  { label: "Order", href: "#order", delay: 250 },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-50">
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 md:px-12 md:py-6">
        <a
          href="#top"
          className="animate-blur-fade-up font-display text-xl italic tracking-tight text-white md:text-2xl"
          style={{ animationDelay: "0ms" }}
        >
          Knead
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="animate-blur-fade-up text-sm text-white/70 transition-colors hover:text-white"
              style={{ animationDelay: `${link.delay}ms` }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#order"
            className="liquid-glass animate-blur-fade-up inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm text-white md:px-6"
            style={{ animationDelay: "300ms" }}
          >
            <ShoppingBag size={16} aria-hidden />
            Order Ahead
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle menu"
            className="liquid-glass animate-blur-fade-up relative flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
            style={{ animationDelay: "300ms" }}
          >
            <Menu
              size={18}
              aria-hidden
              className={`absolute transition-all duration-500 ${
                open ? "rotate-180 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <X
              size={18}
              aria-hidden
              className={`absolute transition-all duration-500 ${
                open ? "rotate-0 scale-100 opacity-100" : "-rotate-180 scale-50 opacity-0"
              }`}
            />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-0 top-[72px] z-40 flex flex-col bg-[#0d0a07]/95 px-4 py-2 backdrop-blur-lg sm:px-6"
        >
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="animate-slide-in border-b border-white/10 py-3 text-sm text-white/80 last:border-b-0"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
