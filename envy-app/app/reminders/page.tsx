"use client";

import { useState } from "react";
import { CalendarPlus, ChevronRight, Plus, Share } from "lucide-react";
import {
  Blank,
  Card,
  CheckRow,
  Divided,
  Field,
  HeaderButton,
  ListEditor,
  OutlineButton,
  PageHeader,
  PrimaryButton,
  Sheet,
  inputClass,
} from "@/components/ui";
import { deliverFile, toBase64Url } from "@/lib/files";
import { doneToday, toggleCheck, useNow } from "@/lib/hooks";
import { buildIcs, describeRepeat } from "@/lib/ics";
import { useData } from "@/lib/store";
import { blockFor, dateKey, dayOfYear } from "@/lib/time";
import type { Reminder, Repeat } from "@/lib/types";
import { uid } from "@/lib/uid";

const CHECKLIST_TITLE = {
  morning: "Every day, starting now",
  afternoon: "Every day, still time",
  evening: "Every day, before bed",
  night: "Every day, last chance",
} as const;

export default function RemindersPage() {
  const [data, update] = useData();
  const now = useNow();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Reminder | null>(null);
  const [note, setNote] = useState<string | null>(null);

  if (!data) return <Blank />;

  const done = doneToday(data, now);
  const drink = data.drinks.length ? data.drinks[dayOfYear(now) % data.drinks.length].text : null;

  const addToCalendar = () => {
    if (data.reminders.length === 0) return;
    // A real navigation to a text/calendar URL is what makes iOS show "Add All".
    const d = toBase64Url(JSON.stringify(data.reminders));
    window.location.href = `/api/calendar?d=${d}&day=${dateKey(now)}`;
  };

  const shareFile = async () => {
    const res = await deliverFile("envy-reminders.ics", "text/calendar", buildIcs(data.reminders, now));
    if (res === "downloaded") setNote("Saved envy-reminders.ics. Open it to add the reminders to your calendar.");
  };

  const saveDraft = (r: Reminder) => {
    update((d) => {
      const exists = d.reminders.some((x) => x.id === r.id);
      return { ...d, reminders: exists ? d.reminders.map((x) => (x.id === r.id ? r : x)) : [...d.reminders, r] };
    });
    setDraft(null);
  };

  const deleteDraft = (r: Reminder) => {
    if (!window.confirm(`Delete “${r.title || "this reminder"}”?`)) return;
    update((d) => ({ ...d, reminders: d.reminders.filter((x) => x.id !== r.id) }));
    setDraft(null);
  };

  return (
    <main className="pb-safe">
      <PageHeader
        kicker={CHECKLIST_TITLE[blockFor(now)]}
        title="Reminders"
        action={<HeaderButton onClick={() => setEditing((e) => !e)}>{editing ? "Done" : "Edit"}</HeaderButton>}
      />

      <div className="space-y-8 px-4">
        <section>
          <SectionTitle>Daily checklist</SectionTitle>
          <Card>
            {editing ? (
              <ListEditor
                items={data.checklist}
                addLabel="Add to checklist"
                onChange={(checklist) => update((d) => ({ ...d, checklist }))}
              />
            ) : data.checklist.length === 0 ? (
              <p className="px-5 py-4 text-[16px] text-cocoa/75">Nothing on the list. Tap Edit to add.</p>
            ) : (
              <Divided>
                {data.checklist.map((it) => (
                  <CheckRow
                    key={it.id}
                    text={it.text}
                    checked={done.has(it.id)}
                    onToggle={() => update((d) => toggleCheck(d, it.id, now))}
                  />
                ))}
              </Divided>
            )}
          </Card>
        </section>

        <section>
          <SectionTitle>Water bottle ideas</SectionTitle>
          {drink && !editing && (
            <p className="mb-3 px-1 font-display text-[22px] leading-snug">
              Today: <span className="italic text-rose">{drink}</span>
            </p>
          )}
          {editing ? (
            <Card>
              <ListEditor
                items={data.drinks}
                addLabel="Add an idea"
                placeholder="Lemon and cucumber…"
                onChange={(drinks) => update((d) => ({ ...d, drinks }))}
              />
            </Card>
          ) : (
            <p className="px-1 text-[16px] leading-relaxed text-cocoa/75">
              A different one each day, from {data.drinks.length} ideas. Tap Edit to change the list.
            </p>
          )}
        </section>

        <section>
          <SectionTitle>Calendar reminders</SectionTitle>
          <div className="space-y-3">
            {data.reminders.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setDraft(r)}
                className="press flex min-h-20 w-full items-center gap-3 rounded-[22px] bg-blush px-5 py-4 text-left"
              >
                <span className="flex-1">
                  <span className="block text-[19px] leading-snug font-semibold">{r.title || "Untitled"}</span>
                  <span className="mt-0.5 block text-[15px] text-cocoa/75">
                    {describeRepeat(r)}
                    {r.headsUpDays > 0 && ` · heads-up ${r.headsUpDays} day${r.headsUpDays === 1 ? "" : "s"} before`}
                  </span>
                </span>
                <ChevronRight size={22} className="text-cocoa/75" aria-hidden />
              </button>
            ))}
            <OutlineButton onClick={() => setDraft(newReminder())}>
              <Plus size={22} /> Add a reminder
            </OutlineButton>
          </div>

          <div className="mt-6 space-y-3">
            <PrimaryButton onClick={addToCalendar}>
              <CalendarPlus size={24} /> Add to iPhone Calendar
            </PrimaryButton>
            <OutlineButton onClick={shareFile}>
              <Share size={20} /> Share the calendar file instead
            </OutlineButton>
            {note && <p className="px-1 text-[15px] text-cocoa/75">{note}</p>}
            <p className="px-1 text-[15px] leading-relaxed text-cocoa/75">
              Your iPhone alerts you at each time. Changed a reminder? Delete the old Envy events in Calendar, then add
              them again.
            </p>
          </div>
        </section>
      </div>

      <Sheet open={!!draft} title={draft && data.reminders.some((x) => x.id === draft.id) ? "Edit reminder" : "New reminder"} onClose={() => setDraft(null)}>
        {draft && (
          <ReminderForm
            key={draft.id}
            initial={draft}
            isNew={!data.reminders.some((x) => x.id === draft.id)}
            onSave={saveDraft}
            onDelete={deleteDraft}
          />
        )}
      </Sheet>
    </main>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 px-1 font-display text-[26px] font-semibold">{children}</h2>;
}

function newReminder(): Reminder {
  return { id: uid(), title: "", note: "", repeat: "daily", time: "09:00", headsUpDays: 0 };
}

const REPEAT_LABEL: Record<Repeat, string> = {
  daily: "Every day",
  weekdays: "Weekdays",
  weekly: "Once a week",
  monthly: "Once a month",
  yearly: "Once a year",
};
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function ReminderForm({
  initial,
  isNew,
  onSave,
  onDelete,
}: {
  initial: Reminder;
  isNew: boolean;
  onSave: (r: Reminder) => void;
  onDelete: (r: Reminder) => void;
}) {
  const [r, setR] = useState<Reminder>(initial);
  const set = (p: Partial<Reminder>) => setR((x) => ({ ...x, ...p }));
  const days = r.repeat === "yearly" ? new Date(2024, r.month ?? 1, 0).getDate() : 31;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!r.title.trim()) return;
        onSave({ ...r, title: r.title.trim(), note: r.note.trim() });
      }}
    >
      <Field label="What">
        <input className={inputClass} value={r.title} required placeholder="Leave a note on her desk" onChange={(e) => set({ title: e.target.value })} />
      </Field>
      <Field label="Note (optional)">
        <input className={inputClass} value={r.note} placeholder="Shows in the calendar event" onChange={(e) => set({ note: e.target.value })} />
      </Field>
      <Field label="Repeats">
        <select
          className={inputClass}
          value={r.repeat}
          onChange={(e) => {
            const repeat = e.target.value as Repeat;
            set({
              repeat,
              weekday: repeat === "weekly" ? (r.weekday ?? 1) : undefined,
              day: repeat === "monthly" || repeat === "yearly" ? (r.day ?? 1) : undefined,
              month: repeat === "yearly" ? (r.month ?? 1) : undefined,
            });
          }}
        >
          {(Object.keys(REPEAT_LABEL) as Repeat[]).map((k) => (
            <option key={k} value={k}>
              {REPEAT_LABEL[k]}
            </option>
          ))}
        </select>
      </Field>
      {r.repeat === "weekly" && (
        <Field label="On">
          <select className={inputClass} value={r.weekday ?? 1} onChange={(e) => set({ weekday: +e.target.value })}>
            {WEEKDAYS.map((w, i) => (
              <option key={w} value={i}>
                {w}
              </option>
            ))}
          </select>
        </Field>
      )}
      {r.repeat === "yearly" && (
        <Field label="Month">
          <select
            className={inputClass}
            value={r.month ?? 1}
            onChange={(e) => {
              const month = +e.target.value;
              const max = new Date(2024, month, 0).getDate();
              set({ month, day: Math.min(r.day ?? 1, max) });
            }}
          >
            {MONTHS.map((m, i) => (
              <option key={m} value={i + 1}>
                {m}
              </option>
            ))}
          </select>
        </Field>
      )}
      {(r.repeat === "monthly" || r.repeat === "yearly") && (
        <Field label="Day of the month">
          <select className={inputClass} value={r.day ?? 1} onChange={(e) => set({ day: +e.target.value })}>
            {Array.from({ length: days }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </Field>
      )}
      {r.repeat === "monthly" && (r.day ?? 1) > 28 && (
        <p className="-mt-3 mb-5 text-[15px] text-cocoa/75">Months without that day are skipped.</p>
      )}
      <Field label="Time">
        <input type="time" className={inputClass} value={r.time} required onChange={(e) => set({ time: e.target.value || "09:00" })} />
      </Field>
      <Field label="Heads-up alert">
        <select className={inputClass} value={r.headsUpDays} onChange={(e) => set({ headsUpDays: +e.target.value })}>
          <option value={0}>None</option>
          <option value={1}>1 day before</option>
          <option value={2}>2 days before</option>
          <option value={3}>3 days before</option>
          <option value={7}>1 week before</option>
          <option value={14}>2 weeks before</option>
        </select>
      </Field>
      <div className="space-y-3 pt-2">
        <PrimaryButton type="submit">{isNew ? "Add reminder" : "Save"}</PrimaryButton>
        {!isNew && <OutlineButton onClick={() => onDelete(initial)}>Delete reminder</OutlineButton>}
      </div>
    </form>
  );
}
