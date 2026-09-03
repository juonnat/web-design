/**
 * Tiny shared latch so the smooth-scroll layer knows when the intro has
 * let go of the page.
 *
 * A module latch rather than a custom event because the two components
 * mount independently — an event fired before SmoothScroll subscribed
 * would be missed forever, whereas a subscriber here is called
 * immediately if the intro is already done.
 */

let complete = false;
const waiting = new Set<() => void>();

export function isIntroComplete() {
  return complete;
}

export function markIntroComplete() {
  if (complete) return;
  complete = true;
  for (const cb of waiting) cb();
  waiting.clear();
}

/** Runs `cb` once the intro is done — synchronously if it already is. */
export function onIntroComplete(cb: () => void): () => void {
  if (complete) {
    cb();
    return () => {};
  }
  waiting.add(cb);
  return () => waiting.delete(cb);
}
