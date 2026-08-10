"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Ties video playback position to scroll progress through the parent
 * wrapper (an element significantly taller than the viewport). Scrubbing
 * a muted <video> via currentTime doesn't touch the browser's autoplay
 * gate at all — no play() call, so none of the mobile autoplay handling
 * HeroBackgroundVideo needed applies here.
 */
export function ScrollScrubVideo({
  wrapperRef,
  src,
  poster,
  className = "",
}: {
  wrapperRef: React.RefObject<HTMLElement | null>;
  src: string;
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
    video.pause();

    // Reduced motion: sit on the first frame, no scroll-driven seeking.
    if (reducedMotion) {
      video.currentTime = 0;
      return;
    }

    let rafId = 0;

    const updateFrame = () => {
      rafId = 0;
      const duration = video.duration;
      if (!duration) return;

      const rect = wrapper.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      const progress =
        scrollableDistance > 0 ? Math.min(Math.max(-rect.top / scrollableDistance, 0), 1) : 0;

      video.currentTime = progress * duration;
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateFrame);
    };

    video.addEventListener("loadedmetadata", updateFrame);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateFrame();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      video.removeEventListener("loadedmetadata", updateFrame);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, wrapperRef]);

  return (
    <video
      ref={videoRef}
      aria-hidden
      className={className}
      src={src}
      poster={poster}
      muted
      playsInline
      preload="auto"
      webkit-playsinline="true"
    />
  );
}
