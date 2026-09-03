"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { MagneticButton } from "@/components/MagneticButton";

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Full Production's signature moment: a real locked-off timelapse of a
 * driveway going from stained to clean, not a stock photo — the tangible
 * proof this tier includes actual footage, not just assembled assets.
 *
 * Autoplay + loop rather than continuous scroll-scrubbed video.currentTime
 * — seeking a <video> on every scroll tick is unreliable across browsers
 * (mobile Safari especially). Instead it plays on its own by default (a
 * gentle scale-settle tied to scroll, same "motion has mass" language as
 * the other two tiers' hero), but now has a real scrub bar: drag it and
 * the video pauses and seeks to exactly that point, same "auto-plays, but
 * grabbing it hands you control" pattern as the draggable wipe hero on
 * Quick Shot/Medium — a single discrete seek on drag is reliable in a way
 * a continuous scroll-tied seek isn't.
 *
 * Respects reduced-motion by not autoplaying at all: shows the static
 * poster frame (the clean end state) instead, no scale animation, no
 * scrub bar (nothing to scrub if nothing plays).
 */
export default function VideoHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const reduced = useReducedMotion();

  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1, 1.06]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduced) return;
    const onTimeUpdate = () => {
      if (dragging.current || !video.duration) return;
      setProgress((video.currentTime / video.duration) * 100);
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, [reduced]);

  const seekFromClientX = useCallback((clientX: number) => {
    const track = trackRef.current;
    const video = videoRef.current;
    if (!track || !video || !video.duration) return;
    const rect = track.getBoundingClientRect();
    const pct = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
    video.currentTime = (pct / 100) * video.duration;
    setProgress(pct);
  }, []);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    videoRef.current?.pause();
    e.currentTarget.setPointerCapture(e.pointerId);
    seekFromClientX(e.clientX);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return;
    seekFromClientX(e.clientX);
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    dragging.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  }

  function onTrackKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const step = (e.shiftKey ? 10 : 4) * (video.duration / 100);
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      video.currentTime = clamp(video.currentTime - step, 0, video.duration);
      setProgress((video.currentTime / video.duration) * 100);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      video.currentTime = clamp(video.currentTime + step, 0, video.duration);
      setProgress((video.currentTime / video.duration) * 100);
    } else if (e.key === " ") {
      e.preventDefault();
      togglePlay();
    }
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play();
    else video.pause();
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
              ref={videoRef}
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

          {!reduced && (
            <div className="absolute inset-x-4 bottom-16 z-10 flex items-center gap-3 sm:inset-x-6">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pause" : "Play"}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white bg-navy/80 text-white"
              >
                {playing ? (
                  <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden>
                    <rect x="0" y="0" width="3" height="12" fill="currentColor" />
                    <rect x="7" y="0" width="3" height="12" fill="currentColor" />
                  </svg>
                ) : (
                  <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden>
                    <path d="M0 0L10 6L0 12V0Z" fill="currentColor" />
                  </svg>
                )}
              </button>

              <div
                ref={trackRef}
                role="slider"
                aria-orientation="horizontal"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
                aria-label="Scrub the timelapse"
                tabIndex={0}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onKeyDown={onTrackKeyDown}
                className="relative h-9 flex-1 touch-none outline-none"
              >
                <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-white/30" />
                <div
                  className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-spray"
                  style={{ width: `${progress}%` }}
                />
                <div
                  className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-spray bg-white"
                  style={{ left: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
