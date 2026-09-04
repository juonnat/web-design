# Scramble text on section labels

21st search: "text scramble decrypt glitch reveal heading"

rmahammad's Decrypt Text was the closest match ("SSR-readable and
reduced-motion safe" — exactly the bar this needed to clear). Rebuilt
rather than installed, using the exact hydration-safe technique already
established this session: render the real final text as the literal
first-paint content (identical on server and client), then in a
post-mount effect only, temporarily overwrite it with resolving glyphs
via `ref.current.textContent` before settling back — same imperative
pattern as the intro's own percentage counter, never a JSX-shape branch
on `useReducedMotion()`.

**What it does:** the small mono "eyebrow" label above each section
heading (Work, How it works, What I do, Pricing, Contact) scrambles
through random glyphs on mount before resolving to the real word,
character by character, left to right. Reserved for these labels
specifically — they already read as system-readout text (uppercase, mono,
glow-colored), so a decrypt effect fits the voice; the big Fraunces
display headlines next to them stay untouched, still the actual weight on
the page. Reduced motion skips the effect and shows the final text
immediately.

**Wired in:** `components/Work.tsx`, `HowItWorks.tsx`, `WhatIDo.tsx`,
`Pricing.tsx`, and `Contact.tsx` each replace their eyebrow label's plain
text with `<ScrambleText text="..." />`.
