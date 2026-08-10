import type { Metadata } from "next";
import { BUSINESS, WHY_PARADISE } from "@/lib/business";
import { SectionHeading } from "@/components/SectionHeading";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About | Paradise Kafe",
  description:
    "Mo and Waj opened Paradise Kafe in September 2025, blending Egyptian and Pakistani coffee traditions in a plant-filled Bethlehem, PA cafe.",
};

export default function AboutPage() {
  return (
    <>
      <section className="section py-16 sm:py-24">
        <Reveal className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Photo
            src="/team-counter.webp"
            alt="The Paradise Kafe team behind the counter, chalkboard menu overhead"
            aspectClass="aspect-[4/5]"
            className="w-full"
            priority
          />

          <div className="flex flex-col gap-5">
            <SectionHeading kicker="Our Story" title="Two Friends, One Empty Room" />
            <p className="voice-body text-lg text-mute">
              Mohamed &ldquo;Mo&rdquo; Abdelaziz and Wajahat &ldquo;Waj&rdquo; Siddique are longtime
              friends who opened Paradise Kafe in {BUSINESS.founded}. They started with an empty white
              room on N New St and built it, piece by piece, into the plant-filled space it is today.
            </p>
            <p className="voice-body text-lg text-mute">
              Mo&rsquo;s Egyptian roots and Waj&rsquo;s Pakistani roots shape the menu as much as the
              decor — Arabic coffee brewed tableside in hot sand sits next to karak tea, matcha, and
              classic espresso. It&rsquo;s a fusion neither of them saw anywhere else in the Lehigh
              Valley, so they built it themselves.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="section bg-surface py-16 sm:py-24">
        <Reveal className="mx-auto max-w-6xl">
          <SectionHeading kicker="Why Paradise" title="Why We Built It This Way" />

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {WHY_PARADISE.map((beat, i) => (
              <div key={beat.title} className="flex flex-col gap-2 border-t border-line pt-5">
                <span className="voice-heading text-3xl text-terracotta/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="voice-heading text-xl text-ink">{beat.title}</h3>
                <p className="voice-body text-sm text-mute">{beat.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
