"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { onIntroComplete } from "@/lib/intro-state";

const STORAGE_KEY = "juju-cookie-consent";

/**
 * A simple accept/decline bar, not a full-screen gate — nothing on this
 * site is blocked behind a choice here, so there's no reason to hold the
 * page hostage the way the intro does.
 *
 * Held until the intro releases the page, same reasoning as SmoothScroll:
 * appearing underneath a still-locked overlay reads as broken chrome
 * rather than a considered second beat.
 */
export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.localStorage.getItem(STORAGE_KEY)) return;

    const unsubscribe = onIntroComplete(() => setVisible(true));
    return unsubscribe;
  }, []);

  function respond(choice: "accepted" | "declined") {
    window.localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <motion.div
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ash bg-room/95 backdrop-blur-md"
      initial={reduceMotion ? false : { y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex flex-col gap-4 px-[var(--pad)] py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-[13px] leading-relaxed text-fog">
          This site uses a small number of essential cookies to run properly, and to remember the choice you make
          here. Nothing else is tracked.
        </p>
        <div className="flex shrink-0 items-center gap-5">
          <button
            type="button"
            onClick={() => respond("declined")}
            className="font-mono text-[12px] uppercase tracking-[0.1em] text-fog transition-colors duration-300 hover:text-paper"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => respond("accepted")}
            className="w-fit rounded-md border border-ash bg-void px-6 py-2.5 font-mono text-[12px] uppercase tracking-[0.1em] text-fog transition-[color,border-color,box-shadow] duration-500 ease-out hover:border-glow hover:text-paper hover:shadow-[0_0_32px_-4px_var(--color-glow-bloom)]"
          >
            Accept
          </button>
        </div>
      </div>
    </motion.div>
  );
}
