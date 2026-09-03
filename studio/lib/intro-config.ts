/**
 * Everything the intro says and how fast it says it, in one place.
 *
 * The copy is the site's own brand line — the same sentence the hero
 * resolves to, with the amber "yet." carried over so the intro reads as
 * the opening beat of the homepage rather than a separate splash screen.
 */

export type IntroLine = {
  text: string;
  /** Rendered in the glow accent, italic — keep it to one short word. */
  accent?: string;
};

export const INTRO_LABEL = "Lehigh Valley, PA";

export const INTRO_LINES: IntroLine[] = [
  { text: "Julian Hamoui" },
  { text: "Websites for businesses" },
  { text: "that don't have one ", accent: "yet." },
];

/**
 * Timings in milliseconds. These are the single source of truth: the
 * component writes them onto the overlay as CSS custom properties, so the
 * keyframes and the JS orchestration can never drift apart.
 */
export const INTRO_TIMING = {
  labelDelay: 120,
  labelDuration: 600,

  lineDelay: 260,
  lineStagger: 110,
  lineDuration: 900,

  progressDelay: 320,
  progressDuration: 1500,

  /** Beat of stillness after the counter hits 100 before the wipe. */
  hold: 420,
  exitDuration: 950,

  /**
   * Hard ceiling. If anything above misbehaves, the overlay is torn down
   * and the page unlocked at this mark no matter what. Must stay
   * comfortably longer than the real sequence (~3.2s).
   */
  failsafe: 6000,
} as const;

/** When the wipe starts — after the slowest of the two tracks, plus the hold. */
export const INTRO_EXIT_AT =
  Math.max(
    INTRO_TIMING.lineDelay + INTRO_TIMING.lineStagger * (INTRO_LINES.length - 1) + INTRO_TIMING.lineDuration,
    INTRO_TIMING.progressDelay + INTRO_TIMING.progressDuration,
  ) + INTRO_TIMING.hold;

/** Total wall-clock length of the sequence, exit included. */
export const INTRO_TOTAL = INTRO_EXIT_AT + INTRO_TIMING.exitDuration;
