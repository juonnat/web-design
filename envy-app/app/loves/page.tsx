"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { Blank, Card, Divided, HeaderButton, IconBtn, PageHeader } from "@/components/ui";
import { useData } from "@/lib/store";
import type { Love } from "@/lib/types";
import { uid } from "@/lib/uid";

export default function LovesPage() {
  const [data, update] = useData();
  const [editing, setEditing] = useState(false);
  if (!data) return <Blank />;

  const setLoves = (fn: (l: Love[]) => Love[]) => update((d) => ({ ...d, loves: fn(d.loves) }));
  const patch = (id: string, p: Partial<Love>) => setLoves((l) => l.map((x) => (x.id === id ? { ...x, ...p } : x)));
  const move = (i: number, dir: -1 | 1) =>
    setLoves((l) => {
      const j = i + dir;
      if (j < 0 || j >= l.length) return l;
      const n = l.slice();
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });

  return (
    <main className="pb-safe">
      <PageHeader
        kicker="Never forget"
        title="What She Loves"
        action={<HeaderButton onClick={() => setEditing((e) => !e)}>{editing ? "Done" : "Edit"}</HeaderButton>}
      />
      <div className="px-4">
        <Card>
          <Divided>
            {data.loves.map((l, i) =>
              editing ? (
                <div key={l.id} className="flex items-start gap-1 px-3 py-3">
                  <div className="flex-1 space-y-2">
                    <input
                      value={l.text}
                      aria-label="What she loves"
                      placeholder="What she loves"
                      onChange={(e) => patch(l.id, { text: e.target.value })}
                      className="min-h-11 w-full rounded-[12px] bg-white/80 px-3 py-2 font-semibold outline-none focus:outline-2 focus:outline-rose"
                    />
                    <textarea
                      value={l.note}
                      aria-label="Details"
                      placeholder="Details (optional)"
                      rows={Math.max(1, Math.ceil(l.note.length / 34))}
                      onChange={(e) => patch(l.id, { note: e.target.value })}
                      className="min-h-11 w-full resize-none rounded-[12px] bg-white/80 px-3 py-2 text-[16px] outline-none focus:outline-2 focus:outline-rose"
                    />
                  </div>
                  <IconBtn label="Move up" onClick={() => move(i, -1)} disabled={i === 0}>
                    <ArrowUp size={20} />
                  </IconBtn>
                  <IconBtn label="Move down" onClick={() => move(i, 1)} disabled={i === data.loves.length - 1}>
                    <ArrowDown size={20} />
                  </IconBtn>
                  <IconBtn label="Delete" onClick={() => setLoves((x) => x.filter((y) => y.id !== l.id))}>
                    <Trash2 size={20} />
                  </IconBtn>
                </div>
              ) : (
                <div key={l.id} className="flex gap-4 px-5 py-4">
                  <span className="pt-1 font-display text-[15px] font-semibold text-rose tabular-nums" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[19px] leading-snug font-semibold">{l.text}</p>
                    {l.note && <p className="mt-1 text-[16px] leading-snug text-cocoa/75">{l.note}</p>}
                  </div>
                </div>
              ),
            )}
          </Divided>
          {editing && (
            <button
              type="button"
              onClick={() => setLoves((l) => [...l, { id: uid(), text: "", note: "" }])}
              className="press flex min-h-14 w-full items-center gap-2 border-t border-dashed border-mocha/30 px-4 text-[17px] font-semibold text-rose"
            >
              <Plus size={22} /> Add something she loves
            </button>
          )}
        </Card>
        {data.loves.length === 0 && !editing && (
          <p className="mt-4 px-1 text-[17px] text-cocoa/75">The list is empty. Tap Edit to start it.</p>
        )}
      </div>
    </main>
  );
}
