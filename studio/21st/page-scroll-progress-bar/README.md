# Page scroll progress bar

21st search: "scroll progress bar top of page indicator"

Top matches (bundui's Scroll Progress Bar, Motion Primitives' Scroll
Progress by ibelick) are both built on framer-motion's `useScroll` +
spring pattern — already have that library, so rebuilt the idea directly
rather than pulling in a shadcn wrapper around code this small.

**What it does:** a 2px amber hairline fixed to the very top of the
viewport, filling left-to-right as you scroll the whole page —
window-level `useScroll` fed through a spring for the smooth-follow feel.
Reduced motion uses the raw scroll fraction with no spring (a spring's
overshoot is itself motion; this is informational, not decorative, so it
stays but loses the bounce).

**Wired in:** `app/layout.tsx`, rendered once alongside `<Intro />`, above
`#site-root`.
