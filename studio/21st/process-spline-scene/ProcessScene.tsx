"use client";

import { useEffect, useRef, useState } from "react";
import { SplineScene } from "@/components/ui/spline";

const SPLINE_SCENE_PATH = "/scene.splinecode";

/**
 * A capability beat at the close of the Process section, not a claim
 * about what every project gets — most of this business is local-shop
 * sites that don't need WebGL, and the copy says so. What it demonstrates
 * is real: full interactive 3D, not a screenshot of one.
 *
 * Renders the actual scene file through @splinetool/react-spline, not an
 * iframe embed of Spline's hosted viewer — see the doc comment on
 * components/ui/spline.tsx for how the package's build-breaking asset
 * references got resolved (a patched-in `webpackIgnore` comment via
 * patch-package, not a config workaround). The scene itself lives at
 * public/scene.splinecode and is served from this project's own domain.
 *
 * Still gated behind the observer below (plus the lazy Suspense boundary
 * inside SplineScene) so nothing about this starts loading until the
 * section is scrolled near — a live 3D scene is genuinely heavy, and
 * loading it unconditionally on page load would reintroduce the exact
 * class of jank this project spent real effort fixing in the hero.
 *
 * No cursor-glow wrapper here on purpose — HowItWorks already wraps the
 * entire Process section in one, and nesting a second concentrated over
 * just this card would double up on the same effect rather than add one.
 */
export default function ProcessScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.5 && rect.bottom > 0) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "50% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="mt-16 md:mt-20">
      <div className="relative h-[420px] overflow-hidden rounded-lg border border-ash bg-room-2 md:h-[480px]">
        <div className="relative flex h-full flex-col md:flex-row">
          <div className="relative z-10 flex flex-1 flex-col justify-center p-8 md:p-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-glow">Also on the table</p>
            <h3 className="mt-4 max-w-sm font-display text-[clamp(1.6rem,3.4vw,2.2rem)] leading-[1.05] text-paper text-balance">
              Yes, it can do this too.
            </h3>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-fog">
              Most local business sites don&apos;t need a real-time 3D scene — and I won&apos;t sell you one you
              don&apos;t need. But when a project calls for something heavier, full interactive WebGL is genuinely on
              the table, not a stock template with a video background.
            </p>
          </div>

          <div className="relative flex-1">
            {shouldLoad ? (
              <SplineScene scene={SPLINE_SCENE_PATH} className="h-full w-full" />
            ) : (
              <div className="h-full w-full" aria-hidden />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
