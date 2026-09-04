# Nav scroll-spy sliding indicator

21st search (MCP `mcp__21st__search`): "scroll spy navigation sliding
active indicator underline"

Top match was `ddoemonn/scroll-spy` (IntersectionObserver-driven active
section tracking + an animated sliding pill, with a `useScrollSpy` hook) —
couldn't retrieve its code (today's free retrieval quota was already spent
earlier in the session), so this is a hand-built equivalent using the
same well-known framer-motion `layoutId` "shared layout" technique rather
than a blind reimplementation.

**What it does:** an `IntersectionObserver`-based `useActiveSection` hook
tracks which page section (`#work`, `#process`, `#pricing`, `#contact`) is
currently in view; the active nav link gets a `layoutId`-shared underline
that smoothly slides between links as you scroll, instead of snapping.
Reduced motion collapses the transition to instant (duration: 0).

**Wired in:** the whole thing lives in `components/Nav.tsx` — this
snapshot is the full file, not an isolated component.
