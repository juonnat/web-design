# Julian Hamoui — web design site

Personal business site. Next.js 16 (App Router) + TypeScript + Tailwind v4 + Framer Motion, deployable to Vercel with zero config.

## Hero frame sequence

The hero is a scroll-scrubbed image sequence drawn to `<canvas>` (not an MP4 — video seeking mid-scroll stutters on mobile Safari). Everything about it is centralized in **`lib/hero-frames-config.ts`**:

```ts
export const HERO_FRAMES = {
  path: "/frames/",
  prefix: "ezgif-frame-",
  pad: 3,
  ext: "jpg",
  count: 201,
  ...
};
```

Frames live in `public/frames/ezgif-frame-001.jpg` … `ezgif-frame-201.jpg` (1280×720, extracted from the real orbit → atmosphere → dark room → laptop-opens clip). To swap in a re-export, just change the five values above to match the new filenames — nothing else in `components/HeroFrameSequence.tsx` needs to change.

**Payload:** 201 frames, 3.0MB total. Every 8th frame (~26 requests, roughly 300–500KB) loads first for a fast rough scrub; the rest fill in behind it in background batches. I couldn't run a live browser in the environment I built this in, so I haven't been able to confirm real-device scroll-scrub feel or network timing myself — worth checking at phone width (both on a real connection and in DevTools throttling) before calling this done.

## Contact form

`app/api/contact/route.ts` sends submissions via [Resend](https://resend.com). Needs:

- `RESEND_API_KEY` — provisioned automatically once the Vercel marketplace integration finishes installing (it was blocked on a one-time terms-acceptance step in the browser — see chat).
- `CONTACT_TO_EMAIL` (optional) — overrides where mail is delivered; otherwise falls back to `SITE.contactEmail` in `lib/site-config.ts`, which is currently a **placeholder guess, not a real inbox** — fix that before going live.
- `RESEND_FROM_EMAIL` (optional) — Resend's sandbox domain (`onboarding@resend.dev`) can only deliver to the email on the Resend account itself; verify a real sending domain in the Resend dashboard to receive mail anywhere else.

## Work section

`components/Work.tsx` has three placeholder slots — swap in real client sites (screenshot, name, one-line description, live URL) before shipping.

## Develop

```bash
npm install
npm run dev
```
