"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { MagneticButton } from "@/components/MagneticButton";

// Percentage-based diagonal skew — adapts to any container aspect ratio,
// so the same clip-path math works from a 375px phone to a 1440px desktop
// without a breakpoint-specific angle.
const SKEW = 10;

function clipAt(percent: number) {
  const p = Math.min(100, Math.max(0, percent));
  const topX = Math.min(100, p + SKEW);
  const botX = Math.max(0, p - SKEW);
  return `polygon(0% 0%, ${topX}% 0%, ${botX}% 100%, 0% 100%)`;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

const STATIC_REVEAL = 58;
const SCROLL_MIN = 4;
const SCROLL_MAX = 100;

type WipeHeroProps = {
  dirtySrc?: string;
  cleanSrc?: string;
};

/**
 * The one signature moment on the page: a "dirty" photo underneath a
 * "clean" photo, the clean layer clipped by a diagonal boundary — curb
 * appeal, restored, made literal. Auto-reveals as the hero scrolls through
 * the viewport, same as before, but the boundary is now a real draggable
 * handle (pointer + arrow-key control, role="slider") — the moment a
 * visitor touches it, scroll stops driving it and their own drag/keyboard
 * input takes over for the rest of the page's life. Adapted from the
 * interaction model of a shadcn-style compare-slider (found via 21st.dev),
 * rebuilt in plain React/Tailwind against our own tokens rather than
 * pulling in its radix-ui/lucide-react dependencies.
 *
 * Mobile-first on purpose: the text block is a solid Navy panel that never
 * sits on top of the photo (the thing most likely to break at narrow
 * widths is overlay text losing contrast against a busy photo), and the
 * wipe itself uses percentage clip-path points rather than a fixed pixel
 * angle so it holds up from a 360px phone to a 1440px desktop without a
 * breakpoint-specific rewrite.
 */
export default function WipeHero({ dirtySrc, cleanSrc }: WipeHeroProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);
  const dragging = useRef(false);
  const reduced = useReducedMotion();

  const reveal = useMotionValue(SCROLL_MIN);
  const clipPath = useTransform(reveal, clipAt);
  const handleLeft = useTransform(reveal, (v) => `${v}%`);
  const [handlePercent, setHandlePercent] = useState(SCROLL_MIN);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (interacted.current || reduced) return;
    const t = clamp((v - 0.15) / (0.75 - 0.15), 0, 1);
    const mapped = SCROLL_MIN + t * (SCROLL_MAX - SCROLL_MIN);
    reveal.set(mapped);
    setHandlePercent(mapped);
  });

  const setFromClientX = useCallback(
    (clientX: number) => {
      if (!frameRef.current) return;
      const rect = frameRef.current.getBoundingClientRect();
      const pct = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
      interacted.current = true;
      reveal.set(pct);
      setHandlePercent(pct);
    },
    [reveal]
  );

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return;
    setFromClientX(e.clientX);
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    dragging.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const step = e.shiftKey ? 10 : 4;
    let next: number | null = null;
    if (e.key === "ArrowLeft") next = clamp(reveal.get() - step, 0, 100);
    else if (e.key === "ArrowRight") next = clamp(reveal.get() + step, 0, 100);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 100;
    if (next === null) return;
    e.preventDefault();
    interacted.current = true;
    reveal.set(next);
    setHandlePercent(next);
  }

  return (
    <section ref={sectionRef} className="relative overflow-hidden border-b border-concrete pt-24 md:pt-28">
      <div className="flex flex-col md:flex-row md:items-stretch">
        <div
          className="flex flex-col justify-center gap-6 bg-navy px-6 py-14 text-white md:w-[42%] md:px-12 md:py-20"
          style={{ paddingLeft: "var(--pad)" }}
        >
          <p className="voice-label text-[11px] text-spray">
            Allentown &middot; Bethlehem &middot; Easton &middot; Emmaus &middot; Whitehall
          </p>
          <h1 className="text-[clamp(2.75rem,9vw,4.75rem)] font-extrabold leading-[0.95] tracking-tight">
            Curb appeal,
            <br />
            restored.
          </h1>
          <p className="voice-body max-w-sm text-[17px] leading-relaxed text-white/75">
            Soft washing, driveways, roofs, and gutters — done right by a local crew that shows up
            when we say we will.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4">
            <MagneticButton>
              <a
                href="tel:+16105550142"
                className="voice-label inline-flex min-h-11 items-center justify-center rounded-full bg-spray px-7 py-4 text-[12px] text-navy transition-transform duration-300 ease-[var(--ease-mass)] active:scale-[0.98]"
              >
                Call (610) 555-0142
              </a>
            </MagneticButton>
            <a
              href="#contact"
              className="voice-label text-[12px] text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              Get a free quote
            </a>
          </div>
        </div>

        <div
          ref={frameRef}
          role={reduced ? undefined : "slider"}
          aria-orientation={reduced ? undefined : "horizontal"}
          aria-valuemin={reduced ? undefined : 0}
          aria-valuemax={reduced ? undefined : 100}
          aria-valuenow={reduced ? undefined : Math.round(handlePercent)}
          aria-label={reduced ? undefined : "Drag to compare before and after"}
          tabIndex={reduced ? undefined : 0}
          onPointerDown={reduced ? undefined : onPointerDown}
          onPointerMove={reduced ? undefined : onPointerMove}
          onPointerUp={reduced ? undefined : onPointerUp}
          onPointerCancel={reduced ? undefined : onPointerUp}
          onKeyDown={reduced ? undefined : onKeyDown}
          className={`relative aspect-[4/5] w-full touch-none overflow-hidden outline-none sm:aspect-[16/11] md:aspect-auto md:w-[58%] ${reduced ? "" : "cursor-ew-resize focus-visible:outline focus-visible:outline-2 focus-visible:outline-spray focus-visible:-outline-offset-2"}`}
        >
          {dirtySrc ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={dirtySrc}
              alt="A moss-covered roof before ClearView Pressure Washing"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-slate" aria-hidden />
          )}

          {cleanSrc ? (
            <motion.img
              src={cleanSrc}
              alt="A clean terracotta roof after soft washing"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              style={{ clipPath: reduced ? clipAt(STATIC_REVEAL) : clipPath }}
            />
          ) : (
            <motion.div
              className="pointer-events-none absolute inset-0 bg-spray-tint"
              aria-hidden
              style={{ clipPath: reduced ? clipAt(STATIC_REVEAL) : clipPath }}
            />
          )}

          {!reduced && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 z-10 w-0"
              style={{ left: handleLeft }}
            >
              <div className="absolute inset-y-0 left-0 w-[2px] -translate-x-1/2 bg-white" />
              <div className="absolute top-1/2 left-0 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-navy bg-white">
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden>
                  <path d="M5 1L1 6L5 11" stroke="#1b3a4b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M11 1L15 6L11 11" stroke="#1b3a4b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </motion.div>
          )}

          {/* The clip-path reveals the clean layer growing from the left
              edge rightward, so bottom-left sits on the clean side and
              top-right sits on the still-dirty base layer — labels match
              that, not the reverse. */}
          <span className="voice-label pointer-events-none absolute bottom-4 left-4 rounded-full bg-navy/80 px-3 py-1.5 text-[10px] text-white">
            After
          </span>
          <span className="voice-label pointer-events-none absolute right-4 top-4 rounded-full bg-navy/80 px-3 py-1.5 text-[10px] text-white">
            Before
          </span>
        </div>
      </div>
    </section>
  );
}
