# Process section — Spline 3D scene (removed)

**Removed from the live site** after shipping — you asked to get rid of
it. `components/ProcessScene.tsx`, `components/ui/spline.tsx`,
`public/scene.splinecode`, the `@splinetool/*` packages, the
`patch-package` patch, and the `--webpack` build-script override were all
reverted/uninstalled; `HowItWorks.tsx` no longer renders it. This folder
stays as the record of what was tried, what actually broke, and how it
was fixed — kept for the next time this comes up, not because anything
here is still wired into the site.

---

You handed me the full 21st component prompt directly for this one
(`ibelick`'s Spline Scene demo + Spotlight + shadcn Card), so unlike every
other addition in this folder, this wasn't a search — real dependencies
installed as instructed: `@splinetool/react-spline`, `@splinetool/runtime`.

**The real problem, and the real fix:** `@splinetool/runtime@2.0.36`
(current latest, actively published — 14 releases in the 3 days before
this) references a handful of optional-feature assets — Draco mesh
decompression, boolean ops, physics — via `new URL("...",
import.meta.url)`, e.g. `../libs/draco/draco_decoder.wasm`,
`boolean_wasm_bg.wasm`. Confirmed by unpacking the npm tarball for several
recent versions directly: none of them ship those files. That's not
actually unusual — three.js's own `DRACOLoader` has never bundled its
decoder either, by design; you're expected to host it yourself. The real
issue is that Turbopack and webpack both try to *statically* resolve
that `new URL()` call at build time regardless of whether the code path
ever runs, and fail the whole build when the referenced file doesn't
exist — confirmed identically under `next build` (Turbopack, this
project's default) and `next build --webpack`.

The fix: patched `node_modules/@splinetool/runtime`'s built files to add
a `/* webpackIgnore: true */` comment on each of those `new URL()` calls
— a real, standard technique for telling a bundler "don't try to inline
this as a build asset, leave it as a runtime expression." webpack
respects it; **Turbopack currently does not** — tested directly, same
error persists under Turbopack even with the comment in place. So this
project's `dev` and `build` scripts now pass `--webpack` explicitly (see
`package.json`) until either Turbopack adds equivalent support or
`@splinetool/runtime` ships the missing assets upstream. `next start`
doesn't take a bundler flag — it just serves whatever `next build`
produced, so no change needed there.

The patch itself is captured with `patch-package` at
`patches/@splinetool+runtime+2.0.36.patch` and reapplies automatically on
every `npm install` via the `postinstall` script — it does *not* live
only in this folder's copy, that copy is just for the record.

**What it does:** a card at the end of the Process section — real,
honest copy on the left ("most local business sites don't need this, and
I won't sell you one you don't need"), your live Spline scene rendered
through the actual `<Spline>` React component (a real `<canvas>`, WebGL)
on the right, using `public/scene.splinecode` (the file you dropped into
`Media/`, copied into `public/` so it's servable). Gated behind an
`IntersectionObserver` (50% rootMargin) plus the component's own
`Suspense` boundary, so nothing about this loads until the section is
scrolled near — kept from the first pass, since a live 3D scene is
genuinely heavy and this project spent real effort earlier fixing
hero-load jank.

Kept from the original prompt's spirit but adapted: skipped the demo's
`Spotlight` component (this project's `CursorGlow` already does the
identical cursor-follow-glow job with reduced-motion/touch handling
proven out elsewhere, so reused that instead of a near-duplicate — it
wraps the whole Process section already, so `ProcessScene` doesn't nest
a second one); skipped the shadcn `Card` primitive (no shadcn tokens like
`bg-card` exist in this project, so the card surface is built from this
project's own tokens directly).

**Verified:** clean typecheck, clean `npm run build` (webpack), a real
`<canvas>` renders in the DOM once scrolled to, the scene file request
actually fires and succeeds, zero console/runtime errors on both desktop
and mobile.

**Wired in:** `components/HowItWorks.tsx` renders `<ProcessScene />`
after the three-step timeline. `components/ui/spline.tsx` is the
lazy-loaded wrapper; `components/ProcessScene.tsx` is the actual card.
