import { buildIcs } from "@/lib/ics";
import type { Reminder, Repeat } from "@/lib/types";

export const dynamic = "force-dynamic";

const REPEATS: Repeat[] = ["daily", "weekdays", "weekly", "monthly", "yearly"];

/**
 * Serves the reminders as a real text/calendar response. iOS hands a navigation
 * to this URL straight to the "Add to Calendar" preview, which a downloaded blob
 * inside a home-screen app can't do. The reminders travel in the query string
 * and nothing is stored on the server.
 */
export async function GET(req: Request) {
  const d = new URL(req.url).searchParams.get("d") ?? "";
  let reminders: Reminder[] = [];
  try {
    const json = Buffer.from(d.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
    const parsed: unknown = JSON.parse(json);
    if (!Array.isArray(parsed)) throw new Error("not a list");
    reminders = parsed
      .filter((r): r is Reminder => {
        if (typeof r !== "object" || r === null) return false;
        const x = r as Record<string, unknown>;
        return (
          typeof x.id === "string" &&
          typeof x.title === "string" &&
          typeof x.time === "string" &&
          /^\d{1,2}:\d{2}$/.test(x.time) &&
          REPEATS.includes(x.repeat as Repeat)
        );
      })
      .slice(0, 100)
      .map((r) => ({
        ...r,
        note: typeof r.note === "string" ? r.note : "",
        headsUpDays: Math.max(0, Math.min(60, Number(r.headsUpDays) || 0)),
      }));
  } catch {
    return new Response("Couldn't read those reminders.", { status: 400 });
  }

  // The phone sends its local date, so the first occurrence lands on the phone's
  // "today" even when the server's clock is in another time zone.
  const day = /^(\d{4})-(\d{2})-(\d{2})$/.exec(new URL(req.url).searchParams.get("day") ?? "");
  const from = day ? new Date(+day[1], +day[2] - 1, +day[3]) : new Date();

  return new Response(buildIcs(reminders, from), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="envy-reminders.ics"',
      "Cache-Control": "no-store",
    },
  });
}
