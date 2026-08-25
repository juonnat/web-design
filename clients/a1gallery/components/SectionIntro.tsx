import Kicker from "@/components/Kicker";
import Reveal from "@/components/Reveal";

export default function SectionIntro({
  kicker,
  heading,
  description,
  align = "left",
  className = "",
}: {
  kicker: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      <Kicker>{kicker}</Kicker>
      <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
        {heading}
      </h2>
      {description && <p className="mt-4 text-[15px] leading-relaxed text-ink-muted md:text-base">{description}</p>}
    </Reveal>
  );
}
