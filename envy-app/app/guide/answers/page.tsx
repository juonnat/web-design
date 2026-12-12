"use client";

import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import { Blank, Field, OutlineButton, PageHeader, PrimaryButton, Sheet, inputClass } from "@/components/ui";
import { useData } from "@/lib/store";
import type { Answer } from "@/lib/types";
import { uid } from "@/lib/uid";

export default function AnswersPage() {
  const [data, update] = useData();
  const [draft, setDraft] = useState<Answer | null>(null);
  if (!data) return <Blank />;

  const isNew = (a: Answer) => !data.answers.some((x) => x.id === a.id);

  const save = (a: Answer) => {
    update((d) => ({
      ...d,
      answers: d.answers.some((x) => x.id === a.id) ? d.answers.map((x) => (x.id === a.id ? a : x)) : [...d.answers, a],
    }));
    setDraft(null);
  };

  const remove = (a: Answer) => {
    if (!window.confirm("Delete this question and her answer?")) return;
    update((d) => ({ ...d, answers: d.answers.filter((x) => x.id !== a.id) }));
    setDraft(null);
  };

  return (
    <main className="pb-safe">
      <PageHeader back={{ href: "/guide", label: "Her Guide" }} kicker="In her words" title="Her Answers" />
      <div className="px-4">
        <p className="mb-6 px-1 text-[15px] leading-relaxed text-fog">
          What I asked, and exactly what she wrote back. Kept as she wrote it.
        </p>
        <div className="space-y-3">
          {data.answers.map((a, i) => (
            <article key={a.id} className="raised rounded-[22px] px-5 pt-4 pb-5">
              <div className="flex items-start gap-3">
                <span className="pt-[3px] font-mono text-[13px] text-fog tabular-nums" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="flex-1 text-[15px] leading-snug text-fog">{a.question || "No question written"}</p>
                <button
                  type="button"
                  onClick={() => setDraft(a)}
                  aria-label="Edit this question and answer"
                  className="press -mt-2.5 -mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-fog"
                >
                  <Pencil size={18} strokeWidth={1.75} />
                </button>
              </div>
              <p className="mt-3 border-t border-hairline pt-4 font-display text-[22px] leading-[1.3] whitespace-pre-line">
                {a.answer || <span className="text-fog">No answer yet.</span>}
              </p>
            </article>
          ))}
          {data.answers.length === 0 && <p className="px-1 text-[16px] text-fog">No answers yet.</p>}
          <OutlineButton onClick={() => setDraft({ id: uid(), question: "", answer: "" })} className="!mt-6">
            <Plus size={20} strokeWidth={1.75} className="text-fog" /> Add a question and answer
          </OutlineButton>
        </div>
      </div>

      <Sheet open={!!draft} title={draft && !isNew(draft) ? "Edit answer" : "New answer"} onClose={() => setDraft(null)}>
        {draft && <AnswerForm key={draft.id} initial={draft} isNew={isNew(draft)} onSave={save} onDelete={remove} />}
      </Sheet>
    </main>
  );
}

function AnswerForm({
  initial,
  isNew,
  onSave,
  onDelete,
}: {
  initial: Answer;
  isNew: boolean;
  onSave: (a: Answer) => void;
  onDelete: (a: Answer) => void;
}) {
  const [a, setA] = useState<Answer>(initial);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // Saved exactly as typed: her words are never trimmed or corrected.
        if (!a.question.trim() && !a.answer.trim()) return;
        onSave(a);
      }}
    >
      <Field label="What I asked">
        <textarea
          className={`${inputClass} min-h-24 resize-none`}
          value={a.question}
          placeholder="The question"
          onChange={(e) => setA((x) => ({ ...x, question: e.target.value }))}
        />
      </Field>
      <Field label="Her answer, word for word">
        <textarea
          className={`${inputClass} min-h-48 resize-y`}
          value={a.answer}
          placeholder="Paste or type exactly what she wrote"
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="off"
          onChange={(e) => setA((x) => ({ ...x, answer: e.target.value }))}
        />
      </Field>
      <div className="space-y-3 pt-2">
        <PrimaryButton type="submit">{isNew ? "Add" : "Save"}</PrimaryButton>
        {!isNew && <OutlineButton onClick={() => onDelete(initial)}>Delete</OutlineButton>}
      </div>
    </form>
  );
}
