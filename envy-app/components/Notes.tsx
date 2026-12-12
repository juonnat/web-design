"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Blank, Card, Field, HeaderButton, ListEditor, OutlineButton, PageHeader, inputClass } from "@/components/ui";
import { useData } from "@/lib/store";
import type { NoteCollection, Situation } from "@/lib/types";
import { uid } from "@/lib/uid";

const NOUN: Record<NoteCollection, string> = {
  situations: "situation",
  guide: "note",
  dateNotes: "date note",
};

/** A list of note cards; tapping one opens its detail page. */
export function NoteList({
  collection,
  viewPath,
  title,
  kicker,
  intro,
}: {
  collection: NoteCollection;
  viewPath: string;
  title: string;
  kicker: string;
  /** Optional content shown above the list. */
  intro?: React.ReactNode;
}) {
  const [data, update] = useData();
  const router = useRouter();
  if (!data) return <Blank />;
  const list = data[collection];

  const addNew = () => {
    const id = uid();
    update((d) => ({ ...d, [collection]: [...d[collection], { id, title: "", subtitle: "", steps: [] }] }));
    router.push(`${viewPath}?id=${encodeURIComponent(id)}&edit=1`);
  };

  return (
    <main className="pb-safe">
      <PageHeader kicker={kicker} title={title} />
      {intro}
      <div className="space-y-3 px-4">
        {list.map((s) => (
          <NoteRow key={s.id} note={s} href={`${viewPath}?id=${encodeURIComponent(s.id)}`} />
        ))}
        {list.length === 0 && <p className="px-1 text-[16px] text-fog">Nothing here yet.</p>}
        <OutlineButton onClick={addNew} className="!mt-6">
          <Plus size={20} strokeWidth={1.75} className="text-fog" /> Add a {NOUN[collection]}
        </OutlineButton>
      </div>
    </main>
  );
}

export function NoteRow({ note, href }: { note: Situation; href: string }) {
  return (
    <Link href={href} className="press raised flex min-h-[88px] items-center gap-3 rounded-[22px] px-5 py-4">
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[23px] leading-[1.1]">{note.title || "Untitled"}</span>
        {note.subtitle && <span className="mt-1.5 block text-[15px] leading-snug text-fog">{note.subtitle}</span>}
      </span>
      <ChevronRight size={20} strokeWidth={1.75} className="shrink-0 text-fog" aria-hidden />
    </Link>
  );
}

/** Detail page for one note, with an inline editor. Reads ?id= (and ?edit=1 for new notes). */
export function NoteView(props: { collection: NoteCollection; backHref: string; backLabel: string }) {
  return (
    <Suspense fallback={<Blank />}>
      <NoteViewInner {...props} />
    </Suspense>
  );
}

function NoteViewInner({
  collection,
  backHref,
  backLabel,
}: {
  collection: NoteCollection;
  backHref: string;
  backLabel: string;
}) {
  const params = useSearchParams();
  const router = useRouter();
  const id = params.get("id") ?? "";
  const [data, update] = useData();
  const [editing, setEditing] = useState(params.get("edit") === "1");

  if (!data) return <Blank />;
  const s = data[collection].find((x) => x.id === id);
  const back = { href: backHref, label: backLabel };

  if (!s) {
    return (
      <main>
        <PageHeader back={back} title="Not here anymore" />
        <p className="px-5 text-[16px] text-fog">This {NOUN[collection]} was deleted.</p>
      </main>
    );
  }

  const patch = (p: Partial<Situation>) =>
    update((d) => ({ ...d, [collection]: d[collection].map((x) => (x.id === id ? { ...x, ...p } : x)) }));

  const remove = () => {
    if (!window.confirm(`Delete “${s.title || `this ${NOUN[collection]}`}”?`)) return;
    update((d) => ({ ...d, [collection]: d[collection].filter((x) => x.id !== id) }));
    router.replace(backHref);
  };

  return (
    <main className="pb-safe">
      <header className="pt-safe px-5 pb-8">
        <div className="flex min-h-11 items-center justify-between">
          <Link href={backHref} className="press -ml-2 flex min-h-11 items-center pr-3 text-[16px] text-fog">
            <ChevronLeft size={22} strokeWidth={1.75} aria-hidden />
            {backLabel}
          </Link>
          <HeaderButton onClick={() => setEditing((e) => !e)}>{editing ? "Done" : "Edit"}</HeaderButton>
        </div>
        {!editing && (
          <>
            <h1 className="mt-8 font-display text-[40px] leading-[1.02] tracking-[-0.01em]">{s.title || "Untitled"}</h1>
            {s.subtitle && <p className="mt-3 text-[17px] leading-snug text-fog">{s.subtitle}</p>}
          </>
        )}
      </header>

      <div className="px-4">
        {editing ? (
          <>
            <Field label="Title">
              <input className={inputClass} value={s.title} placeholder="What it's about" onChange={(e) => patch({ title: e.target.value })} />
            </Field>
            <Field label="The one thing to remember">
              <input className={inputClass} value={s.subtitle} placeholder="Short and clear" onChange={(e) => patch({ subtitle: e.target.value })} />
            </Field>
            <Field label="Quote (optional)">
              <textarea
                className={`${inputClass} min-h-24 resize-none`}
                value={s.quote ?? ""}
                placeholder="Words to say, or hers to remember"
                onChange={(e) => patch({ quote: e.target.value })}
              />
            </Field>
            <p className="label mb-2 px-1">Steps</p>
            <Card>
              <ListEditor items={s.steps} addLabel="Add a step" onChange={(steps) => patch({ steps })} />
            </Card>
            <OutlineButton onClick={remove} className="mt-8">
              Delete this {NOUN[collection]}
            </OutlineButton>
          </>
        ) : (
          <>
            {s.quote?.trim() && (
              <blockquote className="mb-6 border-l border-fog/40 pr-2 pl-5">
                <p className="font-display text-[28px] leading-[1.15] italic">“{s.quote.trim()}”</p>
              </blockquote>
            )}
            {s.steps.length > 0 ? (
              <Card>
                <ol className="divide-y divide-hairline">
                  {s.steps.map((step, i) => (
                    <li key={step.id} className="flex gap-4 px-5 py-4">
                      <span className="pt-[3px] font-mono text-[13px] text-fog tabular-nums" aria-hidden>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[18px] leading-snug">{step.text}</span>
                    </li>
                  ))}
                </ol>
              </Card>
            ) : (
              !s.quote?.trim() && <p className="px-1 text-[16px] text-fog">Nothing written yet. Tap Edit.</p>
            )}
          </>
        )}
      </div>
    </main>
  );
}
