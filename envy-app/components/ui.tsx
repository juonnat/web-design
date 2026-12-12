"use client";

import Link from "next/link";
import { ArrowDown, ArrowUp, ChevronLeft, Plus, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Item } from "@/lib/types";
import { uid } from "@/lib/uid";

/** A short tap on phones that support it. iPhone Safari ignores this, so the drawn check carries the feedback there. */
export function haptic() {
  try {
    navigator.vibrate?.(12);
  } catch {
    /* unsupported */
  }
}

export function PageHeader({
  title,
  kicker,
  action,
  back = { href: "/", label: "Home" },
}: {
  title: string;
  kicker?: string;
  action?: React.ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <header className="pt-safe px-5 pb-7">
      <div className="flex min-h-11 items-center justify-between">
        <Link href={back.href} className="press -ml-2 flex min-h-11 items-center pr-3 text-[16px] text-fog">
          <ChevronLeft size={22} strokeWidth={1.75} aria-hidden />
          {back.label}
        </Link>
        {action}
      </div>
      {kicker && <p className="label mt-6">{kicker}</p>}
      <h1 className="mt-2 font-display text-[44px] leading-[1] tracking-[-0.01em]">{title}</h1>
    </header>
  );
}

/** Quiet pill for header actions like Edit / Done. */
export function HeaderButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="press min-h-10 rounded-full border border-hairline bg-midnight px-5 text-[15px] font-medium text-bone"
    >
      {children}
    </button>
  );
}

/** The single key action on a screen: the only rose surface. */
export function PrimaryButton({
  onClick,
  children,
  type = "button",
  className = "",
}: {
  onClick?: () => void;
  children: React.ReactNode;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`press flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-rose px-6 text-[17px] font-semibold text-bone ${className}`}
    >
      {children}
    </button>
  );
}

export function OutlineButton({
  onClick,
  children,
  className = "",
  type = "button",
}: {
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`press flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full border border-hairline px-5 text-[16px] font-medium text-bone ${className}`}
    >
      {children}
    </button>
  );
}

/** Two-to-three way choice as a solid pill track. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="grid rounded-full border border-hairline bg-midnight p-1"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="tab"
          aria-selected={value === o.id}
          onClick={() => onChange(o.id)}
          className={`min-h-11 rounded-full text-[15px] font-medium ${
            value === o.id ? "raised-hi text-bone" : "text-fog"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Checkbox({ checked, fresh, size = 28 }: { checked: boolean; fresh?: boolean; size?: number }) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className={`check-fill flex shrink-0 items-center justify-center rounded-full border-[1.5px] ${
        checked ? "border-rose bg-rose" : "border-fog/50 bg-transparent"
      }`}
    >
      {checked && (
        <svg viewBox="0 0 24 24" width={size * 0.62} height={size * 0.62} className={`check-draw ${fresh ? "is-new" : ""}`}>
          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="var(--color-bone)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

export function CheckRow({
  text,
  hint,
  checked,
  onToggle,
}: {
  text: string;
  hint?: string;
  checked: boolean;
  onToggle: () => void;
}) {
  // Animate only a check the user just made, never boxes that load already checked.
  const [fresh, setFresh] = useState(false);
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => {
        if (!checked) haptic();
        setFresh(!checked);
        onToggle();
      }}
      className="press flex min-h-16 w-full items-center gap-4 px-5 py-3.5 text-left"
    >
      <Checkbox checked={checked} fresh={fresh} />
      <span className="flex-1">
        <span className={`block text-[17px] leading-snug ${checked ? "text-fog line-through decoration-fog/50" : ""}`}>{text}</span>
        {hint && <span className="mt-1 block text-[14px] text-fog">{hint}</span>}
      </span>
    </button>
  );
}

/** A raised card surface. `hi` lifts it one step for the most important card on screen. */
export function Card({ children, className = "", hi }: { children: React.ReactNode; className?: string; hi?: boolean }) {
  return <div className={`overflow-hidden rounded-[22px] ${hi ? "raised-hi" : "raised"} ${className}`}>{children}</div>;
}

export function Divided({ children }: { children: React.ReactNode }) {
  return <div className="divide-y divide-hairline">{children}</div>;
}

export function SectionTitle({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-baseline justify-between px-1">
      <h2 className="font-display text-[28px] leading-tight">{children}</h2>
      {aside}
    </div>
  );
}

/** Blank frame while localStorage loads, sized like a page so nothing jumps. */
export function Blank() {
  return <div className="min-h-svh" aria-busy="true" />;
}

export function Sheet({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    ref.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" aria-label="Close" className="absolute inset-0 bg-[#03060e]/70" onClick={onClose} />
      <div
        ref={ref}
        tabIndex={-1}
        className="sheet-in pb-safe raised relative max-h-[90svh] w-full max-w-md overflow-y-auto rounded-t-[28px] px-5 pt-3 outline-none"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-hairline" />
        <div className="mb-6 flex items-center justify-between gap-3">
          <h2 className="font-display text-[30px] leading-tight">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="press flex size-10 items-center justify-center rounded-full border border-hairline text-fog"
          >
            <X size={20} strokeWidth={1.75} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="mb-5 block">
      <span className="label mb-2 block">{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  "w-full rounded-[14px] border border-hairline bg-ink px-4 py-3.5 text-[17px] text-bone outline-none placeholder:text-fog/60 focus:border-fog";

/**
 * Inline editor for a list of short texts: edit in place, reorder, delete, add.
 * Used for routines, note steps, the daily checklist and drink ideas.
 */
export function ListEditor({
  items,
  onChange,
  addLabel = "Add",
  placeholder = "Write it the way you'd say it",
}: {
  items: Item[];
  onChange: (next: Item[]) => void;
  addLabel?: string;
  placeholder?: string;
}) {
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = items.slice();
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div>
      <Divided>
        {items.map((it, i) => (
          <div key={it.id} className="flex items-start gap-1 py-3 pr-2 pl-3">
            <textarea
              value={it.text}
              rows={Math.max(1, Math.ceil(it.text.length / 28))}
              onChange={(e) => onChange(items.map((x) => (x.id === it.id ? { ...x, text: e.target.value } : x)))}
              placeholder={placeholder}
              aria-label={`Item ${i + 1}`}
              className="min-h-11 flex-1 resize-none rounded-[12px] border border-hairline bg-ink px-3 py-2.5 text-[16px] leading-snug outline-none focus:border-fog"
            />
            <IconBtn label="Move up" onClick={() => move(i, -1)} disabled={i === 0}>
              <ArrowUp size={18} strokeWidth={1.75} />
            </IconBtn>
            <IconBtn label="Move down" onClick={() => move(i, 1)} disabled={i === items.length - 1}>
              <ArrowDown size={18} strokeWidth={1.75} />
            </IconBtn>
            <IconBtn label="Delete" onClick={() => onChange(items.filter((x) => x.id !== it.id))}>
              <Trash2 size={18} strokeWidth={1.75} />
            </IconBtn>
          </div>
        ))}
      </Divided>
      <button
        type="button"
        onClick={() => onChange([...items, { id: uid(), text: "" }])}
        className="press flex min-h-14 w-full items-center gap-2 border-t border-hairline px-5 text-[16px] font-medium text-bone"
      >
        <Plus size={20} strokeWidth={1.75} className="text-fog" /> {addLabel}
      </button>
    </div>
  );
}

export function IconBtn({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="flex size-11 shrink-0 items-center justify-center rounded-full text-fog disabled:opacity-25"
    >
      {children}
    </button>
  );
}
