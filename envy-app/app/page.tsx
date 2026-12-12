"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Marker, ProgressRing, Rosette } from "@/components/marks";
import { Blank, Checkbox, haptic } from "@/components/ui";
import { doneToday, toggleCheck, useNow } from "@/lib/hooks";
import { firstOccurrence } from "@/lib/ics";
import { useData } from "@/lib/store";
import { BLOCKS, type AppData, type Item, type Reminder } from "@/lib/types";
import { BLOCK_LABEL, BLOCK_THIS, blockFor, dateIdeasLine, dayKindFor, greeting } from "@/lib/time";

/** How long a just-checked item stays on the hero card before the next one takes its place. */
const HOLD_MS = 800;

export default function Home() {
  const [data, update] = useData();
  const now = useNow();
  const [holding, setHolding] = useState<Item | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (!data) return <Blank />;

  const block = blockFor(now);
  const kind = dayKindFor(now);
  const g = greeting(now);
  const done = doneToday(data, now);

  // Today's progress counts every routine block for today plus the daily checklist.
  const todayItems = [...BLOCKS.flatMap((b) => data.routine[kind][b]), ...data.checklist];
  const doneCount = todayItems.filter((i) => done.has(i.id)).length;

  const next = nextUp(data, kind, block, done);
  const shown = holding ?? next?.item ?? null;
  const shownChecked = !!holding;

  const checkOff = () => {
    if (!next || holding) return;
    haptic();
    update((d) => toggleCheck(d, next.item.id, now));
    setHolding(next.item);
    timer.current = window.setTimeout(() => setHolding(null), HOLD_MS);
  };

  const checklistDone = data.checklist.filter((i) => done.has(i.id)).length;

  return (
    <main className="pb-safe">
      <header className="pt-safe px-5">
        <div className="flex items-center justify-between pt-2">
          <span className="flex items-center gap-2 text-fog">
            <span className="label">Envy</span>
            <Rosette size={13} />
          </span>
          <span className="label">
            {now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" })}
          </span>
        </div>
        <h1 className="mt-9 font-display text-[44px] leading-[1.02] tracking-[-0.01em]">{g.hello}</h1>
        <p className="mt-3 max-w-[30ch] text-[17px] leading-snug text-fog">{g.line}</p>
      </header>

      <section className="mt-8 px-4" aria-label="Right now">
        <div className="raised-hi rounded-[26px] p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="label">
                Right now <span className="text-fog/60">·</span> {BLOCK_LABEL[block]}
              </p>
              <p className="mt-4 font-display text-[29px] leading-[1.08]">
                {shown ? shown.text : `All done ${BLOCK_THIS[block].toLowerCase()}.`}
              </p>
              {!shown && <p className="mt-2 text-[15px] text-fog">Nothing left on the list. Just be with her.</p>}
              {next?.from === "checklist" && !holding && (
                <p className="mt-2 text-[14px] text-fog">From your daily checklist</p>
              )}
            </div>
            <ProgressRing done={doneCount} total={todayItems.length} />
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
            {shown ? (
              <button
                type="button"
                role="checkbox"
                aria-checked={shownChecked}
                onClick={checkOff}
                className="press -ml-1 flex min-h-12 items-center gap-3 pr-4 text-[16px] font-medium"
              >
                <Checkbox checked={shownChecked} fresh={shownChecked} size={40} />
                {shownChecked ? "Done" : "Mark done"}
              </button>
            ) : (
              <span />
            )}
            <Link href="/today" className="press flex min-h-12 items-center gap-1 pl-3 text-[15px] text-fog">
              Today <ChevronRight size={18} strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <Link
        href="/overwhelmed"
        className="press mx-4 mt-3 flex min-h-16 items-center gap-4 rounded-[22px] border border-hairline px-5"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[17px] font-medium">Overwhelmed</span>
          <span className="block text-[14px] text-fog">My Go-To and scripts, ready to copy</span>
        </span>
        <ChevronRight size={20} strokeWidth={1.75} className="shrink-0 text-fog" aria-hidden />
      </Link>

      <Countdowns data={data} now={now} />

      <nav className="mt-8 grid grid-cols-2 gap-3 px-4" aria-label="Sections">
        <Tile href="/today" n="I" title="Today" sub={`${BLOCK_THIS[block]} · ${kind}`} />
        <Tile href="/situations" n="II" title="Situations" sub="Quick help, right now" />
        <Tile href="/guide" n="III" title="Her Guide" sub="Things she's told me" />
        <Tile
          href="/reminders"
          n="IV"
          title="Reminders"
          sub={data.checklist.length ? `${checklistDone} of ${data.checklist.length} today` : "Calendar alerts"}
        />
        <Tile href="/dates" n="V" title="Date Ideas" sub={dateIdeasLine(now)} />
        <Tile href="/loves" n="VI" title="What She Loves" sub={`${data.loves.length} things`} />
      </nav>

      <Link
        href="/backup"
        className="press mx-5 mt-8 flex min-h-14 items-center justify-between border-t border-hairline text-[15px] text-fog"
      >
        Backup and passcode
        <ChevronRight size={18} strokeWidth={1.75} aria-hidden />
      </Link>
    </main>
  );
}

/** First unchecked item in the current block, then the daily checklist. */
function nextUp(
  data: AppData,
  kind: ReturnType<typeof dayKindFor>,
  block: ReturnType<typeof blockFor>,
  done: Set<string>,
): { item: Item; from: "routine" | "checklist" } | null {
  const r = data.routine[kind][block].find((i) => i.text.trim() && !done.has(i.id));
  if (r) return { item: r, from: "routine" };
  const c = data.checklist.find((i) => i.text.trim() && !done.has(i.id));
  if (c) return { item: c, from: "checklist" };
  return null;
}

function daysUntil(r: Reminder | undefined, now: Date): number | null {
  if (!r) return null;
  const occ = firstOccurrence(r, now);
  const a = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const b = new Date(occ.getFullYear(), occ.getMonth(), occ.getDate());
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

function Countdowns({ data, now }: { data: AppData; now: Date }) {
  // Follow the reminders, so editing a date there moves the countdown too.
  const anniversary = data.reminders.find((r) => r.id === "r-anniversary") ?? data.reminders.find((r) => r.repeat === "monthly");
  const birthday = data.reminders.find((r) => r.id === "r-birthday") ?? data.reminders.find((r) => r.repeat === "yearly");
  const rows = [
    { label: "Anniversary", days: daysUntil(anniversary, now) },
    { label: "Her birthday", days: daysUntil(birthday, now) },
  ].filter((r): r is { label: string; days: number } => r.days !== null);
  if (rows.length === 0) return null;

  return (
    <section className="mx-4 mt-4 grid grid-cols-2 divide-x divide-hairline rounded-[22px] border border-hairline" aria-label="Countdowns">
      {rows.map((r) => (
        <div key={r.label} className="px-5 py-4">
          <p className="label">{r.label}</p>
          <p className="mt-2 flex items-baseline gap-1.5">
            {r.days === 0 ? (
              <span className="font-display text-[30px] leading-none">Today</span>
            ) : (
              <>
                <span className="font-mono text-[30px] leading-none font-medium tabular-nums">{r.days}</span>
                <span className="text-[14px] text-fog">{r.days === 1 ? "day" : "days"}</span>
              </>
            )}
          </p>
        </div>
      ))}
    </section>
  );
}

function Tile({ href, n, title, sub }: { href: string; n: string; title: string; sub: string }) {
  return (
    <Link href={href} className="press raised flex min-h-[148px] flex-col justify-between rounded-[22px] p-4 pb-5">
      <Marker n={n} className="text-bone" />
      <span>
        <span className="block font-display text-[25px] leading-[1.05]">{title}</span>
        <span className="mt-1.5 block text-[14px] leading-snug text-fog">{sub}</span>
      </span>
    </Link>
  );
}
