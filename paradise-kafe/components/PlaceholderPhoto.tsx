import type { LucideIcon } from "lucide-react";
import { Leaf } from "lucide-react";

const TONES = {
  forest: "bg-gradient-to-br from-[#e6d7ae] to-[#cfd9b8]",
  terracotta: "bg-gradient-to-br from-[#efe4c8] to-[#e3c3ab]",
  wood: "bg-gradient-to-br from-[#e6d7ae] to-[#d8c19a]",
} as const;

/**
 * Real interior/drink photography will be shot on-site and dropped in
 * here. Until then: a soft color-blocked panel with botanical line-art,
 * clearly labeled as a placeholder — never a stock photo standing in.
 */
export function PlaceholderPhoto({
  label,
  tone = "forest",
  aspectClass = "aspect-[4/5]",
  Icon = Leaf,
  className = "",
}: {
  label: string;
  tone?: keyof typeof TONES;
  aspectClass?: string;
  Icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div
      className={`leaf-texture relative overflow-hidden rounded-[28px] border border-line ${TONES[tone]} ${aspectClass} ${className}`}
    >
      <Icon
        aria-hidden
        className="absolute -bottom-6 -right-6 h-32 w-32 -rotate-12 text-ink/10 sm:h-40 sm:w-40"
        strokeWidth={1}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
        <span className="voice-label text-[10px] text-ink/45">Photo Placeholder</span>
        <span className="voice-body max-w-[220px] text-sm text-ink/60">{label}</span>
      </div>
    </div>
  );
}
