"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * A hairline that draws itself in left-to-right once scrolled into view —
 * the same rule/rule-fill idiom the intro's own progress bar uses,
 * borrowed here for the how-it-works timeline so the two "this fills in"
 * moments on the site read as one motif, not two unrelated animations.
 *
 * Mirrors RevealSection's own ready/visible/wasReadyRef structure exactly
 * — see the comment there for why: reading `reduceMotion` directly in the
 * render body to pick between two different JSX shapes caused a real
 * hydration error for reduced-motion visitors (that preference can be
 * known client-side before hydration finishes, but the server never
 * knows it), and naively fixing that by keeping one shape without the
 * `wasReadyRef` guard replaces it with a visible flash of the fill
 * animating OUT before the real scroll-triggered reveal animates it back
 * IN. Same problem, same fix, same component shape.
 */
export default function DrawLine({ delay = 0, className = "" }: { delay?: number; className?: string }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const wasReadyRef = useRef(false);

  useEffect(() => {
    wasReadyRef.current = ready;
  }, [ready]);

  useEffect(() => {
    if (reduceMotion) {
      setReady(true);
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) {
      setReady(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setReady(true);
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }

    setReady(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const scaleX = !ready || visible ? 1 : 0;
  const isFirstReadyFrame = ready && !wasReadyRef.current;

  return (
    <span ref={ref} className={`relative block h-px overflow-hidden bg-ash ${className}`} aria-hidden>
      <motion.span
        className="absolute inset-0 origin-left bg-glow"
        animate={{ scaleX }}
        transition={isFirstReadyFrame ? { duration: 0 } : { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      />
    </span>
  );
}
