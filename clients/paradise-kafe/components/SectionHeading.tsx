export function SectionHeading({
  kicker,
  title,
  align = "left",
}: {
  kicker: string;
  title: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`flex flex-col gap-3 ${align === "center" ? "items-center text-center" : ""}`}>
      <span className="voice-label text-xs text-terracotta">{kicker}</span>
      <h2 className="voice-heading text-3xl text-ink sm:text-4xl md:text-5xl">{title}</h2>
    </div>
  );
}
