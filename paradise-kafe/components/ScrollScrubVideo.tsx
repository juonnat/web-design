"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Ties video playback position to scroll progress through the parent
 * wrapper (an element significantly taller than the viewport).
 */
export function ScrollScrubVideo({
  wrapperRef,
  src,
  mobileSrc,
  poster,
  className = "",
}: {
  wrapperRef: React.RefObject<HTMLElement | null>;
  src: string;
  mobileSrc?: string;
  poster?: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    const wrapper = wrapperRef.current;
    if (!video || !wrapper) return;

    video.muted = true;
    video.defaultMuted = true;

    // iOS Safari won't honor currentTime seeks on a <video> that has never
    // played — the decode pipeline stays dormant until playback starts at
    // least once. A muted, inline play immediately followed by pause
    // "wakes up" the decoder so later seeks actually render. On mobile
    // networks the play() can fire before any frame data has arrived
    // (readyState still HAVE_NOTHING), in which case pausing right away
    // wakes nothing — so wait for real data first, and retry the wake-up
    // if the browser was still buffering when we first tried.
    const wake = () => {
      video
        .play()
        .then(() => video.pause())
        .catch(() => video.pause());
    };
    if (video.readyState >= 2 /* HAVE_CURRENT_DATA */) {
      wake();
    } else {
      video.addEventListener("loadeddata", wake, { once: true });
    }

    // Reduced motion: sit on the first frame, no scroll-driven seeking.
    if (reducedMotion) {
      video.currentTime = 0;
      return () => video.removeEventListener("loadeddata", wake);
    }

    let rafId = 0;
    // Below one video frame's worth of change (assume ~30fps), skip the
    // seek entirely — redundant seeks are what make scrubbing feel choppy,
    // since each one is a decode, not a cheap property write.
    const MIN_DELTA = 1 / 30;
    // iOS silently drops a currentTime write issued while a previous seek
    // is still in flight, which leaves the video frozen on a stale frame.
    // Track that with `seeking` and re-apply the latest target once the
    // 'seeked' event confirms the decoder is free again.
    let pendingTarget: number | null = null;

    const seekTo = (target: number) => {
      if (video.seeking) {
        pendingTarget = target;
        return;
      }
      video.currentTime = target;
    };

    const onSeeked = () => {
      if (pendingTarget !== null) {
        const target = pendingTarget;
        pendingTarget = null;
        seekTo(target);
      }
    };

    const updateFrame = () => {
      rafId = 0;
      const duration = video.duration;
      if (!duration) return;

      const rect = wrapper.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      const progress =
        scrollableDistance > 0 ? Math.min(Math.max(-rect.top / scrollableDistance, 0), 1) : 0;

      const target = progress * duration;
      if (Math.abs(target - video.currentTime) >= MIN_DELTA) {
        seekTo(target);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateFrame);
    };

    video.addEventListener("loadedmetadata", updateFrame);
    video.addEventListener("seeked", onSeeked);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateFrame();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      video.removeEventListener("loadedmetadata", updateFrame);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("loadeddata", wake);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, wrapperRef]);

  return (
    <video
      ref={videoRef}
      aria-hidden
      className={className}
      style={{ transform: "translateZ(0)" }}
      poster={poster}
      muted
      playsInline
      preload="auto"
      webkit-playsinline="true"
    >
      {/* A lighter, lower-res encode for phones — decoding a full-res,
          every-frame-keyframe file on every scroll tick is heavy enough on
          phone GPUs to make the scrub feel choppy. */}
      {mobileSrc && <source src={mobileSrc} media="(max-width: 900px)" />}
      <source src={src} />
    </video>
  );
}
