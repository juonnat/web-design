import type { AppData, Item, Situation } from "./types";

/*
  Wording corrections to built-in content, applied once to phones that stored
  the older wording (content version 3 or earlier). A correction only replaces
  text that still matches the old wording exactly, so anything edited on the
  phone is left alone. Her Answers are never corrected.

  Version 4: perspective fixes. In her answers "you" is Juju and "i/me" is her;
  some content rewritten from those answers had it flipped.
*/

interface TextFix {
  from: string;
  to: string;
}

/** Item text fixes, by item id (routine items, checklist items, note steps). */
const ITEM_FIXES: Record<string, TextFix> = {
  // Work hours on calls (her answer 3)
  "v2-wd-a-calls": {
    from: "On her calls: respect what she asks, so nothing gets in the way of her work",
    to: "On her calls: respect what she asks, so nothing gets in the way of my efforts to do interactive things with her",
  },
  "v2-g-work-s-1": {
    from: "Respect what she asks while she's on calls, so nothing interferes with her work.",
    to: "Respect what she asks while she's on calls, so nothing interferes with my efforts to do interactive things with her.",
  },
  // Bumping heads (her answer 8): I am the one who acts.
  "v2-bumped-s-1": {
    from: "She says “come here”: she needs love. Go hold her.",
    to: "If I need her: I ask her to come to me. “Come here.”",
  },
  "v2-bumped-s-2": {
    from: "She just looks at me: she needs me. Go to her.",
    to: "If I need love, or her: I just look at her.",
  },
  "v2-bumped-s-3": {
    from: "She starts a talk: I follow her lead.",
    to: "If I need a talk: I start it, and she'll follow.",
  },
  "v2-bumped-s-4": {
    from: "She says “can we speak”: I lead the talk.",
    to: "Or I say “can we speak”, and she'll lead.",
  },
  // Horse light date (her answer 9)
  "v2-dn-horse-s-1": { from: "How close she wanted me.", to: "How close I wanted her." },
  "v2-dn-horse-s-2": { from: "Her excitement.", to: "How excited I was." },
  // Intimate nights (her answer 6): "we get snacks/drinks"
  "v2-g-intimate-s-2": { from: "Have snacks and drinks ready.", to: "We get snacks and drinks." },
};

/** Note subtitle fixes, by note id. */
const SUBTITLE_FIXES: Record<string, TextFix> = {
  "v2-bumped": { from: "Her signals for getting close again.", to: "How I bring us back close." },
  // Her answer 6: "set up the rooms mood/energy" is addressed to me.
  "v2-g-intimate": { from: "Set the mood together.", to: "I set the mood." },
};

const fixItem = (it: Item): Item => {
  const f = ITEM_FIXES[it.id];
  return f && it.text === f.from ? { ...it, text: f.to } : it;
};

const fixNote = (n: Situation): Situation => {
  const f = SUBTITLE_FIXES[n.id];
  return {
    ...n,
    subtitle: f && n.subtitle === f.from ? f.to : n.subtitle,
    steps: n.steps.map(fixItem),
  };
};

/** Apply corrections for content older than version 4. */
export function applyCorrections(d: AppData, fromVersion: number): AppData {
  if (fromVersion >= 4) return d;
  const routine = { ...d.routine };
  for (const kind of ["weekday", "weekend"] as const) {
    routine[kind] = { ...routine[kind] };
    for (const b of ["morning", "afternoon", "evening", "night"] as const) {
      routine[kind][b] = routine[kind][b].map(fixItem);
    }
  }
  return {
    ...d,
    routine,
    checklist: d.checklist.map(fixItem),
    situations: d.situations.map(fixNote),
    guide: d.guide.map(fixNote),
    dateNotes: d.dateNotes.map(fixNote),
  };
}
