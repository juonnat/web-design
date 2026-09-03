"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { MagneticButton } from "@/components/MagneticButton";

/**
 * Full Production's signature moment: a real locked-off timelapse of a
 * driveway going from stained to clean, not a stock photo — the tangible
 * proof this tier includes actual footage, not just assembled assets.
 *
 * Autoplay + loop, no visible player controls — this is a background
 * element, not a video player. (An earlier pass added a drag-to-scrub
 * progress bar; removed on direct feedback that it read as a literal
 * video player bolted onto a hero rather than an ambient background
 * moment.) The gentle scale-settle tied to scroll position is the only
 * motion here — same "motion has mass" feel as the wipe hero on the
 * other two tiers.
 *
 * Respects reduced-motion by not autoplaying at all: shows the static
 * poster frame (the clean end state) instead, no scale animation.
 */
export default function VideoHero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1, 1.06]);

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
          {reduced ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src="/images/timelapse-poster.jpg"
              alt="A driveway, cleaned by ClearView Pressure Washing"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <motion.video
              autoPlay
              loop
              muted
              playsInline
              poster="/images/timelapse-poster.jpg"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ scale }}
              aria-label="Timelapse of a driveway being cleaned by ClearView Pressure Washing"
            >
              <source src="/videos/driveway-timelapse.mp4" type="video/mp4" />
            </motion.video>
          )}

          <span className="voice-label absolute bottom-4 left-4 rounded-full bg-navy/80 px-3 py-1.5 text-[10px] text-white">
            Real footage, not stock
          </span>
        </div>
      </div>
    </section>
  );
}
