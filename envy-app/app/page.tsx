"use client";

import Link from "next/link";
import { Bell, CalendarHeart, ChevronRight, Heart, LifeBuoy, Sun } from "lucide-react";
import { Blank } from "@/components/ui";
import { doneToday, useNow } from "@/lib/hooks";
import { useData } from "@/lib/store";
import { BLOCK_THIS, blockFor, dateIdeasLine, dayKindFor, greeting } from "@/lib/time";

export default function Home() {
  const [data] = useData();
  const now = useNow();
  if (!data) return <Blank />;

  const block = blockFor(now);
  const kind = dayKindFor(now);
  const g = greeting(now);
  const items = data.routine[kind][block];
  const done = doneToday(data, now);
  const doneHere = items.filter((i) => done.has(i.id)).length;
  const checklistDone = data.checklist.filter((i) => done.has(i.id)).length;

  return (
    <main className="pb-safe">
      <header className="cheetah cheetah-strip pt-safe px-5 pb-8">
        <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.16em] text-cocoa/75">
          {now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}
        </p>
        <h1 className="mt-3 font-display text-[52px] leading-[0.95] font-medium italic tracking-[-0.02em]">{g.hello}</h1>
        <p className="mt-4 max-w-[22ch] font-display text-[24px] leading-[1.2]">{g.line}</p>
      </header>

      <nav className="grid grid-cols-2 gap-3 px-4" aria-label="Main menu">
        <Tile
          href="/today"
          wide
          icon={<Sun size={26} />}
          title="Today"
          sub={`${BLOCK_THIS[block]} · ${kind === "weekend" ? "weekend" : "weekday"}`}
          badge={items.length ? `${doneHere} of ${items.length}` : undefined}
        />
        <Tile href="/situations" icon={<LifeBuoy size={26} />} title="Situations" sub="Quick help, right now" />
        <Tile
          href="/reminders"
          icon={<Bell size={26} />}
          title="Reminders"
          sub={data.checklist.length ? `${checklistDone} of ${data.checklist.length} today` : "Calendar alerts"}
        />
        <Tile href="/dates" icon={<CalendarHeart size={26} />} title="Date Ideas" sub={dateIdeasLine(now)} />
        <Tile href="/loves" icon={<Heart size={26} />} title="What She Loves" sub={`${data.loves.length} things`} />
      </nav>

      <Link
        href="/backup"
        className="press mx-4 mt-6 flex min-h-14 items-center justify-between rounded-[20px] border-[1.5px] border-dashed border-mocha/40 px-5 text-[17px] font-semibold"
      >
        Backup and restore
        <ChevronRight size={22} className="text-cocoa/75" aria-hidden />
      </Link>
    </main>
  );
}

function Tile({
  href,
  icon,
  title,
  sub,
  badge,
  wide,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  sub: string;
  badge?: string;
  wide?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`press cheetah cheetah-corner flex flex-col justify-between overflow-hidden rounded-[24px] bg-blush p-5 ${
        wide ? "col-span-2 min-h-40" : "min-h-40"
      }`}
    >
      <div className="flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-full bg-petal text-rose" aria-hidden>
          {icon}
        </span>
        {badge && (
          <span className="rounded-full bg-rose px-3 py-1 text-[15px] font-semibold text-white">{badge}</span>
        )}
      </div>
      <div>
        <span className={`block font-display leading-[1.05] font-semibold ${wide ? "text-[34px]" : "text-[25px]"}`}>
          {title}
        </span>
        <span className="mt-1 block text-[15px] leading-snug text-cocoa/75">{sub}</span>
      </div>
    </Link>
  );
}
