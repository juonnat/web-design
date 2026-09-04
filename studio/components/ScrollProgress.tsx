"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * A hairline at the very top of the viewport that fills as you scroll the
 * whole page — the same "this fills in" motif as the intro's progress bar
 * and the how-it-works timeline, now running for the page itself.
 *
 * No JSX branches on `reduceMotion` here (both paths render the exact
 * same <motion.div>, only the motion VALUE feeding it differs) — the
 * class of hydration bug that hit RevealSection and DrawLine doesn't
 * apply to this shape of component, but the reduced-motion behavior
 * still matters: a spring's overshoot is itself motion, so reduced-motion
 * visitors get the raw scroll fraction directly, no bounce.
 */
export default function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothed = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.2 });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-glow"
      style={{ scaleX: reduceMotion ? scrollYProgress : smoothed }}
    />
  );
}
