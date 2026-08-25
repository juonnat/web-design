import type { LucideIcon } from "lucide-react";
import { KeyRound, HandHeart, Tag, Building2 } from "lucide-react";
import { SPECIALTIES } from "@/lib/business";
import { SectionHeading } from "@/components/SectionHeading";

const ICONS: Record<string, LucideIcon> = {
  buying: KeyRound,
  "first-time": HandHeart,
  listing: Tag,
  townhomes: Building2,
};

export function Specialties() {
  return (
    <section id="specialties" className="section py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="What We Do" title="Real Estate, Done Right" />

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALTIES.map((specialty) => {
            const Icon = ICONS[specialty.id];
            return (
              <div key={specialty.id} className="flex flex-col gap-3 bg-surface p-6">
                <Icon className="h-8 w-8 text-accent" strokeWidth={1.5} aria-hidden />
                <h3 className="voice-heading text-xl text-ink">{specialty.name}</h3>
                <p className="text-sm leading-relaxed text-mute">{specialty.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
