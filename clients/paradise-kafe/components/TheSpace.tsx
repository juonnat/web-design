import { SectionHeading } from "@/components/SectionHeading";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";

const SPACE_SHOTS = [
  {
    label: "Greenery draped over the counter archway",
    photo: "/greenery.webp",
  },
  {
    label: "Fresh off the counter",
    photo: "/pistachio-treat.webp",
  },
  {
    label: "Lounge and low-top seating",
    photo: "/seating.webp",
  },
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
              <Photo key={shot.label} src={shot.photo} alt={shot.label} aspectClass="aspect-square" />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
