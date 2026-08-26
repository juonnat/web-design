/**
 * Single source of truth for the hero's frame sequence. Everything the
 * canvas needs to build a filename lives here — change these five values
 * to match a new export instead of touching the component.
 *
 * Matches the real export at public/frames/ezgif-frame-001.jpg …
 * ezgif-frame-201.jpg (1280x720, orbit → atmosphere → dark room → laptop
 * opens and glows).
 */
export const HERO_FRAMES = {
  path: "/frames/",
  prefix: "ezgif-frame-",
  pad: 3,
  ext: "jpg",
  count: 201,
  sourceWidth: 1280,
  sourceHeight: 720,
  // Frame shown for the static fallback (prefers-reduced-motion): the
  // laptop fully open and lit, since that's the payoff of the sequence.
  staticFrameIndex: 200,
  // Every Nth frame loaded in the first pass, so scrubbing is usable fast;
  // the rest fill in behind it. 8 => ~25 requests before scrub is live.
  roughLoadStride: 8,
  // Scroll distance (px) consumed per frame while the hero is pinned.
  // 18 * 200 = ~3600px, roughly 4-5 viewport-heights on a typical laptop
  // screen. Was 45 (~10 viewport-heights) — that was too much scroll for
  // how little the foreground did; tightened once the foreground (label,
  // headline, subhead) started actually animating against progress too.
  pxPerFrame: 18,
};

export function frameSrc(index: number): string {
  const num = String(index + 1).padStart(HERO_FRAMES.pad, "0");
  return `${HERO_FRAMES.path}${HERO_FRAMES.prefix}${num}.${HERO_FRAMES.ext}`;
}
