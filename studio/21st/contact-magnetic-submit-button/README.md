# Contact magnetic submit button

Reused pattern, not sourced fresh from 21st this pass — this is the same
magnetic-drift technique already proven out (and bug-fixed for erratic
fast-mouse-movement overshoot) on the ClearView demo sites earlier this
session, adapted here to this project's own tokens.

**What it does:** the contact form's submit button drifts toward the
cursor within a small radius on hover, then settles back with spring
physics. The button itself also morphs into a glow-outlined "Sent" state
with a checkmark on success, via a small `AnimatePresence` swap in
`Contact.tsx` (not a separate component).

**Wired in:** `components/Contact.tsx` wraps the submit `<button>` in
`<MagneticButton>`.
