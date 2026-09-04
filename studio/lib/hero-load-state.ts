/**
 * Shared, subscribable progress for the hero frame sequence's "rough set"
 * — the sparse first pass of frames (see roughLoadStride in
 * hero-frames-config.ts) that's enough to scrub the hero usably. The
 * intro's progress readout and the intro's exit gating both read this, so
 * what the loading screen reports is the same thing that determines
 * whether scrolling into the hero right after the intro will be smooth.
 *
 * Module-level latch, same reasoning as intro-state.ts: HeroFrameSequence
 * and Intro mount independently, and a subscriber that attaches after
 * progress has already reached 1 still needs to be told immediately.
 */

let fraction = 0;
const subscribers = new Set<(f: number) => void>();

export function reportHeroRoughProgress(loaded: number, target: number) {
  const next = target > 0 ? Math.min(1, loaded / target) : 1;
  if (next <= fraction) return;
  fraction = next;
  for (const cb of subscribers) cb(fraction);
}

export function getHeroRoughProgress() {
  return fraction;
}

/** Calls `cb` immediately with the current value, then on every update. */
export function subscribeHeroRoughProgress(cb: (f: number) => void): () => void {
  subscribers.add(cb);
  cb(fraction);
  return () => subscribers.delete(cb);
}
