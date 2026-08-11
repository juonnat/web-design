import { MapPinned } from "lucide-react";
import { NEIGHBORHOODS } from "@/lib/business";
import { SectionHeading } from "@/components/SectionHeading";

export function Neighborhoods() {
  return (
    <section className="section py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="Where We Work" title="Areas We Serve" />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {NEIGHBORHOODS.map((n) => (
            <div key={n.name} className="flex flex-col gap-3 border border-line bg-surface p-6">
              <MapPinned className="h-6 w-6 text-accent" strokeWidth={1.5} aria-hidden />
              <h3 className="voice-heading text-lg text-ink">{n.name}</h3>
              <p className="text-sm leading-relaxed text-mute">{n.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
