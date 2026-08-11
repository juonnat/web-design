import { ImageIcon } from "lucide-react";

type PlaceholderImageProps = {
  label: string;
  className?: string;
  aspect?: string;
};

/**
 * Clearly-marked stand-in for real tattoo/piercing photography. Swap the
 * parent's contents for a real <Image> once the client supplies photos —
 * nothing else about the layout needs to change.
 */
export default function PlaceholderImage({ label, className = "", aspect = "aspect-[4/5]" }: PlaceholderImageProps) {
  return (
    <div
      className={`relative flex ${aspect} w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-[var(--radius-card)] border border-dashed border-border-strong bg-surface text-center ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,108,255,0.08),transparent_60%)]" />
      <ImageIcon className="relative h-7 w-7 text-ink-faint" strokeWidth={1.5} />
      <p className="relative px-6 text-xs font-medium uppercase tracking-wide text-ink-faint">
        Photo placeholder
        <br />
        {label}
      </p>
    </div>
  );
}
