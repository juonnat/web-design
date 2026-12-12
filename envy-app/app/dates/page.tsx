"use client";

import { useState } from "react";
import { Pencil, Plus, Shirt, Shuffle, Umbrella } from "lucide-react";
import { Blank, Field, OutlineButton, PageHeader, PrimaryButton, Sheet, inputClass } from "@/components/ui";
import { useNow } from "@/lib/hooks";
import { useData } from "@/lib/store";
import { blockFor, dateIdeasLine } from "@/lib/time";
import { DRESS_LEVELS, TIERS, type DateIdea, type Tier } from "@/lib/types";
import { uid } from "@/lib/uid";

export default function DatesPage() {
  const [data, update] = useData();
  const now = useNow();
  const [tier, setTier] = useState<Tier>("free");
  const [picked, setPicked] = useState<string | null>(null);
  const [draft, setDraft] = useState<DateIdea | null>(null);

  if (!data) return <Blank />;

  const list = data.dates.filter((d) => d.tier === tier);
  const pick = list.find((d) => d.id === picked) ?? null;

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

  return (
    <main className="pb-safe">
      <PageHeader kicker={dateIdeasLine(now)} title="Date Ideas" />

      <div className="px-4">
        <div className="mb-5 grid grid-cols-3 rounded-[18px] border-[1.5px] border-dashed border-mocha/40 p-1" role="tablist">
          {TIERS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tier === t.id}
              onClick={() => {
                setTier(t.id);
                setPicked(null);
              }}
              className={`min-h-12 rounded-[14px] text-[16px] font-semibold ${
                tier === t.id ? "bg-blush text-cocoa" : "text-cocoa/75"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <PrimaryButton onClick={surprise}>
          <Shuffle size={22} /> Surprise me
        </PrimaryButton>

        {pick && (
          <div className="mt-4" aria-live="polite">
            <p className="mb-2 px-1 text-[13px] font-semibold uppercase tracking-[0.14em] text-rose">
              {blockFor(now) === "night" ? "Tomorrow could be" : blockFor(now) === "evening" ? "Tonight could be" : "How about"}
            </p>
            <IdeaCard idea={pick} featured onEdit={() => setDraft(pick)} />
          </div>
        )}

        <div className="mt-8 space-y-3">
          {list
            .filter((d) => d.id !== pick?.id)
            .map((d) => (
              <IdeaCard key={d.id} idea={d} onEdit={() => setDraft(d)} />
            ))}
          {list.length === 0 && (
            <p className="px-1 text-[17px] text-cocoa/75">No ideas here yet. Add the first one.</p>
          )}
          <OutlineButton onClick={() => setDraft({ id: uid(), tier, idea: "", dress: "Casual cute", backup: "" })}>
            <Plus size={22} /> Add a date idea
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
    <article
      className={`rounded-[24px] px-5 py-5 ${featured ? "cheetah cheetah-corner border-2 border-rose bg-blush" : "bg-blush"}`}
    >
      <div className="flex items-start gap-3">
        <p className={`flex-1 font-display leading-[1.15] font-semibold ${featured ? "text-[26px]" : "text-[21px]"}`}>
          {idea.idea || "Untitled idea"}
        </p>
        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit this idea"
          className="press -mr-2 -mt-1 flex size-11 shrink-0 items-center justify-center rounded-full text-cocoa/75"
        >
          <Pencil size={20} />
        </button>
      </div>
      <dl className="mt-4 space-y-2 border-t border-dashed border-mocha/35 pt-4 text-[16px] leading-snug">
        <div className="flex gap-3">
          <dt className="flex shrink-0 items-center gap-1.5 font-semibold">
            <Shirt size={18} className="text-rose" aria-hidden /> Wear
          </dt>
          <dd>{idea.dress}</dd>
        </div>
        {idea.backup && (
          <div className="flex gap-3">
            <dt className="flex shrink-0 items-center gap-1.5 self-start font-semibold">
              <Umbrella size={18} className="text-rose" aria-hidden /> Backup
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
