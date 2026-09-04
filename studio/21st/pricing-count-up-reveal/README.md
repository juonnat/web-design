# Pricing count-up reveal

21st search: "animated number counter price reveal count up"

Considered `shadcnspace/number-ticker-02` (needs `@number-flow/react`) and
`unlumen/count-up` (needs `motion/react` + `react-use-measure`) — both add
dependencies this project doesn't have. Rebuilt the same idea by hand with
framer-motion, which is already installed.

**What it does:** each price on the Pricing section counts up from $0 to
its real value the first time it scrolls into view (once, not on
re-scroll). Reduced motion shows the final value immediately.

**Wired in:** `components/Pricing.tsx` renders `<PriceCounter to={...} />`
for each tier; the Full Production range renders two side by side.
