type PlaceholderImageProps = {
  label: string;
  className?: string;
  aspect?: string;
  /** Optional local SVG/illustration shown behind the label — still a
   * stand-in, never presented as this studio's real photography. */
  image?: string;
};

/**
 * Clearly-marked stand-in for real tattoo/piercing photography. Swap the
 * parent's contents for a real <Image> once the client supplies photos —
 * nothing else about the layout needs to change.
 */
export default function PlaceholderImage({ label, className = "", aspect = "aspect-[4/5]", image }: PlaceholderImageProps) {
  return (
    <div
      className={`relative flex ${aspect} w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-[var(--radius-card)] border border-border bg-bark/40 text-center transition-transform duration-500 ease-[var(--ease-mass)] hover:scale-[1.015] ${className}`}
    >
      {image && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-70"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-shadow/40" />
        </>
      )}
      <p className="voice-label relative px-6 text-label text-driftwood">
        Photo placeholder
        <br />
        {label}
      </p>
    </div>
  );
}
