export default function Kicker({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong md:text-sm ${className}`}
    >
      {children}
    </p>
  );
}
