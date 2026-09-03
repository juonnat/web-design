# Boss Loop — Client Site QA Pass

Use at Day 8 of the build (§6), after pages are built and responsive pass is done —
NOT during wireframe/design direction. Paste into Claude Code once, in the client repo.

---

## Prompt

```
Spawn a team of worker sub-agents to fix issues on this client site, plus one
separate boss agent whose only job is to review and reject their work.

THE BAR (the boss grades against this exact checklist, nothing vaguer):
- Lighthouse: 90+ performance, 95+ accessibility on mobile
- Every form tested end-to-end, submission actually lands in an inbox
- Phone numbers are tap-to-call links
- Address links to Google Maps
- Meta titles + descriptions on every page
- Open Graph image set
- LocalBusiness schema markup implemented
- 404 page exists and isn't ugly
- Favicon set
- SSL active, www and non-www both resolve
- Tested on real mobile viewport widths (not just resize)
- No broken links, no console errors on any page
- Client's actual business name/photos/services used correctly throughout —
  no placeholder or lorem ipsum text remaining

WORKERS: split by real slices — e.g. one agent owns forms + integrations,
one owns SEO/meta/schema, one owns responsive/visual QA. Never two agents
in the same file at once.

BOSS: separate agent, did not write any of the code. Must actually run the
dev server and click through the site — not just read the diff. For each
checklist item: pass/fail, and if fail, exactly what's wrong and where.
Loop ends only when the boss passes every item, or after 3 rounds — if it's
not passing at round 3, stop and report what's still failing so I can look
at it myself instead of burning a 4th round.

Report token/usage cost after round 1 before continuing to round 2.
```

---

## Rules for using this
1. Never run it before the structural build is done — it's a polish pass, not a builder.
2. 3 round cap is already in the prompt. Don't raise it without checking round-1 cost first.
3. If the boss's first rejection is about something cosmetic (spacing, wording), the checklist
   above is doing its job — that's a real fail, not the "bar too weak" problem the technique warns about,
   because the checklist items are concrete, not vibes.
4. Skip this entirely for small single-page edits or Rescue-tier ($750) builds — not worth the token spend on that scope.
