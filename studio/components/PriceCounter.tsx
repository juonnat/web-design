"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useMotionValue, useReducedMotion } from "framer-motion";

function formatUSD(n: number) {
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

/**
 * Counts up from $0 to its target once the price enters view — a small,
 * legitimate bit of ceremony for the number a visitor is actually here to
 * read, not decoration layered on for its own sake. Fires once (useInView
 * with `once: true`), so re-scrolling past a card never re-triggers it.
 *
 * Reduced motion shows the final value immediately — same information,
 * no animation, consistent with how the rest of this page handles it.
 */
export default function PriceCounter({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();
  const value = useMotionValue(0);

  useEffect(() => {
    if (!inView || !ref.current) return;

    if (reduceMotion) {
      ref.current.textContent = formatUSD(to);
      return;
    }

    ref.current.textContent = formatUSD(0);
    const controls = animate(value, to, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = formatUSD(v);
      },
    });
    return () => controls.stop();
  }, [inView, to, reduceMotion, value]);

  // Always the same literal text on server and on the client's first
  // render — branching this on `reduceMotion` caused a hydration mismatch,
  // since that preference can already be known client-side before
  // hydration finishes but is never known on the server. The effect above
  // is what actually sets the real value (0→to, or straight to `to` under
  // reduced motion), imperatively, strictly after mount.
  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {formatUSD(0)}
    </span>
  );
}
