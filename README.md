# web-design

Building websites for real, small local businesses that don't have one — plus the
templates and reference builds those sites get built from.

House visual/motion style for anything new built here lives in [`CLAUDE.md`](./CLAUDE.md).

## Layout

```text
/templates   reusable starting points — no single client's real data lives here
/clients     live sites for real, named businesses
/new-leads   cold-call mockups built from a template, ahead of any client sign-off
/.claude     assistant config (skills, agent settings) — not a project folder
```

## `/templates`

Copy one of these, fill in the real business's details, and deploy — that's the
whole workflow for a new lead or client site.

### `business-model`

The config-swap template for tattoo & piercing studios. Everything specific to
one shop lives in a single file:

```text
templates/business-model/config/business-model.ts
```

To spin up a new site:

1. Copy the `business-model` folder to a new slug (e.g. `new-leads/some-shop` or
   `clients/some-shop`).
2. Fill in `config/business-model.ts` — name, address, phone, hours, artists,
   reviews, socials. Only put in facts you've actually confirmed; leave the rest
   as the honest defaults (e.g. `"Call to confirm"` for unresearched hours)
   rather than inventing anything.
3. Swap real photography into `public/` where you have it — everything else
   renders as a clearly-labeled placeholder until you do.
4. `npm install && npm run dev` to check it, then deploy.

Every page, the nav, the footer, and the booking flow read from that one config
object, so no other file needs touching for a new shop. `new-leads/*` and most
of `/clients` are instances of this template.

**Known gotcha:** each `new-leads/*` folder's `node_modules` is a symlink back
to `templates/business-model/node_modules` (disk can't hold ~30 real copies of
it). Never run `npm install` inside one of those folders directly — it'll
silently turn the symlink into a real duplicate.

### `ai-saas`

Reference build ("Kiln," a fictional AI-agent-runtime marketing site) — the
fullest, most polished expression of the house style in this repo: full-bleed
warm-dark canvas, cream type, ember-as-credit-only, dashed hairlines, one
filled surface per screen, a React Three Fiber hero. Not config-swappable like
`business-model` — it's the visual bar new sites should be checked against, not
a thing you copy-and-fill.

### `clearview-quick-shot` / `clearview-medium` / `clearview-pressure-washing`

Reference builds for sales use, not a client — three separate sites for a
single fictional pressure-washing business ("ClearView Pressure Washing"),
each built to literally show a prospect what one pricing tier gets them,
per the client-asset-intake tier spec:

| Site | Tier | What it has |
| --- | --- | --- |
| `clearview-quick-shot` | Quick Shot ($250) | Single page: hero, services, contact form. No logo mark (business name is the wordmark), no portfolio, no testimonials. |
| `clearview-medium` | Medium ($450) | Multi-page (`/`, `/work`): adds a real logo (droplet mark + wordmark), a portfolio page, and a testimonials placeholder. |
| `clearview-pressure-washing` | Full Production ($750-1000) | Everything in Medium, in one long scroll, plus photography/video/AI-assistant callouts and a live chat widget mockup. |

All three share the same light navy/white/spray-blue brand — deliberately
not the house ORYZO palette, see `app/globals.css` for why — and the same
Unsplash-sourced photography (credited in each site's `Portfolio.tsx`/
`page.tsx`). Safe to reuse indefinitely across prospect conversations;
nothing about any of them ties to a real business.

Live: [clearview-quick-shot.vercel.app](https://clearview-quick-shot.vercel.app) ·
[clearview-medium.vercel.app](https://clearview-medium.vercel.app) ·
[clearview-pressure-washing.vercel.app](https://clearview-pressure-washing.vercel.app)

### `scroll-frame-animation`

A standalone, single-HTML-file scroll-scrubbed image-sequence animation
(`index.html`). Its own lightweight "config" is a `FRAME_CONFIG` object at the
top of the file (frame folder, filename pattern, frame count, overlay copy) —
edit that and drop in a numbered frame sequence to reuse the technique
elsewhere. `a1.html` / `a1-frames/` is the instance built for A1 Gallery's
scroll-pinned needle hero.

## `/clients`

Live sites for real, named businesses. Real content, not templated leads.

| Folder | Business | What it is | Live URL |
| --- | --- | --- | --- |
| `a1gallery` | A1 Gallery | Private tattoo studio, Allentown, PA | [a1gallery.vercel.app](https://a1gallery.vercel.app) |
| `botanica-chango` | Botanica Chango Spiritual Wonders | Religious & spiritual supply store, Allentown, PA | [botanica.vercel.app](https://botanica.vercel.app) |
| `cholos-garage` | Cholo's Garage | Auto repair shop (37 years in business), Bethlehem, PA | [cholos-garage.vercel.app](https://cholos-garage.vercel.app) |
| `david-a-klein-real-estate` | David A. Klein Real Estate, Ltd. | Residential real estate brokerage, Bethlehem, PA | [david-a-klein-real-estate.vercel.app](https://david-a-klein-real-estate.vercel.app) |
| `ink-novation` | Ink Novation | Tattoo studio, three resident artists, Allentown, PA | not yet deployed |
| `paradise-kafe` | Paradise Kafe | Coffee shop, Bethlehem, PA | [paradise-kafe.vercel.app](https://paradise-kafe.vercel.app) |

## `/new-leads`

Cold-call mockups for prospective tattoo/piercing clients, built from
`templates/business-model` with real public business info but **no owner
sign-off yet** — these are pitches, not confirmed sites. A handful have been
pushed live to Vercel to send as a preview link; most haven't been deployed at
all. Treat deploying any of these, or representing one to the business as
finished, as something to confirm first, not something to assume.
