type InitialsAvatarProps = {
  name: string;
  className?: string;
  aspect?: string;
};

function getInitials(name: string) {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
  return initials || "?";
}

/**
 * Stands in for a named artist's headshot before they've sent a photo — a
 * plain monogram, not a box labeled "photo placeholder", which reads as
 * broken rather than as a deliberate design choice.
 */
export default function InitialsAvatar({ name, className = "", aspect = "aspect-square" }: InitialsAvatarProps) {
  return (
    <div
      className={`flex ${aspect} w-full items-center justify-center overflow-hidden rounded-[var(--radius-card)] border border-border bg-bark/40 ${className}`}
    >
      <span className="voice-label text-[clamp(1.5rem,6vw,2.5rem)] text-driftwood">{getInitials(name)}</span>
    </div>
  );
}
