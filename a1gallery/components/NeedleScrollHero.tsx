"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "@/components/Button";
import { InstagramIcon } from "@/components/icons/SocialIcons";
import { business } from "@/config/a1gallery";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ==========================================================================
// EDIT ME — frame source, scrub speed, and responsive breakpoints for the
// scroll-pinned needle animation. Headline/subheadline are passed as props
// from the page that renders this component.
//
// Frames load progressively in the background with no blocking loading
// screen: the first frame is drawn to the canvas the moment it arrives (a
// static hero, effectively instant), and the section only upgrades to the
// pinned scroll-scrub once every frame has finished loading. GSAP's own
// `matchMedia` drives the responsive mode switch and cleanup — that's what
// keeps navigating away from this page from leaving the pin's DOM wrapper
// behind and crashing React's unmount.
// ==========================================================================
const FRAME_CONFIG = {
  framesPath: "/needle/",
  frameFilePrefix: "ezgif-frame-",
  frameFileExtension: ".jpg",
  framePadding: 3,
  frameCount: 121,
  // Scroll distance, in pixels, consumed per frame while pinned.
  pxPerFrame: 20,
  // Frame shown as the static fallback (mobile / reduced motion / still loading).
  staticFrameIndex: 0,
  // Below this width, skip the pinned scroll animation entirely.
  mobileBreakpoint: 768,
};

function frameSrc(index: number) {
  const num = String(index + 1).padStart(FRAME_CONFIG.framePadding, "0");
  return `${FRAME_CONFIG.framesPath}${FRAME_CONFIG.frameFilePrefix}${num}${FRAME_CONFIG.frameFileExtension}`;
}

export default function NeedleScrollHero({ headline, subheadline }: { headline: string; subheadline: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const stateRef = useRef({ frame: 0 });
  const [framesReady, setFramesReady] = useState(false);

  function fitCanvas() {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = section.getBoundingClientRect();
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    canvas.style.width = rect.width + "px";
    canvas.style.height = rect.height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawFrame(index: number) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[index];
    if (!canvas || !ctx || !img || !img.complete || !img.naturalWidth) return;

    const dpr = window.devicePixelRatio || 1;
    const cw = canvas.width / dpr;
    const ch = canvas.height / dpr;

    ctx.clearRect(0, 0, cw, ch);

    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const offsetX = (cw - drawW) / 2;
    const offsetY = (ch - drawH) / 2;

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }

  function render() {
    drawFrame(Math.round(stateRef.current.frame));
  }

  // Preload every frame in the background. No blocking loading screen — the
  // first frame renders as soon as it lands, and the rest keep loading
  // silently until the pinned scroll-scrub is ready to take over.
  useEffect(() => {
    let cancelled = false;
    fitCanvas();

    const images: HTMLImageElement[] = new Array(FRAME_CONFIG.frameCount);
    let settledCount = 0;

    for (let i = 0; i < FRAME_CONFIG.frameCount; i++) {
      const img = new window.Image();
      const onSettled = () => {
        settledCount++;
        if (i === 0) render();
        if (settledCount === FRAME_CONFIG.frameCount && !cancelled) setFramesReady(true);
      };
      img.onload = onSettled;
      img.onerror = onSettled;
      img.src = frameSrc(i);
      images[i] = img;
    }
    imagesRef.current = images;

    function handleResize() {
      fitCanvas();
      render();
    }
    window.addEventListener("resize", handleResize);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", handleResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pinned scroll-scrub, scoped to this section. `useGSAP` wraps everything
  // in a gsap.context() and reverts it cleanly on unmount/dependency change
  // — including un-pinning and removing ScrollTrigger's pin-spacer wrapper
  // — before React tears down the DOM, which is what keeps client-side page
  // navigation from throwing.
  useGSAP(
    () => {
      if (!framesReady || !sectionRef.current) return;
      const section = sectionRef.current;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isMotion: `(min-width: ${FRAME_CONFIG.mobileBreakpoint}px) and (prefers-reduced-motion: no-preference)`,
        },
        (context) => {
          const { isMotion } = context.conditions as { isMotion: boolean };
          fitCanvas();

          if (isMotion) {
            stateRef.current.frame = 0;
            render();

            const tween = gsap.to(stateRef.current, {
              frame: FRAME_CONFIG.frameCount - 1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "+=" + FRAME_CONFIG.frameCount * FRAME_CONFIG.pxPerFrame,
                scrub: true,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
              onUpdate: render,
            });

            return () => {
              tween.scrollTrigger?.kill();
              tween.kill();
            };
          }

          stateRef.current.frame = Math.min(FRAME_CONFIG.staticFrameIndex, FRAME_CONFIG.frameCount - 1);
          render();
          return undefined;
        }
      );
    },
    { scope: sectionRef, dependencies: [framesReady] }
  );

  return (
    <section ref={sectionRef} className="relative h-svh w-full overflow-hidden bg-canvas">
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" role="presentation" />

      <div
        aria-hidden
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at center, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 78%)",
        }}
      />

      <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong md:text-sm">A1 GALLERY</p>
        <h1
          className="mt-3 max-w-3xl text-balance font-display text-[clamp(1.75rem,7vw,4.5rem)] font-extrabold leading-[0.95] tracking-tight text-ink"
          style={{ textShadow: "0 2px 16px rgba(0,0,0,0.5)" }}
        >
          {headline}
        </h1>
        <p
          className="mt-4 max-w-xl text-balance text-base text-ink-muted md:text-xl"
          style={{ textShadow: "0 1px 10px rgba(0,0,0,0.6)" }}
        >
          {subheadline}
        </p>
        <div className="mt-8">
          <Button href={business.instagramUrl} target="_blank" rel="noreferrer" variant="primary">
            <InstagramIcon className="h-4 w-4" />
            Message on Instagram
          </Button>
        </div>
      </div>
    </section>
  );
}
