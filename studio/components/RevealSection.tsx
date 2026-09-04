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
 *
 * `ready` starts false on every render, server or client, before any
 * effect has run — nothing about the first paint reads `reduceMotion` (or
 * any other browser API), so it can never disagree with the server. That
 * used to branch between a plain <div> and a <motion.div> based on
 * useReducedMotion()'s value read directly during render, which is *not*
 * SSR-safe — that hook can already know the real client-side preference
 * on the client's first render pass, while the server always has to guess
 * "no preference" (no window to check), so a reduced-motion visitor's
 * first client render disagreed with the server-rendered HTML and React
 * threw a hydration error before this component's own effect ever ran.
 *
 * The `wasReadyRef` dance below exists for one narrow reason: the instant
 * `ready` flips true (synchronously, in the mount effect), the target
 * value may jump from "visible" to "hidden" for below-the-fold content —
 * a real prop change on an already-mounted element, which Framer Motion
 * animates by default. Left alone that reads as a flash of content
 * fading OUT before the real scroll-triggered reveal fades it back in.
 * Comparing against the previous render's `ready` value (captured in a
 * layout effect, so it reflects "before this render" rather than
 * "current") lets exactly that one transition go instant while every
 * later one — including the genuine reveal — animates normally.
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
      // Already in view on load: settle to "hidden" first, then flip
      // visible next frame so the fade-in still plays rather than the
      // content snapping straight to its resting state.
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

  const target = !ready || visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 };
  const isFirstReadyFrame = ready && !wasReadyRef.current;

  return (
    <motion.div
      ref={ref}
      animate={target}
      transition={
        isFirstReadyFrame ? { duration: 0 } : { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
