import Reveal from "@/components/Reveal";

export default function FeatureCard({
  title,
  description,
  delay = 0,
}: {
  title: string;
  description: string;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className="rounded-[var(--radius-card)] border border-border bg-surface p-6 transition-colors duration-300 hover:border-border-strong md:p-8"
    >
      <p className="font-display text-lg font-bold text-ink md:text-xl">{title}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{description}</p>
    </Reveal>
  );
}
