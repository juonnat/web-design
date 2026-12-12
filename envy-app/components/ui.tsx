"use client";

import Link from "next/link";
import { ArrowDown, ArrowUp, Check, ChevronLeft, Plus, Trash2, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Item } from "@/lib/types";
import { uid } from "@/lib/uid";

export function PageHeader({
  title,
  kicker,
  action,
}: {
  title: string;
  kicker?: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="cheetah cheetah-strip pt-safe px-5 pb-5">
      <div className="flex min-h-11 items-center justify-between">
        <Link href="/" className="press -ml-2 flex min-h-11 items-center pr-3 text-[17px] font-medium text-rose">
          <ChevronLeft size={26} strokeWidth={2.2} aria-hidden />
          Home
        </Link>
        {action}
      </div>
      {kicker && <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-cocoa/75">{kicker}</p>}
      <h1 className="mt-1 font-display text-[40px] leading-[1.02] font-semibold tracking-[-0.01em]">{title}</h1>
    </header>
  );
}

/** Outlined text button for header actions like Edit / Done. */
export function HeaderButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="press min-h-11 rounded-full border border-dashed border-mocha/60 px-5 text-[16px] font-semibold text-cocoa"
    >
      {children}
    </button>
  );
}

/** The single filled action on a screen. */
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
      className={`press flex min-h-16 w-full items-center justify-center gap-2 rounded-[22px] bg-rose px-6 text-[19px] font-semibold text-white ${className}`}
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
      className={`press flex min-h-14 w-full items-center justify-center gap-2 rounded-[20px] border-[1.5px] border-dashed border-mocha/50 px-5 text-[17px] font-semibold text-cocoa ${className}`}
    >
      {children}
    </button>
  );
}

export function Checkbox({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex size-8 shrink-0 items-center justify-center rounded-[10px] border-2 ${
        checked ? "border-rose bg-rose text-white" : "border-mocha/45 bg-white/70"
      }`}
    >
      {checked && <Check size={20} strokeWidth={3} />}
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
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className="flex min-h-16 w-full items-center gap-4 px-4 py-3 text-left"
    >
      <Checkbox checked={checked} />
      <span className="flex-1">
        <span className={`block text-[18px] leading-snug ${checked ? "text-cocoa/75 line-through decoration-rose/60" : ""}`}>
          {text}
        </span>
        {hint && <span className="mt-0.5 block text-[15px] text-rose">{hint}</span>}
      </span>
    </button>
  );
}

/** A card surface: blush, rounded, dashed rows inside. */
export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`overflow-hidden rounded-[24px] bg-blush ${className}`}>{children}</div>;
}

export function Divided({ children }: { children: React.ReactNode }) {
  return <div className="divide-y divide-dashed divide-mocha/30">{children}</div>;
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
      <button type="button" aria-label="Close" className="absolute inset-0 bg-cocoa/30" onClick={onClose} />
      <div
        ref={ref}
        tabIndex={-1}
        className="sheet-in pb-safe relative max-h-[88svh] w-full max-w-md overflow-y-auto rounded-t-[28px] bg-petal px-5 pt-3 outline-none"
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-mocha/30" />
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="font-display text-[28px] leading-tight font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="press flex size-11 items-center justify-center rounded-full border border-dashed border-mocha/50"
          >
            <X size={22} />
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
      <span className="mb-2 block text-[13px] font-semibold uppercase tracking-[0.14em] text-cocoa/75">{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  "w-full rounded-[16px] border-[1.5px] border-dashed border-mocha/45 bg-white/80 px-4 py-3.5 text-[17px] text-cocoa outline-none placeholder:text-mocha/60 focus:border-solid focus:border-rose";

/**
 * Inline editor for a list of short texts: edit in place, reorder, delete, add.
 * Used for routines, situation steps, the daily checklist and drink ideas.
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
          <div key={it.id} className="flex items-start gap-1 px-3 py-3">
            <textarea
              value={it.text}
              rows={Math.max(1, Math.ceil(it.text.length / 30))}
              onChange={(e) => onChange(items.map((x) => (x.id === it.id ? { ...x, text: e.target.value } : x)))}
              placeholder={placeholder}
              aria-label={`Item ${i + 1}`}
              className="min-h-11 flex-1 resize-none rounded-[12px] bg-white/80 px-3 py-2 text-[17px] leading-snug outline-none focus:outline-2 focus:outline-rose"
            />
            <IconBtn label="Move up" onClick={() => move(i, -1)} disabled={i === 0}>
              <ArrowUp size={20} />
            </IconBtn>
            <IconBtn label="Move down" onClick={() => move(i, 1)} disabled={i === items.length - 1}>
              <ArrowDown size={20} />
            </IconBtn>
            <IconBtn label="Delete" onClick={() => onChange(items.filter((x) => x.id !== it.id))}>
              <Trash2 size={20} />
            </IconBtn>
          </div>
        ))}
      </Divided>
      <button
        type="button"
        onClick={() => onChange([...items, { id: uid(), text: "" }])}
        className="press flex min-h-14 w-full items-center gap-2 border-t border-dashed border-mocha/30 px-4 text-[17px] font-semibold text-rose"
      >
        <Plus size={22} /> {addLabel}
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
      className="flex size-11 shrink-0 items-center justify-center rounded-full text-cocoa/75 disabled:opacity-25"
    >
      {children}
    </button>
  );
}
