"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&";

/**
 * Renders `text` as-is — the real, final string, always, on server and on
 * the client's first paint. A post-mount effect then temporarily
 * overwrites it with resolving glyphs before settling back to the real
 * value, the same imperative-textContent technique the intro's own
 * counter uses. That ordering is what keeps this hydration-safe: nothing
 * about the FIRST render depends on `reduceMotion` or any browser API —
 * only what happens a beat later does.
 *
 * Reserved for the small mono eyebrow labels (Work, Process, Pricing…) —
 * text that already reads as a system readout, not the display
 * headlines, which stay put as the page's actual weight.
 */
export default function ScrambleText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const el = ref.current;
    if (!el) return;

    const duration = 500;
    const start = performance.now();
    let raf = 0;

    function tick(now: number) {
      const t = Math.min(1, (now - start) / duration);
      const revealCount = Math.floor(t * text.length);
      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === " ") {
          out += " ";
        } else if (i < revealCount) {
          out += ch;
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      if (el) el.textContent = out;
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else if (el) {
        el.textContent = text;
      }
    }
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [text, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
