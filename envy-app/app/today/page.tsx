"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Blank, Card, CheckRow, Divided, HeaderButton, ListEditor, PageHeader } from "@/components/ui";
import { doneToday, toggleCheck, useNow } from "@/lib/hooks";
import { useData } from "@/lib/store";
import { BLOCK_LABEL, blockFor, dayKindFor, dayOfYear } from "@/lib/time";
import { BLOCKS, type Block, type DayKind } from "@/lib/types";

const WATER_HINT = /water bottle/i;

export default function TodayPage() {
  const [data, update] = useData();
  const now = useNow();
  const [editing, setEditing] = useState(false);
  // null = follow the clock; set when the user taps the other day kind.
  const [kindOverride, setKindOverride] = useState<DayKind | null>(null);
  const [opened, setOpened] = useState<Set<Block>>(new Set());

  if (!data) return <Blank />;

  const current = blockFor(now);
  const autoKind = dayKindFor(now);
  const kind = kindOverride ?? autoKind;
  const done = doneToday(data, now);
  const drink = data.drinks.length ? data.drinks[dayOfYear(now) % data.drinks.length].text : null;

  const isOpen = (b: Block) => editing || b === current || opened.has(b);
  const toggleOpen = (b: Block) =>
    setOpened((s) => {
      const n = new Set(s);
      if (n.has(b)) n.delete(b);
      else n.add(b);
      return n;
    });

  return (
    <main className="pb-safe">
      <PageHeader
        kicker={now.toLocaleDateString([], { weekday: "long" })}
        title="Today"
        action={<HeaderButton onClick={() => setEditing((e) => !e)}>{editing ? "Done" : "Edit"}</HeaderButton>}
      />

      <div className="px-4">
        <div className="mb-5 grid grid-cols-2 rounded-[18px] border-[1.5px] border-dashed border-mocha/40 p-1" role="tablist">
          {(["weekday", "weekend"] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={kind === k}
              onClick={() => setKindOverride(k === autoKind ? null : k)}
              className={`min-h-12 rounded-[14px] text-[17px] font-semibold ${
                kind === k ? "bg-blush text-cocoa" : "text-cocoa/75"
              }`}
            >
              {k === "weekday" ? "Weekday" : "Weekend"}
              {k === autoKind && <span className="sr-only"> (today)</span>}
            </button>
          ))}
        </div>
        {kind !== autoKind && (
          <p className="-mt-2 mb-5 px-1 text-[15px] text-cocoa/75">
            Looking ahead. Today is a {autoKind}.
          </p>
        )}

        <div className="space-y-3">
          {BLOCKS.map((b) => {
            const items = data.routine[kind][b];
            const count = items.filter((i) => done.has(i.id)).length;
            const now_ = b === current && kind === autoKind;
            return (
              <Card key={b}>
                <button
                  type="button"
                  onClick={() => !editing && toggleOpen(b)}
                  aria-expanded={isOpen(b)}
                  className="flex min-h-16 w-full items-center justify-between px-5 text-left"
                >
                  <span>
                    <span className="font-display text-[26px] font-semibold">{BLOCK_LABEL[b]}</span>
                    {now_ && (
                      <span className="ml-3 align-middle text-[13px] font-semibold uppercase tracking-[0.14em] text-rose">
                        Now
                      </span>
                    )}
                  </span>
                  <span className="flex items-center gap-2 text-[15px] text-cocoa/75">
                    {!editing && items.length > 0 && `${count}/${items.length}`}
                    {!editing && (
                      <ChevronDown size={22} aria-hidden className={isOpen(b) ? "rotate-180" : ""} />
                    )}
                  </span>
                </button>
                {isOpen(b) && (
                  <div className="border-t border-dashed border-mocha/30">
                    {editing ? (
                      <ListEditor
                        items={items}
                        addLabel={`Add to ${BLOCK_LABEL[b].toLowerCase()}`}
                        onChange={(next) =>
                          update((d) => ({
                            ...d,
                            routine: { ...d.routine, [kind]: { ...d.routine[kind], [b]: next } },
                          }))
                        }
                      />
                    ) : items.length === 0 ? (
                      <p className="px-5 py-4 text-[16px] text-cocoa/75">Nothing here yet. Tap Edit to add.</p>
                    ) : (
                      <Divided>
                        {items.map((it) => (
                          <CheckRow
                            key={it.id}
                            text={it.text}
                            hint={drink && WATER_HINT.test(it.text) ? `Today: ${drink}` : undefined}
                            checked={done.has(it.id)}
                            onToggle={() => update((d) => toggleCheck(d, it.id, now))}
                          />
                        ))}
                      </Divided>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
        {!editing && (
          <p className="mt-6 px-1 text-[15px] leading-relaxed text-cocoa/75">
            Checkmarks clear at midnight.
          </p>
        )}
      </div>
    </main>
  );
}
