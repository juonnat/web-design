"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { INTRO_EXIT_AT, INTRO_LABEL, INTRO_LINES, INTRO_TIMING, INTRO_TOTAL } from "@/lib/intro-config";
import { markIntroComplete } from "@/lib/intro-state";
import { subscribeHeroRoughProgress } from "@/lib/hero-load-state";

// Keys that would otherwise scroll the page behind the overlay.
const SCROLL_KEYS = new Set([
  " ",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
]);

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/**
 * Full-screen opening sequence.
 *
 * The choreography lives in CSS keyframes (see globals.css), not in JS.
 * That is deliberate: the overlay is server-rendered, so the reveal starts
 * at first paint instead of waiting on hydration, and — more importantly —
 * the exit wipe is a CSS animation too, so the page uncovers itself even
 * if the JS bundle is slow, fails, or never hydrates at all.
 *
 * JS is responsible only for the things CSS cannot do: holding scroll and
 * focus while the sequence runs, counting the percentage, and unmounting
 * the overlay afterwards so it costs nothing for the rest of the visit.
 */
export default function Intro() {
  const [finishedState, setFinished] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  // Read during render rather than in an effect, so a reduced-motion
  // visitor never gets a mounted overlay at all. The server snapshot is
  // `false` because there is no media query to read there — CSS hides the
  // overlay before paint, so nothing flashes in the gap before hydration.
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    useCallback(() => window.matchMedia(REDUCED_MOTION_QUERY).matches, []),
    useCallback(() => false, []),
  );

  useEffect(() => {
    // Reduced motion: no sequence, no scroll lock, no focus trap — the
    // homepage is simply there, and the smooth-scroll layer is released
    // immediately.
    if (prefersReducedMotion) {
      markIntroComplete();
      return;
    }

    let finished = false;
    let raf = 0;

    const siteRoot = document.getElementById("site-root");
    const blockEvent = (e: Event) => e.preventDefault();
    const blockKeys = (e: KeyboardEvent) => {
      if (SCROLL_KEYS.has(e.key)) e.preventDefault();
    };

    function unlock() {
      window.removeEventListener("wheel", blockEvent);
      window.removeEventListener("touchmove", blockEvent);
      window.removeEventListener("keydown", blockKeys);
      siteRoot?.removeAttribute("inert");
    }

    function finish() {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      unlock();
      markIntroComplete();
      setFinished(true);
    }

    // Scheduled before anything is locked, on purpose: if any later line
    // in this effect throws, these timers have already been queued and the
    // page still frees itself.
    const failsafe = window.setTimeout(finish, INTRO_TIMING.failsafe);
    const normal = window.setTimeout(finish, INTRO_TOTAL);

    // A refresh restores the old scroll offset, which would wipe away to
    // reveal the middle of the page. Start the visit where the intro says.
    window.scrollTo(0, 0);

    // Pointer input is already blocked by the overlay itself; these cover
    // wheel, touch and keyboard scrolling. Deliberately no `overflow:
    // hidden` on <html> — that collapses the scrollbar on platforms with
    // classic scrollbars and shifts the whole page sideways.
    window.addEventListener("wheel", blockEvent, { passive: false });
    window.addEventListener("touchmove", blockEvent, { passive: false });
    window.addEventListener("keydown", blockKeys);
    // Keeps focus out of the page underneath while it is covered.
    siteRoot?.setAttribute("inert", "");

    // The counter and bar now track real hero-frame loading progress
    // (see lib/hero-load-state.ts) instead of a fixed timer — a "loading
    // screen" that counts up on a clock regardless of whether anything
    // actually loaded isn't one. `target` is the real fraction reported by
    // HeroFrameSequence; `shown` eases toward it each frame so the readout
    // still feels like a continuous count rather than jumping in the
    // handful of discrete steps progress actually arrives in, while never
    // displaying more progress than has genuinely happened.
    let target = 0;
    const unsubscribeProgress = subscribeHeroRoughProgress((f) => {
      target = f;
    });

    // From here on JS owns the fill's transform every frame — hand off
    // from the CSS keyframe that filled it during the pre-hydration
    // window, so the two don't fight over the same property.
    if (fillRef.current) fillRef.current.style.animation = "none";

    let shown = 0;
    function tick() {
      shown += (target - shown) * 0.15;
      if (target >= 1 && 1 - shown < 0.003) shown = 1;
      const pct = Math.round(shown * 100);

      const counterNode = counterRef.current;
      if (counterNode) counterNode.textContent = String(pct);
      const fillNode = fillRef.current;
      if (fillNode) fillNode.style.transform = `scaleX(${shown})`;

      if (shown < 1 || target < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(failsafe);
      window.clearTimeout(normal);
      cancelAnimationFrame(raf);
      unsubscribeProgress();
      unlock();
    };
  }, [prefersReducedMotion]);

  // Unmounted once the wipe is over, so the overlay costs nothing —
  // no element, no listeners, no compositor layer — for the rest of the visit.
  if (prefersReducedMotion || finishedState) return null;

  return (
    <div
      className="intro"
      role="status"
      aria-label="Loading"
      style={
        {
          "--intro-label-delay": `${INTRO_TIMING.labelDelay}ms`,
          "--intro-label-duration": `${INTRO_TIMING.labelDuration}ms`,
          "--intro-line-delay": `${INTRO_TIMING.lineDelay}ms`,
          "--intro-line-stagger": `${INTRO_TIMING.lineStagger}ms`,
          "--intro-line-duration": `${INTRO_TIMING.lineDuration}ms`,
          "--intro-progress-delay": `${INTRO_TIMING.progressDelay}ms`,
          "--intro-progress-duration": `${INTRO_TIMING.progressDuration}ms`,
          "--intro-exit-at": `${INTRO_EXIT_AT}ms`,
          "--intro-exit-duration": `${INTRO_TIMING.exitDuration}ms`,
        } as React.CSSProperties
      }
    >
      {/* Without JS there is no unmount step, and no counter — the CSS
          sequence still plays and still wipes away, but hide it outright
          rather than leave a stalled "0%" on screen. */}
      <noscript>
        <style>{`.intro{display:none!important}`}</style>
      </noscript>

      <div className="intro__inner">
        <p className="intro__label" aria-hidden>
          {INTRO_LABEL}
        </p>

        <div className="intro__lines" aria-hidden>
          {INTRO_LINES.map((line, i) => (
            <span className="intro__mask" key={line.text} style={{ "--i": i } as React.CSSProperties}>
              <span className="intro__line">
                {line.text}
                {line.accent ? <em className="intro__accent">{line.accent}</em> : null}
              </span>
            </span>
          ))}
        </div>

        <div className="intro__meta" aria-hidden>
          <span className="intro__rule">
            <span ref={fillRef} className="intro__rule-fill" />
          </span>
          <span className="intro__count">
            <span ref={counterRef}>0</span>
            <i className="intro__pct">%</i>
          </span>
        </div>
      </div>
    </div>
  );
}
