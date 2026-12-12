import type { Overwhelm } from "./types";

/*
  My Overwhelmed scripts, word for word. Do not correct spelling, case or
  punctuation here. In the Go-To, the first "[blank]" is what's getting to me
  and the second is the minutes; the page fills them in.
*/
export const NOT_SURE_ID = "ov-s3";
export const FELL_SHORT_ITEM_ID = "ov-fell-short";

export function seedOverwhelm(): Overwhelm {
  return {
    goTo: "I'm sorry for how i came off just now that's not who i said id be im letting [blank] get to me and it came out on you it's not your fault i love you i need [blank] minutes and i'll come right back",
    breakdown: [
      { id: "ov-b1", phrase: "im sorry for how i came off", why: "me owning it" },
      { id: "ov-b2", phrase: "that's not who i said id be", why: "me tying it to my promises" },
      { id: "ov-b3", phrase: "the car / work / stress", why: "names the cause of it" },
      { id: "ov-b4", phrase: "it's not your fault", why: "takes the blame of reaction off her" },
      { id: "ov-b5", phrase: "I love you i'll come right back", why: "says i'm coming back" },
    ],
    scripts: [
      { id: "ov-s1", label: "her", text: "Baby before we start or continue i want to say i'm overwhelmed idk if it's only that but can we work through this together or can you lead us right now" },
      { id: "ov-s2", label: "simple", text: "i'm getting overwhelmed i don't wanna say something wrong can i take 5 minutes and come back to you" },
      { id: NOT_SURE_ID, label: "not sure", text: "idk what exactly i'm feeling but its a lot can i get a few minutes so i can come back present" },
      { id: "ov-s4", label: "reassurance", text: "i'm not pulling away from you i think i'm overwhelmed maybe i can take 5 minutes to calm down and come back" },
      { id: "ov-s5", label: "accountability", text: "i feel myself shutting down and i dont want to do that to you can i take a few minutes to reset" },
      { id: "ov-s6", label: "grown/mature", text: "i want to handle this the way i said i would i think i need 5 minutes to get back to that version of myself" },
    ],
    fallShortAction: "next time i'll tell you before i shut down.",
  };
}

/** Quick picks for the Go-To's first blank: label shown, words dropped in. */
export const CAUSES = [
  { label: "car", fill: "the car" },
  { label: "work", fill: "work" },
  { label: "stress", fill: "stress" },
];

export const MINUTES = [5, 10, 15, 20, 30];

/*
  Name the feeling: each sign I notice votes for feelings; the top one wins,
  ties going to the earlier feeling in this list. No camera, no AI, just this table.
*/
export const FEELINGS = [
  { word: "overwhelmed", say: "overwhelmed" },
  { word: "shut down", say: "shutting down" },
  { word: "frustrated", say: "frustrated" },
  { word: "anxious", say: "anxious" },
  { word: "embarrassed", say: "embarrassed" },
  { word: "drained", say: "drained" },
] as const;
export type Feeling = (typeof FEELINGS)[number]["word"];

export const SIGNS: { id: string; label: string; votes: Partial<Record<Feeling, number>> }[] = [
  { id: "quiet", label: "Going quiet", votes: { "shut down": 2, drained: 1 } },
  { id: "short", label: "Short answers", votes: { frustrated: 2, "shut down": 1 } },
  { id: "snap", label: "Snapping", votes: { frustrated: 2, overwhelmed: 1 } },
  { id: "jaw", label: "Tense jaw", votes: { frustrated: 2, anxious: 1 } },
  { id: "eyes", label: "Avoiding eye contact", votes: { embarrassed: 2, "shut down": 1 } },
  { id: "restless", label: "Restless", votes: { anxious: 2, overwhelmed: 1 } },
  { id: "focus", label: "Can't focus", votes: { overwhelmed: 2, drained: 1 } },
];

/** One feeling for the signs tapped, or null if none. */
export function nameFeeling(signIds: string[]): (typeof FEELINGS)[number] | null {
  if (signIds.length === 0) return null;
  const score = new Map<Feeling, number>();
  for (const s of SIGNS) {
    if (!signIds.includes(s.id)) continue;
    for (const [f, n] of Object.entries(s.votes) as [Feeling, number][]) score.set(f, (score.get(f) ?? 0) + n);
  }
  let best: (typeof FEELINGS)[number] | null = null;
  for (const f of FEELINGS) if ((score.get(f.word) ?? 0) > (best ? (score.get(best.word) ?? 0) : 0)) best = f;
  return best;
}

/** The "not sure" line with the feeling added on the end, my wording untouched. */
export const withFeeling = (text: string, say: string) => `${text} i think i'm ${say}`;

/** Fill the Go-To's blanks: the first with the cause, the second with the minutes. */
export function fillGoTo(goTo: string, cause: string, minutes: number): { text: string; filled: boolean }[] {
  const parts = goTo.split("[blank]");
  const out: { text: string; filled: boolean }[] = [];
  parts.forEach((p, i) => {
    if (p) out.push({ text: p, filled: false });
    if (i < parts.length - 1) out.push({ text: i === 0 ? cause || "___" : i === 1 ? String(minutes) : "___", filled: true });
  });
  return out;
}
