"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Blank, Card, CheckRow, Divided, HeaderButton, ListEditor, PageHeader, Segmented } from "@/components/ui";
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
        kicker={now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" })}
        title="Today"
        action={<HeaderButton onClick={() => setEditing((e) => !e)}>{editing ? "Done" : "Edit"}</HeaderButton>}
      />

      <div className="px-4">
        <Segmented
          label="Routine"
          value={kind}
          onChange={(k) => setKindOverride(k === autoKind ? null : k)}
          options={[
            { id: "weekday", label: "Weekday" },
            { id: "weekend", label: "Weekend" },
          ]}
        />
        <p className="mt-3 mb-6 px-1 text-[14px] text-fog">
          {kind !== autoKind ? `Looking ahead. Today is a ${autoKind}.` : "Checkmarks clear at midnight."}
        </p>

        <div className="space-y-3">
          {BLOCKS.map((b) => {
            const items = data.routine[kind][b];
            const count = items.filter((i) => done.has(i.id)).length;
            const isNow = b === current && kind === autoKind;
            return (
              <Card key={b} hi={isNow}>
                <button
                  type="button"
                  onClick={() => !editing && toggleOpen(b)}
                  aria-expanded={isOpen(b)}
                  className="flex min-h-[68px] w-full items-center justify-between px-5 text-left"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-display text-[27px] leading-none">{BLOCK_LABEL[b]}</span>
                    {isNow && <span className="label">Now</span>}
                  </span>
                  <span className="flex items-center gap-3 text-fog">
                    {!editing && items.length > 0 && (
                      <span className="font-mono text-[14px] tabular-nums">
                        {count}/{items.length}
                      </span>
                    )}
                    {!editing && (
                      <ChevronDown size={20} strokeWidth={1.75} aria-hidden className={isOpen(b) ? "rotate-180" : ""} />
                    )}
                  </span>
                </button>
                {isOpen(b) && (
                  <div className="border-t border-hairline">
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
                      <p className="px-5 py-4 text-[15px] text-fog">Nothing here yet. Tap Edit to add.</p>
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
      </div>
    </main>
  );
}
