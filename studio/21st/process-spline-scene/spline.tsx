"use client";

import { Suspense, lazy } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface SplineSceneProps {
  scene: string;
  className?: string;
}

/**
 * Lazy-loaded so the Spline runtime never touches the initial page bundle
 * — it's a separate chunk that only starts downloading once this
 * component actually mounts. ProcessScene.tsx additionally gates *that*
 * behind an IntersectionObserver, so it doesn't even mount until the
 * Process section is scrolled near.
 *
 * @splinetool/runtime references a handful of optional-feature assets
 * (Draco mesh decompression, boolean ops, physics) via
 * `new URL("...", import.meta.url)` that the published package doesn't
 * actually ship — Turbopack and webpack both try to resolve those at
 * build time regardless of whether a given scene ever needs them, and
 * fail outright since the files don't exist. Patched with a
 * `webpackIgnore` comment (see patches/@splinetool+runtime+2.0.36.patch)
 * so the bundler leaves those specific expressions as runtime-only
 * strings instead of trying to bundle them as assets. This scene doesn't
 * use any of those optional features, so nothing is actually missing at
 * runtime — the patch only changes what the *bundler* does, not what the
 * scene needs.
 */
export function SplineScene({ scene, className }: SplineSceneProps) {
  return (
    <Suspense
      fallback={
        <div className="flex h-full w-full items-center justify-center">
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-ash border-t-glow" />
        </div>
      }
    >
      <Spline scene={scene} className={className} />
    </Suspense>
  );
}
