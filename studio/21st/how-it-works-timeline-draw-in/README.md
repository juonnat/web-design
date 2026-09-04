# How-it-works timeline draw-in

Not a direct 21st search result — built to echo a pattern already in this
codebase (the intro overlay's own progress-bar rule/rule-fill) rather than
introduce a third "line fills in" idiom, after the pricing/nav searches
above set the theme for this pass ("animated, but tied to something the
site already does").

**What it does:** the hairline connecting each numbered step in the
"How it works" timeline draws itself in left-to-right, glow-colored, once
scrolled into view — staggered per segment so it reads as the timeline
assembling itself rather than three unrelated fades.

**Wired in:** `components/HowItWorks.tsx` renders `<DrawLine delay={...} />`
between step numbers, replacing a static `bg-ash` divider span.

**Also fixed here:** both this component and `components/RevealSection.tsx`
(used everywhere on the page) had a real hydration bug — branching the
rendered JSX shape directly on `useReducedMotion()`'s value, which that
hook can already resolve differently on the client's first paint than on
the server, throwing React error #418 for every reduced-motion visitor on
every page load. Fixed by keeping one JSX shape always and only reading
reduced-motion inside an effect, post-hydration. See the comments in both
files for the fuller "why."
