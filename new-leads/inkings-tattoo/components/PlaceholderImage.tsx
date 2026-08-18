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
      className={`relative flex ${aspect} w-full flex-col items-center justify-center gap-3 rounded-[var(--radius-card)] border border-border bg-bark/40 text-center transition-transform duration-500 ease-[var(--ease-mass)] hover:scale-[1.015] ${className}`}
    >
      <p className="voice-label px-6 text-label text-driftwood">
        Photo placeholder
        <br />
        {label}
      </p>
    </div>
  );
}
