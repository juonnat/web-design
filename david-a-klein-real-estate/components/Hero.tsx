"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, MapPin, Star } from "lucide-react";
import { BUSINESS, MAPS_DIRECTIONS_URL } from "@/lib/business";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ---------------------------------------------------------------------
// EDIT ME — hero background frame sequence settings.
// ---------------------------------------------------------------------
const FRAME_CONFIG = {
  // Frames live in /public/frames — framesPath is relative to the site root.
  framesPath: "/frames/",
  frameFilePrefix: "ezgif-frame-",
  frameFileExtension: ".jpg",
  framePadding: 3,
  frameCount: 240,

  // Scroll distance, in pixels, consumed per frame while the hero is
  // pinned. Bigger = slower, more deliberate scrub.
  pxPerFrame: 20,

  // Frame shown as the static background (mobile / reduced motion).
  staticFrameIndex: 0,

  // Below this width (px), skip the pinned scroll animation and show
  // the static frame instead.
  mobileBreakpoint: 768,
};

function frameSrc(index: number) {
  const num = String(index + 1).padStart(FRAME_CONFIG.framePadding, "0");
  return `${FRAME_CONFIG.framesPath}${FRAME_CONFIG.frameFilePrefix}${num}${FRAME_CONFIG.frameFileExtension}`;
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    const images: HTMLImageElement[] = new Array(FRAME_CONFIG.frameCount);

    function fitCanvas() {
      const dpr = window.devicePixelRatio || 1;
      const rect = section!.getBoundingClientRect();
      canvas!.width = Math.round(rect.width * dpr);
      canvas!.height = Math.round(rect.height * dpr);
      canvas!.style.width = rect.width + "px";
      canvas!.style.height = rect.height + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(index: number) {
      const img = images[index];
      if (!img || !img.complete || !img.naturalWidth) return;

      const dpr = window.devicePixelRatio || 1;
      const cw = canvas!.width / dpr;
      const ch = canvas!.height / dpr;
      ctx!.clearRect(0, 0, cw, ch);

      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      ctx!.drawImage(img, (cw - drawW) / 2, (ch - drawH) / 2, drawW, drawH);
    }

    const state = { frame: 0 };
    function render() {
      drawFrame(Math.round(state.frame));
    }

    let scrollTween: gsap.core.Tween | null = null;
    let currentMode: "scroll" | "static" | null = null;

    function isMobile() {
      return window.matchMedia(`(max-width: ${FRAME_CONFIG.mobileBreakpoint - 1}px)`).matches;
    }
    function prefersReducedMotion() {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    function teardownScrollAnimation() {
      if (scrollTween) {
        scrollTween.scrollTrigger?.kill();
        scrollTween.kill();
        scrollTween = null;
      }
    }

    function setupStaticMode() {
      teardownScrollAnimation();
      currentMode = "static";
      fitCanvas();
      state.frame = Math.min(FRAME_CONFIG.staticFrameIndex, FRAME_CONFIG.frameCount - 1);
      render();
    }

    function setupScrollMode() {
      teardownScrollAnimation();
      currentMode = "scroll";
      fitCanvas();
      state.frame = 0;
      render();

      scrollTween = gsap.to(state, {
        frame: FRAME_CONFIG.frameCount - 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=" + FRAME_CONFIG.frameCount * FRAME_CONFIG.pxPerFrame,
          scrub: true, // exact 1:1 scroll-to-frame mapping, no lag/easing
          pin: true, // pins the hero; auto-unpins once "end" is reached
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: render,
      });
    }

    function applyResponsiveMode() {
      const desiredMode = isMobile() || prefersReducedMotion() ? "static" : "scroll";
      if (desiredMode === currentMode) return;
      if (desiredMode === "static") setupStaticMode();
      else setupScrollMode();
    }

    let resizeTimeout: ReturnType<typeof setTimeout>;
    function handleResize() {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const modeBefore = currentMode;
        applyResponsiveMode();
        if (modeBefore === currentMode) {
          fitCanvas();
          if (currentMode === "scroll") ScrollTrigger.refresh();
          render();
        }
      }, 150);
    }

    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    // The hero is usable the instant it mounts — no loading screen. Pin
    // mode (or static mode, on mobile/reduced motion) is set up right
    // away; frames stream in in the background afterward, and each
    // arrival just triggers a redraw so the canvas catches up to
    // whatever's loaded so far instead of blocking on the network.
    applyResponsiveMode();
    window.addEventListener("resize", handleResize);
    reducedMotionMq.addEventListener?.("change", applyResponsiveMode);

    for (let i = 0; i < FRAME_CONFIG.frameCount; i++) {
      const img = new Image();
      img.onload = () => {
        if (!cancelled) render();
      };
      img.onerror = () => console.error("Frame failed to load:", frameSrc(i));
      img.src = frameSrc(i);
      images[i] = img;
    }

    return () => {
      cancelled = true;
      teardownScrollAnimation();
      window.removeEventListener("resize", handleResize);
      reducedMotionMq.removeEventListener?.("change", applyResponsiveMode);
      clearTimeout(resizeTimeout);
    };
  }, []);

  return (
    <section id="top" ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-ink">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Scrim so the headline/CTAs stay legible over any frame — darker
          on the left where the text sits, fading out toward the right. */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.34) 42%, rgba(0,0,0,0) 68%), linear-gradient(0deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 28%)",
        }}
      />

      <div className="section relative z-[2] flex h-full max-w-6xl flex-col items-start justify-center gap-6">
        <div className="voice-label flex items-center gap-2 rounded-sm border border-dashed border-accent bg-ink/25 px-3 py-1.5 text-xs text-canvas backdrop-blur-[2px]">
          <div className="flex" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
            ))}
          </div>
          {BUSINESS.rating} &middot; {BUSINESS.reviewCount} Google Reviews
        </div>

        <h1
          className="voice-heading max-w-2xl text-4xl leading-[1.05] text-canvas sm:text-5xl md:text-6xl"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.45)" }}
        >
          Bethlehem&rsquo;s Trusted Guide to Buying &amp; Selling a Home
        </h1>

        <p
          className="max-w-xl text-lg leading-relaxed text-canvas/90"
          style={{ textShadow: "0 1px 12px rgba(0,0,0,0.55)" }}
        >
          David A. Klein Real Estate has helped Lehigh Valley families buy and sell homes for
          years — first-time buyers, listing sellers, and everyone in between. Hard-working,
          honest, and easy to reach.
        </p>

        <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href={BUSINESS.phone.href}
            className="voice-label inline-flex items-center justify-center gap-3 rounded-sm bg-accent px-8 py-4 text-base text-on-accent transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Phone className="h-5 w-5" aria-hidden />
            Call {BUSINESS.phone.display}
          </a>
          <a
            href={MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="voice-label inline-flex items-center justify-center gap-3 rounded-sm border border-canvas/50 px-8 py-4 text-base text-canvas transition-colors hover:border-accent"
          >
            <MapPin className="h-5 w-5" aria-hidden />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
