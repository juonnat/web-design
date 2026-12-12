import type { Block, DayKind } from "./types";

export function blockFor(d: Date): Block {
  const h = d.getHours();
  if (h >= 5 && h < 12) return "morning";
  if (h >= 12 && h < 17) return "afternoon";
  if (h >= 17 && h < 21) return "evening";
  return "night";
}

/** After midnight still belongs to the night before, so Friday 1am is a weekday night, not a weekend one. */
export function dayKindFor(d: Date): DayKind {
  const ref = new Date(d);
  if (ref.getHours() < 5) ref.setDate(ref.getDate() - 1);
  const day = ref.getDay();
  return day === 0 || day === 6 ? "weekend" : "weekday";
}

/** Local calendar date, so checkboxes reset at the user's midnight rather than UTC's. */
export function dateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function dayOfYear(d: Date): number {
  const start = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d.getTime() - start.getTime()) / 86_400_000);
}

export const BLOCK_LABEL: Record<Block, string> = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
  night: "Night",
};

export const BLOCK_THIS: Record<Block, string> = {
  morning: "This morning",
  afternoon: "This afternoon",
  evening: "This evening",
  night: "Tonight",
};

/** Whose playbook this is; used in the greeting. */
export const OWNER = "Juju";

interface Greeting {
  hello: string;
  line: string;
}

export function greeting(d: Date): Greeting {
  const block = blockFor(d);
  const kind = dayKindFor(d);
  const h = d.getHours();

  if (h < 5) {
    return { hello: `Still up, ${OWNER}?`, line: "Get some sleep. She'll want you rested tomorrow." };
  }
  const lines: Record<Block, Record<DayKind, Greeting>> = {
    morning: {
      weekday: { hello: `Good morning, ${OWNER}.`, line: "Up before her. Set the day up soft." },
      weekend: { hello: `Good morning, ${OWNER}.`, line: "No alarms, no rushing. Today is ours." },
    },
    afternoon: {
      weekday: { hello: `Good afternoon, ${OWNER}.`, line: "She's working. Let her feel you're with her anyway." },
      weekend: { hello: `Good afternoon, ${OWNER}.`, line: "Make tonight's plan now, and the backup with it." },
    },
    evening: {
      weekday: { hello: `Good evening, ${OWNER}.`, line: "Fed, rested, cozy, in that order." },
      weekend: { hello: `Good evening, ${OWNER}.`, line: "Time to make this afternoon's plan happen." },
    },
    night: {
      weekday: { hello: `Good night, ${OWNER}.`, line: "Wind down together. Settle tomorrow before you sleep." },
      weekend: { hello: `Good night, ${OWNER}.`, line: "Slow night. Nothing to rush." },
    },
  };
  return lines[block][kind];
}

/** Short time-aware label for the Date Ideas tile and screen. */
export function dateIdeasLine(d: Date): string {
  const block = blockFor(d);
  const kind = dayKindFor(d);
  if (kind === "weekend" && (block === "morning" || block === "afternoon")) return "Plan tonight";
  if (block === "evening") return "Ideas for tonight";
  if (block === "night") return "Something for tomorrow";
  return "Plan the weekend";
}
