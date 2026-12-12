export type Block = "morning" | "afternoon" | "evening" | "night";
export const BLOCKS: Block[] = ["morning", "afternoon", "evening", "night"];

export type DayKind = "weekday" | "weekend";

export interface Item {
  id: string;
  text: string;
}

export type Routine = Record<DayKind, Record<Block, Item[]>>;

/** A titled card with numbered steps and an optional quote. Used for Situations, Her Guide and date notes. */
export interface Situation {
  id: string;
  title: string;
  subtitle: string;
  steps: Item[];
  /** A line to say or remember, shown large. */
  quote?: string;
}

export type NoteCollection = "situations" | "guide" | "dateNotes";

export type Repeat = "daily" | "weekdays" | "weekly" | "monthly" | "yearly";

export interface Reminder {
  id: string;
  title: string;
  note: string;
  repeat: Repeat;
  /** "HH:MM", 24-hour, local time */
  time: string;
  /** weekly: 0 = Sunday … 6 = Saturday */
  weekday?: number;
  /** monthly + yearly: day of month */
  day?: number;
  /** yearly: 1–12 */
  month?: number;
  /** Extra alert this many days early (0 = none) */
  headsUpDays: number;
}

export type Tier = "free" | "low" | "high";
export const TIERS: { id: Tier; label: string }[] = [
  { id: "free", label: "Free" },
  { id: "low", label: "Low budget" },
  { id: "high", label: "High budget" },
];

export const DRESS_LEVELS = ["Comfy", "Casual cute", "Dressed up", "Fancy"] as const;
export type Dress = (typeof DRESS_LEVELS)[number];

export interface DateIdea {
  id: string;
  tier: Tier;
  idea: string;
  dress: Dress;
  backup: string;
}

export interface Love {
  id: string;
  text: string;
  note: string;
}

/** A question I asked her and her answer, kept word for word. */
export interface Answer {
  id: string;
  question: string;
  answer: string;
}

/** A line I can say, kept word for word. */
export interface Script {
  id: string;
  label: string;
  text: string;
}

/** One phrase of the Go-To and why it matters. */
export interface Phrase {
  id: string;
  phrase: string;
  why: string;
}

/** The Overwhelmed section. Every string is mine, kept exactly as written. */
export interface Overwhelm {
  /** The Go-To line. The first "[blank]" is what's getting to me, the second is the minutes. */
  goTo: string;
  breakdown: Phrase[];
  /** During / Before scripts */
  scripts: Script[];
  /** Becomes a daily checklist item after "I fell short today". */
  fallShortAction: string;
}

export interface Checks {
  /** Local date "YYYY-MM-DD" the ids below belong to; anything older is ignored */
  date: string;
  done: string[];
}

export interface AppData {
  /** Backup file format. */
  version: 1;
  /** Which built-in content has been merged in; see migrate() in store.ts. */
  contentVersion: number;
  routine: Routine;
  situations: Situation[];
  guide: Situation[];
  dateNotes: Situation[];
  answers: Answer[];
  overwhelm: Overwhelm;
  checklist: Item[];
  reminders: Reminder[];
  drinks: Item[];
  dates: DateIdea[];
  loves: Love[];
  checks: Checks;
}
