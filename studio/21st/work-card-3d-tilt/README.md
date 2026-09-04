# Work card 3D tilt

21st search: "3d tilt card hover perspective mouse"

Motion Primitives' Tilt (ibelick) and tom_ui's Tilt Card both confirmed
the standard approach: pointer-position-relative-to-card-center driving
rotateX/rotateY through a spring. Rebuilt by hand rather than installing —
same framer-motion primitives (`useMotionValue`/`useSpring`) already used
elsewhere in this project (MagneticButton, ScrollProgress).

**What it does:** Work cards lean in 3D toward wherever the cursor is
inside them, spring back flat on mouse leave. Mouse-only by construction
(pointer move doesn't fire meaningfully on touch) and gated behind the
same hover+reduced-motion checks CursorGlow/PricingCard/MagneticButton
already use — the listener is never attached for those visitors.

**Wired in:** `components/Work.tsx` wraps each project card's `<button>`
in `<TiltCard>`; the per-card stagger margin (`lg:-mt-8` etc.) moved from
the button onto `TiltCard`'s own `className` since it's now the outer
grid item.
