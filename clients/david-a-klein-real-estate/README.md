# David A. Klein Real Estate, Ltd.

Marketing site for a real Bethlehem, PA residential real estate brokerage.
Standalone Next.js project (not built from the `business-model` template,
which is scoped to tattoo/piercing shops) — content lives in
`lib/business.ts`.

## Data confidence

Sourced from the firm's public Google Maps listing:

- Address, phone, rating (4.4), and review count (48) — confirmed.
- Weekday hours — the listing only confirmed "closes 5 PM"; opening time
  (9 AM) and the Mon–Fri range are a reasonable placeholder, **not
  confirmed**. Weekend hours are unknown, shown as "by appointment."
- Team: only David Klein (owner, per the business name) and Betty (named
  directly in a client review as a listing agent) are attested. Titles/bios
  beyond that are reasonable placeholders — verify before this goes live for
  the client.
- Review quotes are paraphrased from the two review snippets visible on the
  listing, not reproduced verbatim, and attributed generically as "Google
  Review" (no reviewer names were available).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
