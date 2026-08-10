"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * TEMP placeholder footage (bakehouse dough/crust) borrowed from the Knead
 * template just to preview the ambient-video hero treatment. Swap for real
 * Paradise Kafe interior/drink footage before shipping.
 */
const PLACEHOLDER_SRC =
  "https://zxdefgavgwfxastwmmjm.supabase.co/storage/v1/object/public/assets/knead.mp4";

export function HeroBackgroundVideo() {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    // React's JSX `muted` prop only sets the initial HTML attribute — mobile
    // browsers (iOS Safari especially) require the live `.muted` property to
    // be true at the moment play() actually runs, or autoplay is silently
    // blocked and the video is stuck on a native tap-to-play affordance.
    video.muted = true;
    video.defaultMuted = true;

    if (reducedMotion) {
      video.pause();
      return;
    }

    // A single play() right after mount can lose the race against iOS
    // Safari's autoplay eligibility check if metadata isn't ready yet.
    // Retrying on buffering-state changes, plus once on the first real user
    // gesture anywhere on the page, guarantees it starts instead of getting
    // stuck.
    const attemptPlay = () => {
      video.muted = true;
      video.play().catch(() => {});
    };

    attemptPlay();
    video.addEventListener("loadedmetadata", attemptPlay);
    video.addEventListener("canplay", attemptPlay);
    window.addEventListener("touchstart", attemptPlay, { once: true, passive: true });
    window.addEventListener("scroll", attemptPlay, { once: true, passive: true });
    window.addEventListener("click", attemptPlay, { once: true });

    return () => {
      video.removeEventListener("loadedmetadata", attemptPlay);
      video.removeEventListener("canplay", attemptPlay);
      window.removeEventListener("touchstart", attemptPlay);
      window.removeEventListener("scroll", attemptPlay);
      window.removeEventListener("click", attemptPlay);
    };
  }, [reducedMotion]);

  return (
    <video
      ref={(el) => {
        ref.current = el;
        if (el) {
          el.muted = true;
          el.defaultMuted = true;
        }
      }}
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full object-cover ${
        reducedMotion ? "" : "warm-drift"
      }`}
      src={PLACEHOLDER_SRC}
      poster="/greenery.webp"
      autoPlay={!reducedMotion}
      muted
      loop
      playsInline
      preload="auto"
      webkit-playsinline="true"
    />
  );
}
