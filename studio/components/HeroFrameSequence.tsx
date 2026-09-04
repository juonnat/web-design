"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_FRAMES, frameSrc } from "@/lib/hero-frames-config";
import { reportHeroRoughProgress } from "@/lib/hero-load-state";

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex.trim());
  return m ? { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) } : null;
}

// The source frames are 1280x720 — on any viewport wider than that (most
// desktops), cover-fit is already upscaling past native resolution at
// device-pixel-ratio 1, so a DPR-2/3 backing store buys zero extra real
// detail while quadrupling/9x-ing the pixels drawImage has to resample
// every scroll-driven redraw. That resample is what was actually eating
// the main thread on a real retina display — measured at 1.8-2.3s of
// blocked time across one hero-length scroll before this cap existed.
const MAX_CANVAS_DPR = 1;

function getCanvasDpr() {
  return Math.min(window.devicePixelRatio || 1, MAX_CANVAS_DPR);
}

// Progress fractions (0-1, same value that drives the frame index) that
// pace the foreground. Picked by eye against the actual export: the
// laptop starts opening around frame 130/201 (~0.65) and its screen is
// fully lit by frame 165-180 (~0.82-0.9) — HEADLINE_SETTLE and GLOW_END
// land in that window so the headline settling and "yet." reaching full
// color read as one resolving moment, not two unrelated animations.
const HEADLINE_SETTLE = 0.85;
const GLOW_START = 0.62;
const GLOW_END = 0.85;
const CAPTION_START = 0.78;
const CAPTION_END = 0.98;

/**
 * Full-viewport hero: pins while the user scrolls through it, one scroll
 * pixel at a time driving one frame, forward and reverse. Draws to canvas
 * (no <img> swap, no flicker) and releases the pin once the sequence
 * completes.
 *
 * Frames are individually addressable images rather than an MP4 — seeking
 * compressed video mid-scroll forces a decode from the nearest keyframe,
 * which is what makes video scrubbing stutter on mobile Safari.
 */
export default function HeroFrameSequence() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const progressRef = useRef(0);
  const dirtyRef = useRef(true);
  const rafRef = useRef<number | null>(null);

  const labelRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const yetRef = useRef<HTMLElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  // Read once from globals.css rather than hardcoded, so the "yet." color
  // ramp stays in sync if the palette tokens ever change.
  const fogRgbRef = useRef({ r: 139, g: 144, b: 160 });
  const glowRgbRef = useRef({ r: 255, g: 180, b: 84 });

  const [reducedMotion, setReducedMotion] = useState(false);
  const [reducedMotionKnown, setReducedMotionKnown] = useState(false);

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const fog = hexToRgb(styles.getPropertyValue("--color-fog"));
    const glow = hexToRgb(styles.getPropertyValue("--color-glow"));
    if (fog) fogRgbRef.current = fog;
    if (glow) glowRgbRef.current = glow;
  }, []);

  // Reduced-motion preference — decided once, before we commit to a mode.
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(mql.matches);
      setReducedMotionKnown(true);
    };
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  const nearestLoaded = useCallback((index: number): HTMLImageElement | null => {
    const imgs = imagesRef.current;
    for (let d = 1; d < imgs.length; d++) {
      if (imgs[index - d]) return imgs[index - d];
      if (imgs[index + d]) return imgs[index + d];
    }
    return null;
  }, []);

  const draw = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;

      let img = imagesRef.current[index];
      if (!img) img = nearestLoaded(index);
      if (!img || !img.complete || !img.naturalWidth) return;

      const dpr = getCanvasDpr();
      const cw = canvas.width / dpr;
      const ch = canvas.height / dpr;
      ctx.clearRect(0, 0, cw, ch);
      // Canvas defaults to low-quality resampling unless told otherwise —
      // this alone won't fix a source image that's smaller than its
      // display size, but it stops the browser from making that worse.
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // Cover-fit: scale to fill, crop the sides rather than letterbox.
      // The laptop sits centered in every frame, so cropping loses empty
      // room, not the subject.
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    },
    [nearestLoaded]
  );

  // Foreground tied to the same scroll-progress value that drives the
  // frame index, so the two are locked together rather than one being a
  // caption pasted over the other. Written directly to the DOM (not React
  // state) so it runs at frame-draw cadence without triggering re-renders.
  const updateForeground = useCallback((progress: number) => {
    const settle = easeOutCubic(clamp(progress / HEADLINE_SETTLE, 0, 1));
    if (headlineRef.current) {
      headlineRef.current.style.opacity = String(lerp(0.4, 1, settle));
      headlineRef.current.style.transform = `translateY(${lerp(28, 0, settle)}px) scale(${lerp(0.92, 1, settle)})`;
    }

    // The amber accent ramps from a muted fog tone to full glow across the
    // same window the laptop screen lights up in the footage, so the two
    // resolve together instead of the text feeling separately animated.
    const glowT = clamp((progress - GLOW_START) / (GLOW_END - GLOW_START), 0, 1);
    if (yetRef.current) {
      const fog = fogRgbRef.current;
      const glow = glowRgbRef.current;
      const r = Math.round(lerp(fog.r, glow.r, glowT));
      const g = Math.round(lerp(fog.g, glow.g, glowT));
      const b = Math.round(lerp(fog.b, glow.b, glowT));
      yetRef.current.style.color = `rgb(${r}, ${g}, ${b})`;
    }

    const caption = clamp((progress - CAPTION_START) / (CAPTION_END - CAPTION_START), 0, 1);
    const captionOpacity = String(caption);
    const captionTransform = `translateY(${lerp(8, 0, caption)}px)`;
    if (labelRef.current) {
      labelRef.current.style.opacity = captionOpacity;
      labelRef.current.style.transform = captionTransform;
    }
    if (subheadRef.current) {
      subheadRef.current.style.opacity = captionOpacity;
      subheadRef.current.style.transform = captionTransform;
    }
  }, []);

  // Preload: frame 0 first (held on screen while the rest arrives — no
  // loading UI, just the first frame until there's more to show), then
  // every Nth frame for a fast rough scrub, then everything else in the
  // background.
  useEffect(() => {
    if (!reducedMotionKnown) return;
    let cancelled = false;
    imagesRef.current = new Array(HERO_FRAMES.count).fill(null);

    // Yields to the browser's own scheduler between background batches.
    // Without this, a fast connection resolves a whole batch of
    // fetch-plus-decode work in a tight burst — and since that keeps
    // running in the background for the ~175 frames outside the rough
    // set, those bursts land squarely on top of whatever the user is
    // doing (scrolling included) instead of waiting for a gap in it.
    function idle(): Promise<void> {
      return new Promise((resolve) => {
        const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number })
          .requestIdleCallback;
        if (ric) ric(() => resolve(), { timeout: 200 });
        else setTimeout(resolve, 32);
      });
    }

    // Decoding, not just fetching, before a frame counts as "loaded" — an
    // <img> that has only fired `onload` is not guaranteed decoded, and
    // canvas's first drawImage() call on it forces that decode
    // synchronously on the main thread. Off the DOM, decode() is the only
    // way to move that cost into the background load phase instead of
    // paying it mid-scroll, which is what actually reads as stutter.
    function loadOne(i: number): Promise<void> {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const settle = () => {
            imagesRef.current[i] = img;
            resolve();
          };
          if (typeof img.decode === "function") {
            img.decode().then(settle).catch(settle);
          } else {
            settle();
          }
        };
        img.onerror = () => {
          console.error("Hero frame failed to load:", frameSrc(i));
          resolve();
        };
        img.src = frameSrc(i);
      });
    }

    async function run() {
      if (reducedMotion) {
        reportHeroRoughProgress(0, 1);
        await loadOne(HERO_FRAMES.staticFrameIndex);
        if (cancelled) return;
        dirtyRef.current = true;
        reportHeroRoughProgress(1, 1);
        return;
      }

      // The rough set (frame 0, every Nth frame, and the last frame) is
      // the threshold the intro's loading screen actually waits on — full
      // resolution keeps streaming in behind it either way, but this is
      // the point scrubbing stops being visibly sparse.
      const stride = HERO_FRAMES.roughLoadStride;
      const roughSet = new Set<number>([0]);
      for (let i = 0; i < HERO_FRAMES.count; i += stride) roughSet.add(i);
      roughSet.add(HERO_FRAMES.count - 1);
      const roughTarget = roughSet.size;
      let roughLoaded = 0;
      reportHeroRoughProgress(0, roughTarget);

      await loadOne(0);
      if (cancelled) return;
      dirtyRef.current = true;
      roughLoaded += 1;
      reportHeroRoughProgress(roughLoaded, roughTarget);

      await Promise.all(
        [...roughSet]
          .filter((i) => i !== 0)
          .map(async (i) => {
            await loadOne(i);
            if (cancelled) return;
            roughLoaded += 1;
            reportHeroRoughProgress(roughLoaded, roughTarget);
          })
      );
      if (cancelled) return;
      dirtyRef.current = true;

      const remaining: number[] = [];
      for (let i = 0; i < HERO_FRAMES.count; i++) {
        if (!roughSet.has(i)) remaining.push(i);
      }
      const BATCH = 6;
      for (let b = 0; b < remaining.length; b += BATCH) {
        if (cancelled) return;
        await Promise.all(remaining.slice(b, b + BATCH).map(loadOne));
        dirtyRef.current = true;
        await idle();
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [reducedMotion, reducedMotionKnown]);

  // Scroll → progress. 1:1 with scroll position (not time-based), so it's
  // naturally reversible.
  useEffect(() => {
    if (!reducedMotionKnown || reducedMotion) return;

    function updateProgress() {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      progressRef.current = scrollable > 0 ? clamp(-rect.top / scrollable, 0, 1) : 0;
      dirtyRef.current = true;
    }

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateProgress();
        ticking = false;
      });
    }

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion, reducedMotionKnown]);

  // Canvas sizing + the actual RAF-throttled draw loop: redraws happen at
  // most once per animation frame, and only when something changed.
  useEffect(() => {
    if (!reducedMotionKnown) return;

    function fitCanvas() {
      const canvas = canvasRef.current;
      const wrap = canvas?.parentElement;
      if (!canvas || !wrap) return;
      const dpr = getCanvasDpr();
      const rect = wrap.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    fitCanvas();
    dirtyRef.current = true;

    const ro = new ResizeObserver(() => {
      fitCanvas();
      dirtyRef.current = true;
    });
    if (canvasRef.current?.parentElement) ro.observe(canvasRef.current.parentElement);

    function loop() {
      if (dirtyRef.current) {
        dirtyRef.current = false;
        const progress = progressRef.current;
        const index = reducedMotion ? HERO_FRAMES.staticFrameIndex : Math.round(progress * (HERO_FRAMES.count - 1));
        draw(index);
        if (!reducedMotion) updateForeground(progress);
      }
      rafRef.current = requestAnimationFrame(loop);
    }
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [reducedMotion, reducedMotionKnown, draw, updateForeground]);

  // Default to the tall (scroll-scrub) track height even before mount has
  // confirmed the reduced-motion preference — most visitors don't have it
  // set, and collapsing tall→short on the rare visitor who does is a
  // smaller jump than the reverse for everyone else.
  const trackHeight = reducedMotion
    ? "100svh"
    : `calc(100svh + ${(HERO_FRAMES.count - 1) * HERO_FRAMES.pxPerFrame}px)`;

  return (
    <section ref={trackRef} className="relative" style={{ height: trackHeight }}>
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-void">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            // Fades fully to the flat --color-void by 100% — the frame
            // dissolves into solid background before the section boundary,
            // rather than cutting from "photo" to "flat color" at an edge.
            background:
              "linear-gradient(180deg, rgba(6,7,10,0.55) 0%, rgba(6,7,10,0.05) 30%, rgba(6,7,10,0.05) 55%, rgba(6,7,10,0.4) 75%, #06070a 100%)",
          }}
        />

        <div className="relative flex h-full flex-col justify-end px-[var(--pad)] pb-16 md:pb-20">
          {/*
            Foreground opacity/transform/color below are set imperatively in
            updateForeground() from the same scroll-progress value that
            drives the frame index — the classes here are only the
            settled/final look, used as-is for prefers-reduced-motion and
            before JS has run.
          */}
          <p ref={labelRef} className="font-mono text-[11px] uppercase tracking-[0.14em] text-fog">
            Lehigh Valley, PA
          </p>
          <h1
            ref={headlineRef}
            className="mt-3 max-w-2xl origin-bottom-left font-display text-[clamp(2.4rem,7vw,4.6rem)] font-normal leading-[0.98] text-paper text-balance"
          >
            Ju Ju — websites for businesses that don&apos;t have one{" "}
            <em ref={yetRef} className="italic text-glow">
              yet
            </em>
            .
          </h1>
          <p ref={subheadRef} className="mt-5 max-w-md text-[15.5px] text-fog">
            Custom sites for local shops in the Lehigh Valley, built by hand and run on a monthly retainer.
          </p>
        </div>
      </div>
    </section>
  );
}
