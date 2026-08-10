import { SectionHeading } from "@/components/SectionHeading";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";
import { Reveal } from "@/components/Reveal";
import { Sprout, TreeDeciduous, Sofa } from "lucide-react";

const SPACE_SHOTS = [
  { label: "Greenery draped from the ceiling and walls", tone: "forest" as const, Icon: TreeDeciduous },
  { label: "The live-edge wood counter", tone: "wood" as const, Icon: Sprout },
  { label: "Lounge and low-top seating for about 20", tone: "terracotta" as const, Icon: Sofa },
];

export function TheSpace() {
  return (
    <section className="section bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading kicker="The Space" title="Come Sit With Us" />
          <p className="voice-body mt-5 max-w-2xl text-lg text-mute">
            Local artwork on the walls, greenery overhead, and a live-edge wood counter — Paradise was
            built to be a place you settle into. Bring a laptop, bring a friend, or bring nothing but
            time to spend.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {SPACE_SHOTS.map((shot) => (
              <PlaceholderPhoto key={shot.label} label={shot.label} tone={shot.tone} Icon={shot.Icon} aspectClass="aspect-square" />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
