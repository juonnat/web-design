"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * A magnetic wrapper: the child drifts toward the cursor within a small
 * radius, then settles back with mass — reserved for the two buttons that
 * actually drive a lead (the hero CTA and the contact-form submit), not
 * scattered across every button on the page. Mouse-only by nature (no
 * mousemove on touch), so mobile tap targets are unaffected. Reduced-motion
 * users get a plain static button — no drift, no spring.
 *
 * The mouse-tracking div and the animated div are deliberately two
 * separate elements. Measuring getBoundingClientRect() on the same
 * element you're animating reads its already-shifted position on every
 * subsequent mousemove, not its stable layout position — the offset then
 * compounds against a moving target and the button overshoots/oscillates
 * ("flies") instead of tracking the cursor smoothly, especially on fast
 * mouse movement. The outer div here never moves, so its rect stays
 * correct as the reference frame no matter how far the inner one drifts.
 */
export function MagneticButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * 0.3, y: y * 0.3 });
  }

  function handleLeave() {
    setOffset({ x: 0, y: 0 });
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn("inline-block", className)}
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
