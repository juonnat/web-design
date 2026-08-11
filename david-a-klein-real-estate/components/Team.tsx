import { TEAM } from "@/lib/business";
import { SectionHeading } from "@/components/SectionHeading";

export function Team() {
  return (
    <section id="team" className="section bg-surface-sunken py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="Meet the Team" title="The People Behind the Sale" />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {TEAM.map((member) => (
            <div key={member.name} className="flex gap-5 border border-line bg-surface p-6">
              <div
                className="voice-heading flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-dashed border-accent text-xl text-accent"
                aria-hidden
              >
                {member.initials}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="voice-heading text-xl text-ink">{member.name}</h3>
                <p className="voice-label text-xs text-accent">{member.role}</p>
                {member.note && <p className="mt-1 text-sm leading-relaxed text-mute">{member.note}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
