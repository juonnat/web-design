"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/**
 * Scroll-reveal wrapper used by nearly every content block on the site.
 *
 * Under `prefers-reduced-motion: reduce` it drops every animation prop and
 * renders its children immediately at full opacity. The CSS media query in
 * globals.css cannot do this for us: it zeroes `animation-duration` and
 * `transition-duration`, while framer-motion drives inline styles through
 * rAF/WAAPI and ignores both. Per /CLAUDE.md, reduced motion has to produce a
 * static, fully legible page — not a faster version of the same animation.
 *
 * Note also that no `initial` value is emitted during SSR, so a fast scroll
 * that outruns the IntersectionObserver can never strand content at
 * `opacity: 0` — the served HTML carries no hidden style at all.
 */
export default function Reveal({ children, className = "", delay = 0, y = 24 }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? undefined : { opacity: 0, y }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
