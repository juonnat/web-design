"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronRight, Pencil, Plus, Shirt, Shuffle, Umbrella } from "lucide-react";
import { Blank, Card, Field, OutlineButton, PageHeader, PrimaryButton, Segmented, Sheet, inputClass } from "@/components/ui";
import { useNow } from "@/lib/hooks";
import { useData } from "@/lib/store";
import { blockFor, dateIdeasLine } from "@/lib/time";
import { DRESS_LEVELS, TIERS, type DateIdea, type Tier } from "@/lib/types";
import { uid } from "@/lib/uid";

export default function DatesPage() {
  const [data, update] = useData();
  const now = useNow();
  const router = useRouter();
  const [tier, setTier] = useState<Tier>("free");
  const [picked, setPicked] = useState<string | null>(null);
  const [draft, setDraft] = useState<DateIdea | null>(null);

  if (!data) return <Blank />;

  const list = data.dates.filter((d) => d.tier === tier);
  const pick = list.find((d) => d.id === picked) ?? null;
  const block = blockFor(now);
  const pickLabel = block === "night" ? "Tomorrow could be" : block === "evening" ? "Tonight could be" : "How about";

  const surprise = () => {
    if (list.length === 0) return;
    // Never repeat the idea already showing, when there's another to choose.
    const pool = list.length > 1 ? list.filter((d) => d.id !== picked) : list;
    setPicked(pool[Math.floor(Math.random() * pool.length)].id);
  };

  const save = (idea: DateIdea) => {
    update((d) => {
      const exists = d.dates.some((x) => x.id === idea.id);
      return { ...d, dates: exists ? d.dates.map((x) => (x.id === idea.id ? idea : x)) : [...d.dates, idea] };
    });
    setTier(idea.tier);
    setDraft(null);
  };

  const remove = (idea: DateIdea) => {
    if (!window.confirm("Delete this date idea?")) return;
    update((d) => ({ ...d, dates: d.dates.filter((x) => x.id !== idea.id) }));
    if (picked === idea.id) setPicked(null);
    setDraft(null);
  };

  const addNote = () => {
    const id = uid();
    update((d) => ({ ...d, dateNotes: [...d.dateNotes, { id, title: "", subtitle: "", steps: [] }] }));
    router.push(`/dates/note?id=${encodeURIComponent(id)}&edit=1`);
  };

  return (
    <main className="pb-safe">
      <PageHeader kicker={dateIdeasLine(now)} title="Date Ideas" />

      <div className="px-4">
        <section aria-label="What she loved">
          <p className="label mb-3 px-1">What she loved before</p>
          <Card>
            <div className="divide-y divide-hairline">
              {data.dateNotes.map((n) => (
                <Link
                  key={n.id}
                  href={`/dates/note?id=${encodeURIComponent(n.id)}`}
                  className="press flex min-h-16 items-center gap-3 px-5 py-3.5"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[21px] leading-tight">{n.title || "Untitled"}</span>
                    {n.steps.length > 0 && (
                      <span className="mt-1 block truncate text-[14px] text-fog">
                        {n.steps.map((s) => s.text.replace(/\.$/, "")).join(" · ")}
                      </span>
                    )}
                  </span>
                  <ChevronRight size={18} strokeWidth={1.75} className="shrink-0 text-fog" aria-hidden />
                </Link>
              ))}
              <button type="button" onClick={addNote} className="press flex min-h-14 w-full items-center gap-2 px-5 text-[15px]">
                <Plus size={18} strokeWidth={1.75} className="text-fog" /> Add what she loved about a date
              </button>
            </div>
          </Card>
        </section>

        <div className="mt-9">
          <Segmented
            label="Budget"
            value={tier}
            onChange={(t) => {
              setTier(t);
              setPicked(null);
            }}
            options={TIERS}
          />
        </div>

        <PrimaryButton onClick={surprise} className="mt-4">
          <Shuffle size={20} strokeWidth={1.75} /> Surprise me
        </PrimaryButton>

        {pick && (
          <div className="mt-6" aria-live="polite">
            <p className="label mb-3 px-1">{pickLabel}</p>
            <IdeaCard idea={pick} featured onEdit={() => setDraft(pick)} />
          </div>
        )}

        <div className="mt-8 space-y-3">
          {list
            .filter((d) => d.id !== pick?.id)
            .map((d) => (
              <IdeaCard key={d.id} idea={d} onEdit={() => setDraft(d)} />
            ))}
          {list.length === 0 && <p className="px-1 text-[16px] text-fog">No ideas here yet. Add the first one.</p>}
          <OutlineButton onClick={() => setDraft({ id: uid(), tier, idea: "", dress: "Casual cute", backup: "" })} className="!mt-6">
            <Plus size={20} strokeWidth={1.75} className="text-fog" /> Add a date idea
          </OutlineButton>
        </div>
      </div>

      <Sheet
        open={!!draft}
        title={draft && data.dates.some((x) => x.id === draft.id) ? "Edit date idea" : "New date idea"}
        onClose={() => setDraft(null)}
      >
        {draft && (
          <IdeaForm
            key={draft.id}
            initial={draft}
            isNew={!data.dates.some((x) => x.id === draft.id)}
            onSave={save}
            onDelete={remove}
          />
        )}
      </Sheet>
    </main>
  );
}

function IdeaCard({ idea, featured, onEdit }: { idea: DateIdea; featured?: boolean; onEdit: () => void }) {
  return (
    <article className={`rounded-[22px] px-5 py-5 ${featured ? "raised-hi" : "raised"}`}>
      <div className="flex items-start gap-3">
        <p className={`flex-1 font-display leading-[1.12] ${featured ? "text-[28px]" : "text-[22px]"}`}>{idea.idea || "Untitled idea"}</p>
        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit this idea"
          className="press -mt-1.5 -mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-fog"
        >
          <Pencil size={18} strokeWidth={1.75} />
        </button>
      </div>
      <dl className="mt-4 space-y-2.5 border-t border-hairline pt-4 text-[15px] leading-snug">
        <div className="flex gap-3">
          <dt className="flex w-[84px] shrink-0 items-center gap-2 text-fog">
            <Shirt size={16} strokeWidth={1.75} aria-hidden /> Wear
          </dt>
          <dd>{idea.dress}</dd>
        </div>
        {idea.backup && (
          <div className="flex gap-3">
            <dt className="flex w-[84px] shrink-0 items-center gap-2 self-start text-fog">
              <Umbrella size={16} strokeWidth={1.75} aria-hidden /> Backup
            </dt>
            <dd>{idea.backup}</dd>
          </div>
        )}
      </dl>
    </article>
  );
}

function IdeaForm({
  initial,
  isNew,
  onSave,
  onDelete,
}: {
  initial: DateIdea;
  isNew: boolean;
  onSave: (d: DateIdea) => void;
  onDelete: (d: DateIdea) => void;
}) {
  const [d, setD] = useState<DateIdea>(initial);
  const set = (p: Partial<DateIdea>) => setD((x) => ({ ...x, ...p }));
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!d.idea.trim()) return;
        onSave({ ...d, idea: d.idea.trim(), backup: d.backup.trim() });
      }}
    >
      <Field label="The idea">
        <textarea
          className={`${inputClass} min-h-24 resize-none`}
          value={d.idea}
          required
          placeholder="What we'd do"
          onChange={(e) => set({ idea: e.target.value })}
        />
      </Field>
      <Field label="Budget">
        <select className={inputClass} value={d.tier} onChange={(e) => set({ tier: e.target.value as Tier })}>
          {TIERS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </Field>
      <Field label="What to tell her to wear">
        <select className={inputClass} value={d.dress} onChange={(e) => set({ dress: e.target.value as DateIdea["dress"] })}>
          {DRESS_LEVELS.map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Backup plan">
        <textarea
          className={`${inputClass} min-h-20 resize-none`}
          value={d.backup}
          placeholder="If it rains, it's closed, or she's tired"
          onChange={(e) => set({ backup: e.target.value })}
        />
      </Field>
      <div className="space-y-3 pt-2">
        <PrimaryButton type="submit">{isNew ? "Add idea" : "Save"}</PrimaryButton>
        {!isNew && <OutlineButton onClick={() => onDelete(initial)}>Delete idea</OutlineButton>}
      </div>
    </form>
  );
}
