"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * A single, disciplined reveal used on section entrances below the hero.
 * The hero is the one orchestrated moment on the page — everything after
 * it moves once, quietly, and then holds still.
 *
 * Uses a manually-managed IntersectionObserver rather than Framer Motion's
 * `whileInView`, and always renders the same `initial`/`animate` prop
 * shape — only the `animate` target value changes as `visible` flips.
 * Two prior versions of this component switched between `whileInView` and
 * `animate` prop shapes depending on state, which sounds equivalent but
 * isn't: Framer Motion can leave the element stuck mid-transition when the
 * *shape* of props changes across a re-render, independent of which shape
 * was "correct" for that moment. Keeping one shape sidesteps that class of
 * bug entirely, and also directly covers the original failure this was
 * built for — a page load that lands on a hash (#contact, a shared link)
 * jumps the browser's native scroll before this observer mounts; the
 * on-mount geometry check below catches that case without depending on
 * whileInView's own first-callback timing.
 */
export default function RevealSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true);
      return;
    }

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

  if (reduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
