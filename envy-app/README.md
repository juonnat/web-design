# Envy

A personal playbook as an installable iPhone web app. Next.js 16, Tailwind 4, TypeScript.
All data lives in the phone's localStorage; nothing is stored on a server.

## Run

```
npm install
npm run build && npm start     # production, with offline support (service worker)
npm run dev                    # development, no service worker
```

## Deploy to Vercel

Import the repo in Vercel and set **Root Directory** to `envy-app`. No environment variables.

## Notes

- **Data is per web address.** The codespace preview and the Vercel site keep separate data.
  Move it with Backup → Export, then Restore on the other one.
- **Calendar:** "Add to iPhone Calendar" opens `/api/calendar`, which turns the reminders
  (sent in the URL, not stored) into an `.ics` with alerts. Re-adding creates duplicates, so delete
  the old Envy events first.
- **Passcode:** six digits, set on first open. Stored only as a salted PBKDF2-SHA256 hash in
  localStorage. It locks the app on this phone; it does not encrypt data, and the built-in starting
  content (`lib/seed.ts`) is public in this repo and on the site.
- **Adding built-in content:** bump `CONTENT_VERSION` in `lib/seed.ts` and give each new item an id
  starting with `v<that number>-` (e.g. `v4-`). Existing phones receive them once, in place, without
  losing their edits (`migrate()` in `lib/store.ts`).
- **Her Answers** (`lib/answers-seed.ts`) are her replies kept word for word: never correct them.
- **Fonts:** Instrument Serif (headlines), Geist (interface), Geist Mono (numbers), via `next/font`.
  The app icon fetches Instrument Serif at build time and falls back to a plain serif if offline.
- **Design:** ink navy, warm Bone type, one deep-rose accent for progress, checked states and the one
  key action per screen (never text). Raised cards use soft shadows and controls use solid hairlines,
  at the client's request (both differ from the repo house style). Two motions only: the check-off
  and the sheet rise; Reduce Motion turns both off.
