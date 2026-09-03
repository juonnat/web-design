"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-concrete bg-white/95 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between md:h-20" style={{ paddingInline: "var(--pad)" }}>
        <Link href="/" className="voice-label text-[13px] text-navy">
          ClearView
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="voice-label text-[12px] text-navy/70 transition-colors duration-200 hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+16105550142"
            className="voice-label inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 py-2.5 text-[12px] text-white transition-transform duration-300 ease-[var(--ease-mass)] active:scale-[0.98]"
          >
            (610) 555-0142
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center md:hidden"
        >
          <span className="relative block h-4 w-6">
            <span
              className={`absolute left-0 top-0 h-[2px] w-6 bg-navy transition-transform duration-300 ease-[var(--ease-mass)] ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`absolute left-0 bottom-0 h-[2px] w-6 bg-navy transition-transform duration-300 ease-[var(--ease-mass)] ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-concrete bg-white md:hidden" style={{ paddingInline: "var(--pad)" }}>
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="voice-label border-b border-concrete py-5 text-[13px] text-navy"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+16105550142"
            onClick={() => setOpen(false)}
            className="voice-label py-5 text-[13px] text-spray"
          >
            Call (610) 555-0142
          </a>
        </nav>
      )}
    </header>
  );
}
