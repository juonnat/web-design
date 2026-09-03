"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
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

const STATIC_REVEAL = 58;

type WipeHeroProps = {
  dirtySrc?: string;
  cleanSrc?: string;
};

/**
 * The one signature moment on the page: a "dirty" photo underneath a
 * "clean" photo, the clean layer clipped by a diagonal that widens as the
 * hero scrolls through the viewport — curb appeal, restored, made literal.
 *
 * Mobile-first on purpose: the text block is a solid Navy panel that never
 * sits on top of the photo (the thing most likely to break at narrow
 * widths is overlay text losing contrast against a busy photo), and the
 * wipe itself uses percentage clip-path points rather than a fixed pixel
 * angle so it holds up from a 360px phone to a 1440px desktop without a
 * breakpoint-specific rewrite.
 */
export default function WipeHero({ dirtySrc, cleanSrc }: WipeHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const reveal = useTransform(scrollYProgress, [0.15, 0.75], [4, 100]);
  const clipPath = useTransform(reveal, clipAt);

  return (
    <section ref={ref} className="relative overflow-hidden border-b border-concrete pt-24 md:pt-28">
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

        <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/11] md:aspect-auto md:w-[58%]">
          {dirtySrc ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={dirtySrc}
              alt="A moss-covered roof before ClearView Pressure Washing"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-slate" aria-hidden />
          )}

          {cleanSrc ? (
            <motion.img
              src={cleanSrc}
              alt="A clean terracotta roof after soft washing"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ clipPath: reduced ? clipAt(STATIC_REVEAL) : clipPath }}
            />
          ) : (
            <motion.div
              className="absolute inset-0 bg-spray-tint"
              aria-hidden
              style={{ clipPath: reduced ? clipAt(STATIC_REVEAL) : clipPath }}
            />
          )}

          {/* The clip-path reveals the clean layer growing from the left
              edge rightward, so bottom-left sits on the clean side and
              top-right sits on the still-dirty base layer — labels match
              that, not the reverse. */}
          <span className="voice-label absolute bottom-4 left-4 rounded-full bg-navy/80 px-3 py-1.5 text-[10px] text-white">
            After
          </span>
          <span className="voice-label absolute right-4 top-4 rounded-full bg-navy/80 px-3 py-1.5 text-[10px] text-white">
            Before
          </span>
        </div>
      </div>
    </section>
  );
}
