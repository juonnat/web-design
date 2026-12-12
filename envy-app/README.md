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
- **Fonts:** Fraunces (headings) and Figtree (text), via `next/font`. The app icon fetches
  Fraunces at build time and falls back to a plain serif if offline.
- **Design:** the client's brand (soft pink, cheetah accents) replaces the repo's dark house style.
  Kept from the house style: no shadows or blur, two motions only (tile press, sheet rise), and a
  static fallback for Reduce Motion.
