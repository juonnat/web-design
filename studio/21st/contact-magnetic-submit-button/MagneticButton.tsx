"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * The child drifts toward the cursor within a small radius, then settles
 * back with mass. Reserved for the one button that actually converts on
 * this page — the contact form's submit — not scattered across every
 * button on the site.
 *
 * Two separate elements, deliberately: the outer div measures and never
 * moves, the inner motion.div is what actually drifts. Measuring
 * getBoundingClientRect() on the same element you're animating reads its
 * already-shifted position on every subsequent mousemove, which makes the
 * offset compound against a moving target and the button overshoot or
 * oscillate on fast mouse movement instead of tracking smoothly.
 */
export default function MagneticButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion();

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * 0.25, y: y * 0.25 });
  }

  function handleLeave() {
    setOffset({ x: 0, y: 0 });
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      <motion.div
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.6 }}
        className="inline-block"
      >
        {children}
      </motion.div>
    </div>
  );
}
