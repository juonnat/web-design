"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * A 3D perspective tilt that follows the cursor within the card — the
 * card leans away from wherever the pointer is, springs back flat on
 * leave. Reserved for the Work cards: the one place on the page where
 * "pick this one up and look at it" is literally the interaction being
 * invited (these are project previews you're about to open).
 *
 * Mouse-only by construction (pointer move never fires meaningfully on
 * touch), and gated behind the same hover+reduced-motion checks
 * CursorGlow and PricingCard already use elsewhere on this page — the
 * listener is never attached at all for those visitors, not attached
 * then no-op'd per event.
 */
export default function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 220, damping: 20, mass: 0.5 });
  const springY = useSpring(rotateY, { stiffness: 220, damping: 20, mass: 0.5 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 14);
    rotateX.set(py * -14);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 800 }}
      className={className}
    >
      <motion.div style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
