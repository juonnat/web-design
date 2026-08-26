"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";

/**
 * Inertial smooth scroll — things settle rather than snap. Skipped under
 * prefers-reduced-motion, where native scroll is already the right call.
 * Lenis drives the real window scroll position via requestAnimationFrame
 * rather than a virtual/transform-based scroll container, so it stays
 * compatible with the hero's native-scroll-position math and the sticky
 * pin it relies on.
 */
export default function SmoothScroll() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.3,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });

    let frame: number;
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return null;
}
