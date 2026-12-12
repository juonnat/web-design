"use client";

import { Check, Copy, Plus, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Blank, Card, Divided, HeaderButton, IconBtn, OutlineButton, PageHeader, PrimaryButton, SectionTitle, haptic, inputClass } from "@/components/ui";
import {
  CAUSES,
  FELL_SHORT_ITEM_ID,
  MINUTES,
  NOT_SURE_ID,
  SIGNS,
  fillGoTo,
  nameFeeling,
  withFeeling,
} from "@/lib/overwhelm-seed";
import { useData } from "@/lib/store";
import type { AppData, Overwhelm } from "@/lib/types";
import { uid } from "@/lib/uid";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older iOS: fall back to a hidden textarea.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

/** Copy with a short "Copied" confirmation. */
function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const copy = async (key: string, text: string) => {
    if (await copyText(text)) {
      haptic();
      setCopied(key);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(null), 1600);
    }
  };
  return { copied, copy };
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`press min-h-11 rounded-full border px-4 text-[15px] font-medium ${
        on ? "border-bone bg-bone text-ink" : "border-hairline text-fog"
      }`}
    >
      {children}
    </button>
  );
}

export default function OverwhelmedPage() {
  const [data, update] = useData();
  const [editing, setEditing] = useState(false);
  const { copied, copy } = useCopy();
  const [cause, setCause] = useState("");
  const [custom, setCustom] = useState(false);
  const [minutes, setMinutes] = useState(5);
  const [signs, setSigns] = useState<string[]>([]);
  if (!data) return <Blank />;

  const ov = data.overwhelm;
  const setOv = (fn: (o: Overwhelm) => Overwhelm) => update((d) => ({ ...d, overwhelm: fn(d.overwhelm) }));
  const pieces = fillGoTo(ov.goTo, cause, minutes);
  const goToText = pieces.map((p) => p.text).join("");
  const feeling = nameFeeling(signs);
  const notSure = ov.scripts.find((s) => s.id === NOT_SURE_ID);
  const onChecklist = data.checklist.some((i) => i.id === FELL_SHORT_ITEM_ID);

  const fellShort = () => {
    haptic();
    update((d: AppData) =>
      d.checklist.some((i) => i.id === FELL_SHORT_ITEM_ID)
        ? d
        : { ...d, checklist: [...d.checklist, { id: FELL_SHORT_ITEM_ID, text: d.overwhelm.fallShortAction }] },
    );
  };
  const removeFromChecklist = () =>
    update((d) => ({ ...d, checklist: d.checklist.filter((i) => i.id !== FELL_SHORT_ITEM_ID) }));

  return (
    <main className="pb-safe">
      <PageHeader
        kicker="Breathe. Then say it."
        title="Overwhelmed"
        action={<HeaderButton onClick={() => setEditing((e) => !e)}>{editing ? "Done" : "Edit"}</HeaderButton>}
      />

      {/* Go-To: the hero */}
      <section className="px-4" aria-label="Go-To">
        <div className="raised-hi rounded-[26px] p-5">
          <p className="label">Go-To</p>
          {editing ? (
            <label className="mt-4 block">
              <span className="sr-only">Go-To line</span>
              <textarea
                className={`${inputClass} min-h-48 resize-y`}
                value={ov.goTo}
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="off"
                onChange={(e) => setOv((o) => ({ ...o, goTo: e.target.value }))}
              />
              <span className="mt-2 block text-[14px] text-fog">
                Keep [blank] where the blanks go: the first is what's getting to me, the second is the minutes.
              </span>
            </label>
          ) : (
            <>
              <p className="mt-4 font-display text-[27px] leading-[1.22]" aria-live="polite">
                {pieces.map((p, i) =>
                  p.filled ? (
                    <span key={i} className={`underline decoration-1 underline-offset-[6px] ${p.text === "___" ? "text-fog" : "text-rose"}`}>
                      {p.text}
                    </span>
                  ) : (
                    <span key={i}>{p.text}</span>
                  ),
                )}
              </p>

              <p className="label mt-6 mb-2.5">What's getting to me</p>
              <div className="flex flex-wrap gap-2">
                {CAUSES.map((c) => (
                  <Chip
                    key={c.label}
                    on={!custom && cause === c.fill}
                    onClick={() => {
                      setCustom(false);
                      setCause(cause === c.fill && !custom ? "" : c.fill);
                    }}
                  >
                    {c.label}
                  </Chip>
                ))}
                <Chip
                  on={custom}
                  onClick={() => {
                    setCustom(true);
                    setCause("");
                  }}
                >
                  Something else
                </Chip>
              </div>
              {custom && (
                <input
                  className={`${inputClass} mt-3`}
                  value={cause}
                  autoFocus
                  placeholder="What's getting to me"
                  autoCapitalize="off"
                  onChange={(e) => setCause(e.target.value)}
                  aria-label="What's getting to me"
                />
              )}

              <p className="label mt-6 mb-2.5">Minutes</p>
              <div className="flex flex-wrap gap-2">
                {MINUTES.map((m) => (
                  <Chip key={m} on={minutes === m} onClick={() => setMinutes(m)}>
                    <span className="font-mono tabular-nums">{m}</span>
                  </Chip>
                ))}
              </div>

              <PrimaryButton className="mt-6" onClick={() => copy("goto", goToText)}>
                {copied === "goto" ? <Check size={20} strokeWidth={2} /> : <Copy size={20} strokeWidth={1.75} />}
                {copied === "goto" ? "Copied" : "Copy my Go-To"}
              </PrimaryButton>
            </>
          )}
        </div>
      </section>

      {/* Breakdown */}
      <section className="mt-10 px-4" aria-label="Why it works">
        <SectionTitle>Why it works</SectionTitle>
        <Card>
          <Divided>
            {ov.breakdown.map((b) =>
              editing ? (
                <div key={b.id} className="flex items-start gap-1 py-3 pr-2 pl-3">
                  <div className="flex-1 space-y-2">
                    <input
                      className={`${inputClass} py-2.5 text-[16px]`}
                      value={b.phrase}
                      placeholder="The phrase"
                      aria-label="Phrase"
                      autoCapitalize="off"
                      onChange={(e) => setOv((o) => ({ ...o, breakdown: o.breakdown.map((x) => (x.id === b.id ? { ...x, phrase: e.target.value } : x)) }))}
                    />
                    <input
                      className={`${inputClass} py-2.5 text-[16px]`}
                      value={b.why}
                      placeholder="Why it matters"
                      aria-label="Why it matters"
                      autoCapitalize="off"
                      onChange={(e) => setOv((o) => ({ ...o, breakdown: o.breakdown.map((x) => (x.id === b.id ? { ...x, why: e.target.value } : x)) }))}
                    />
                  </div>
                  <IconBtn label="Delete" onClick={() => setOv((o) => ({ ...o, breakdown: o.breakdown.filter((x) => x.id !== b.id) }))}>
                    <Trash2 size={18} strokeWidth={1.75} />
                  </IconBtn>
                </div>
              ) : (
                <div key={b.id} className="px-5 py-4">
                  <p className="text-[17px] leading-snug">“{b.phrase}”</p>
                  <p className="mt-1 text-[15px] leading-snug text-fog">{b.why}</p>
                </div>
              ),
            )}
          </Divided>
          {editing && (
            <button
              type="button"
              onClick={() => setOv((o) => ({ ...o, breakdown: [...o.breakdown, { id: uid(), phrase: "", why: "" }] }))}
              className="press flex min-h-14 w-full items-center gap-2 border-t border-hairline px-5 text-[16px] font-medium"
            >
              <Plus size={20} strokeWidth={1.75} className="text-fog" /> Add a phrase
            </button>
          )}
        </Card>
      </section>

      {/* During / Before */}
      <section className="mt-10 px-4" aria-label="During / Before">
        <SectionTitle>During / Before</SectionTitle>
        <div className="space-y-3">
          {ov.scripts.map((s) =>
            editing ? (
              <div key={s.id} className="raised rounded-[22px] p-4">
                <div className="flex items-center gap-1">
                  <input
                    className={`${inputClass} flex-1 py-2.5 text-[16px]`}
                    value={s.label}
                    placeholder="Label"
                    aria-label="Label"
                    autoCapitalize="off"
                    onChange={(e) => setOv((o) => ({ ...o, scripts: o.scripts.map((x) => (x.id === s.id ? { ...x, label: e.target.value } : x)) }))}
                  />
                  <IconBtn label="Delete script" onClick={() => setOv((o) => ({ ...o, scripts: o.scripts.filter((x) => x.id !== s.id) }))}>
                    <Trash2 size={18} strokeWidth={1.75} />
                  </IconBtn>
                </div>
                <textarea
                  className={`${inputClass} mt-2 min-h-28 resize-y text-[16px]`}
                  value={s.text}
                  placeholder="The line, the way I'd say it"
                  aria-label="Line"
                  spellCheck={false}
                  autoCorrect="off"
                  autoCapitalize="off"
                  onChange={(e) => setOv((o) => ({ ...o, scripts: o.scripts.map((x) => (x.id === s.id ? { ...x, text: e.target.value } : x)) }))}
                />
              </div>
            ) : (
              <article key={s.id} className="raised rounded-[22px] py-4 pr-2 pl-5">
                <div className="flex items-start gap-2">
                  <div className="min-w-0 flex-1 pt-1">
                    <p className="label">{s.label}</p>
                    <p className="mt-2 text-[18px] leading-[1.4]">
                      {s.text}
                      {s.id === NOT_SURE_ID && feeling && <span className="text-rose"> i think i&apos;m {feeling.say}</span>}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copy(s.id, s.id === NOT_SURE_ID && feeling ? withFeeling(s.text, feeling.say) : s.text)}
                    aria-label={`Copy the ${s.label} line`}
                    className="press flex size-11 shrink-0 items-center justify-center rounded-full border border-hairline text-fog"
                  >
                    {copied === s.id ? <Check size={18} strokeWidth={2} className="text-bone" /> : <Copy size={18} strokeWidth={1.75} />}
                  </button>
                </div>
                {copied === s.id && <p className="mt-2 text-[14px] text-fog" role="status">Copied</p>}
              </article>
            ),
          )}
          {editing && (
            <OutlineButton onClick={() => setOv((o) => ({ ...o, scripts: [...o.scripts, { id: uid(), label: "", text: "" }] }))}>
              <Plus size={20} strokeWidth={1.75} className="text-fog" /> Add a script
            </OutlineButton>
          )}
        </div>
      </section>

      {/* Name the feeling */}
      {!editing && (
        <section className="mt-10 px-4" aria-label="Name the feeling">
          <SectionTitle>Name the feeling</SectionTitle>
          <p className="mb-4 px-1 text-[15px] leading-snug text-fog">Tap what I'm doing or how I look right now.</p>
          <div className="flex flex-wrap gap-2">
            {SIGNS.map((s) => (
              <Chip
                key={s.id}
                on={signs.includes(s.id)}
                onClick={() => setSigns((x) => (x.includes(s.id) ? x.filter((y) => y !== s.id) : [...x, s.id]))}
              >
                {s.label}
              </Chip>
            ))}
          </div>
          {feeling && (
            <div className="raised mt-5 rounded-[22px] p-5" role="status">
              <p className="label">Say</p>
              <p className="mt-2 font-display text-[40px] leading-none">{feeling.word}</p>
              {notSure && (
                <>
                  <p className="mt-5 text-[16px] leading-[1.45] text-fog">
                    {notSure.text} <span className="text-bone">i think i&apos;m {feeling.say}</span>
                  </p>
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => copy("feeling", withFeeling(notSure.text, feeling.say))}
                      className="press flex min-h-11 items-center gap-2 rounded-full border border-hairline px-4 text-[15px] font-medium"
                    >
                      {copied === "feeling" ? <Check size={18} strokeWidth={2} /> : <Copy size={18} strokeWidth={1.75} className="text-fog" />}
                      {copied === "feeling" ? "Copied" : `Copy the ${notSure.label} line`}
                    </button>
                    <button type="button" onClick={() => setSigns([])} className="press min-h-11 px-3 text-[15px] text-fog">
                      Clear
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </section>
      )}

      {/* If I fall short */}
      <section className="mt-10 px-4 pb-10" aria-label="If I fall short">
        <SectionTitle>If I fall short</SectionTitle>
        <Card className="p-5">
          <p className="text-[15px] text-fog">If I miss any of these, the daily action is:</p>
          {editing ? (
            <textarea
              className={`${inputClass} mt-3 min-h-24 resize-y`}
              value={ov.fallShortAction}
              aria-label="Daily action"
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="off"
              onChange={(e) => setOv((o) => ({ ...o, fallShortAction: e.target.value }))}
            />
          ) : (
            <p className="mt-3 font-display text-[24px] leading-[1.25]">“{ov.fallShortAction}”</p>
          )}
          {!editing && (
            <div className="mt-5">
              {onChecklist ? (
                <>
                  <p className="flex items-center gap-2 text-[15px]">
                    <Check size={18} strokeWidth={2} className="text-fog" /> On my daily checklist
                  </p>
                  <button type="button" onClick={removeFromChecklist} className="press mt-2 min-h-11 text-[15px] text-fog underline underline-offset-4">
                    Take it off the checklist
                  </button>
                </>
              ) : (
                <OutlineButton onClick={fellShort}>I fell short today</OutlineButton>
              )}
            </div>
          )}
        </Card>
      </section>
    </main>
  );
}
