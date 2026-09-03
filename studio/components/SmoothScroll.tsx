"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import { onIntroComplete } from "@/lib/intro-state";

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

    // Held until the intro releases the page — Lenis owns the wheel while
    // it is running, so starting it under the overlay would let a scroll
    // through behind the loader. Fires immediately if the intro is
    // already done (or was never shown).
    let lenis: Lenis | null = null;
    let frame = 0;

    const unsubscribe = onIntroComplete(() => {
      lenis = start();
    });

    function start() {
      const instance = new Lenis({
        duration: 1.3,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
      });

      function raf(time: number) {
        instance.raf(time);
        frame = requestAnimationFrame(raf);
      }
      frame = requestAnimationFrame(raf);
      return instance;
    }

    return () => {
      unsubscribe();
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, [reducedMotion]);

  return null;
}
