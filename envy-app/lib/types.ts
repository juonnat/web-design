export type Block = "morning" | "afternoon" | "evening" | "night";
export const BLOCKS: Block[] = ["morning", "afternoon", "evening", "night"];

export type DayKind = "weekday" | "weekend";

export interface Item {
  id: string;
  text: string;
}

export type Routine = Record<DayKind, Record<Block, Item[]>>;

export interface Situation {
  id: string;
  title: string;
  subtitle: string;
  steps: Item[];
}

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

export interface Checks {
  /** Local date "YYYY-MM-DD" the ids below belong to; anything older is ignored */
  date: string;
  done: string[];
}

export interface AppData {
  version: 1;
  routine: Routine;
  situations: Situation[];
  checklist: Item[];
  reminders: Reminder[];
  drinks: Item[];
  dates: DateIdea[];
  loves: Love[];
  checks: Checks;
}
