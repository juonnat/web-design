"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { businessModel } from "@/config/business-model";
import Button from "@/components/Button";
import { hasRealPhone, telHref } from "@/lib/phone";

// No /artists entry: the studio has not published a roster, and a nav
// link to a page we cannot honestly fill is worse than no link at all.
// Add one back here the moment the client supplies real artist names.
const links = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/book", label: "Book" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-shadow/85 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-[var(--pad)] md:h-20">
        <Link href="/" className="voice-label min-w-0 truncate text-label text-cream">
          {businessModel.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`voice-label relative pb-2 text-label transition-colors duration-300 ${
                  active ? "text-cream" : "text-cream/70 hover:text-cream"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 border-t border-cream" />
                )}
              </Link>
            );
          })}
        </nav>

        {hasRealPhone(businessModel.phone) && (
          <div className="hidden md:block">
            <Button href={telHref(businessModel.phone)} variant="outline" className="!py-2.5">
              {businessModel.phone}
            </Button>
          </div>
        )}

        {/* 12px `text-label` with line-height 1 gives a ~12px content box,
            so the hit area is set explicitly: min-h-11 matches the 44px
            floor Button.tsx uses, and the negative margin keeps the glyph
            optically flush with the page inset. WCAG 2.2 SC 2.5.8. */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="voice-label -mr-3 flex min-h-11 shrink-0 items-center px-3 text-label text-cream md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Primary"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-shadow md:hidden"
          >
            <div className="flex flex-col gap-1 px-[var(--pad)] py-4">
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`voice-label px-3 py-3.5 text-label ${active ? "text-cream" : "text-cream/70"}`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
