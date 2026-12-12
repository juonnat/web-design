import type { Reminder } from "./types";

const DAY_CODES = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];

function esc(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

/** RFC 5545 folds lines at 75 octets; continuation lines start with a space. */
function fold(line: string): string {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const out: string[] = [];
  let cur = "";
  let curLen = 0;
  for (const ch of line) {
    const len = new TextEncoder().encode(ch).length;
    const limit = out.length === 0 ? 75 : 74;
    if (curLen + len > limit) {
      out.push(cur);
      cur = "";
      curLen = 0;
    }
    cur += ch;
    curLen += len;
  }
  out.push(cur);
  return out.join("\r\n ");
}

const pad = (n: number) => String(n).padStart(2, "0");

function localStamp(d: Date): string {
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
}

function utcStamp(d: Date): string {
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
}

/** First date on or after `from` that matches the reminder's rule, at its time. */
export function firstOccurrence(r: Reminder, from: Date): Date {
  const [hh, mm] = r.time.split(":").map((n) => parseInt(n, 10) || 0);
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate(), hh, mm);
  for (let i = 0; i < 400; i++) {
    const ok =
      r.repeat === "daily" ||
      (r.repeat === "weekdays" && d.getDay() >= 1 && d.getDay() <= 5) ||
      (r.repeat === "weekly" && d.getDay() === (r.weekday ?? 1)) ||
      (r.repeat === "monthly" && d.getDate() === (r.day ?? 1)) ||
      (r.repeat === "yearly" && d.getDate() === (r.day ?? 1) && d.getMonth() + 1 === (r.month ?? 1));
    if (ok) return d;
    d.setDate(d.getDate() + 1);
  }
  return d;
}

function rrule(r: Reminder): string {
  switch (r.repeat) {
    case "daily":
      return "FREQ=DAILY";
    case "weekdays":
      return "FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR";
    case "weekly":
      return `FREQ=WEEKLY;BYDAY=${DAY_CODES[r.weekday ?? 1]}`;
    case "monthly":
      return `FREQ=MONTHLY;BYMONTHDAY=${r.day ?? 1}`;
    case "yearly":
      return `FREQ=YEARLY;BYMONTH=${r.month ?? 1};BYMONTHDAY=${r.day ?? 1}`;
  }
}

/**
 * Times are "floating" (no time zone), so 7:30 means 7:30 wherever the phone is.
 * Each event carries an alert at its start, plus an optional heads-up days earlier.
 */
export function buildIcs(reminders: Reminder[], from = new Date(), stampAt = new Date()): string {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Envy//Playbook//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Envy",
  ];
  const stamp = utcStamp(stampAt);
  for (const r of reminders) {
    const start = firstOccurrence(r, from);
    const end = new Date(start.getTime() + 15 * 60_000);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${r.id}@envy-app`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${localStamp(start)}`,
      `DTEND:${localStamp(end)}`,
      `RRULE:${rrule(r)}`,
      `SUMMARY:${esc(r.title)}`,
    );
    if (r.note) lines.push(`DESCRIPTION:${esc(r.note)}`);
    lines.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(r.title)}`, "TRIGGER:PT0M", "END:VALARM");
    if (r.headsUpDays > 0) {
      lines.push(
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:${esc(`${r.title} in ${r.headsUpDays} day${r.headsUpDays === 1 ? "" : "s"}`)}`,
        `TRIGGER:-P${r.headsUpDays}D`,
        "END:VALARM",
      );
    }
    lines.push("END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function describeRepeat(r: Reminder): string {
  const [hh, mm] = r.time.split(":").map((n) => parseInt(n, 10) || 0);
  const t = new Date(2000, 0, 1, hh, mm).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const WEEKDAYS = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"];
  const ord = (n: number) => {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };
  switch (r.repeat) {
    case "daily":
      return `Every day at ${t}`;
    case "weekdays":
      return `Weekdays at ${t}`;
    case "weekly":
      return `${WEEKDAYS[r.weekday ?? 1]} at ${t}`;
    case "monthly":
      return `The ${ord(r.day ?? 1)} of every month at ${t}`;
    case "yearly":
      return `Every ${MONTHS[(r.month ?? 1) - 1]} ${r.day ?? 1} at ${t}`;
  }
}
