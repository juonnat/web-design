"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { ChevronLeft } from "lucide-react";
import { Blank, Card, Field, HeaderButton, ListEditor, OutlineButton, inputClass } from "@/components/ui";
import { useData } from "@/lib/store";
import type { Situation } from "@/lib/types";

export default function SituationViewPage() {
  return (
    <Suspense fallback={<Blank />}>
      <SituationView />
    </Suspense>
  );
}

function SituationView() {
  const params = useSearchParams();
  const router = useRouter();
  const id = params.get("id") ?? "";
  const [data, update] = useData();
  const [editing, setEditing] = useState(params.get("edit") === "1");

  if (!data) return <Blank />;
  const s = data.situations.find((x) => x.id === id);

  if (!s) {
    return (
      <main className="pt-safe px-5">
        <Back />
        <p className="mt-8 font-display text-[26px]">This situation isn&apos;t here anymore.</p>
      </main>
    );
  }

  const patch = (p: Partial<Situation>) =>
    update((d) => ({ ...d, situations: d.situations.map((x) => (x.id === id ? { ...x, ...p } : x)) }));

  const remove = () => {
    if (!window.confirm(`Delete “${s.title || "this situation"}”?`)) return;
    update((d) => ({ ...d, situations: d.situations.filter((x) => x.id !== id) }));
    router.replace("/situations");
  };

  return (
    <main className="pb-safe">
      <header className="cheetah cheetah-strip pt-safe px-5 pb-6">
        <div className="flex min-h-11 items-center justify-between">
          <Back />
          <HeaderButton onClick={() => setEditing((e) => !e)}>{editing ? "Done" : "Edit"}</HeaderButton>
        </div>
        {!editing && (
          <>
            <h1 className="mt-4 font-display text-[38px] leading-[1.02] font-semibold">{s.title || "Untitled"}</h1>
            {s.subtitle && (
              <p className="mt-3 font-display text-[23px] leading-[1.2] italic text-rose">{s.subtitle}</p>
            )}
          </>
        )}
      </header>

      <div className="px-4">
        {editing ? (
          <>
            <Field label="Situation">
              <input
                className={inputClass}
                value={s.title}
                placeholder="What's happening"
                onChange={(e) => patch({ title: e.target.value })}
              />
            </Field>
            <Field label="The one thing to remember">
              <input
                className={inputClass}
                value={s.subtitle}
                placeholder="Short and clear"
                onChange={(e) => patch({ subtitle: e.target.value })}
              />
            </Field>
            <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-cocoa/75">Steps</p>
            <Card>
              <ListEditor items={s.steps} addLabel="Add a step" onChange={(steps) => patch({ steps })} />
            </Card>
            <OutlineButton onClick={remove} className="mt-8">
              Delete this situation
            </OutlineButton>
          </>
        ) : s.steps.length === 0 ? (
          <p className="px-1 text-[17px] text-cocoa/75">No steps yet. Tap Edit to write them.</p>
        ) : (
          <ol className="space-y-3">
            {s.steps.map((step, i) => (
              <li key={step.id} className="flex gap-4 rounded-[22px] bg-blush px-5 py-4">
                <span className="font-display text-[28px] leading-none font-semibold text-rose" aria-hidden>
                  {i + 1}
                </span>
                <span className="pt-0.5 text-[19px] leading-snug">{step.text}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </main>
  );
}

function Back() {
  return (
    <Link href="/situations" className="press -ml-2 flex min-h-11 items-center pr-3 text-[17px] font-medium text-rose">
      <ChevronLeft size={26} strokeWidth={2.2} aria-hidden />
      Situations
    </Link>
  );
}
