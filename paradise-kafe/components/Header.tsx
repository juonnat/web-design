"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Visit", href: "/visit" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur">
      <div className="section flex items-center justify-between gap-4 py-4">
        <Link href="/" className="voice-heading shrink-0 text-xl leading-none text-ink sm:text-2xl">
          Paradise <span className="text-terracotta">Kafe</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`voice-label text-xs transition-colors hover:text-forest ${
                  active ? "border-b border-dashed border-forest text-forest" : "text-mute"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={BUSINESS.phone.href}
            className="voice-label hidden items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs text-ink transition-colors hover:border-forest hover:text-forest sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden />
            {BUSINESS.phone.display}
          </a>
          <a
            href={BUSINESS.phone.href}
            title="Online ordering coming soon — call ahead for now"
            className="voice-label inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-xs text-on-forest transition-transform hover:scale-[1.03] active:scale-[0.97] sm:px-5"
          >
            Order Ahead
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="inline-flex items-center justify-center rounded-full border border-line p-2.5 text-ink md:hidden"
          >
            {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="section flex flex-col gap-1 border-t border-line pb-4 pt-2 md:hidden">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`voice-label rounded-xl px-3 py-3 text-sm ${
                  active ? "bg-surface text-forest" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
