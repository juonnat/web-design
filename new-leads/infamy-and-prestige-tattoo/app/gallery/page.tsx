import type { Metadata } from "next";
import { businessModel } from "@/config/business-model";
import Reveal from "@/components/Reveal";
import PlaceholderImage from "@/components/PlaceholderImage";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: `Gallery | ${businessModel.name}`,
  description: `${businessModel.galleryCategories
    .map((category) => category.name)
    .join(", ")} tattoo work from ${businessModel.name}, browsable by category. Located in Passaic, NJ.`,
};

/**
 * Until the studio sends photographs, this page shows one clearly-marked
 * stand-in per style rather than a wall of two dozen empty squares, and
 * points at the studio's own Instagram — which is where its real, current
 * work actually lives. Swap each PlaceholderImage for a real <Image> and
 * grow the tiles per style once the photos arrive.
 */
export default function GalleryPage() {
  const instagram = businessModel.social.instagram;

  return (
    <div className="section py-16 md:py-24">
      <Reveal>
        <p className="voice-label text-label text-ember">Portfolio</p>
        <h1 className="voice-label mt-3 text-[clamp(2.25rem,7vw,4rem)] leading-[0.95] text-cream">Gallery</h1>
        <p className="voice-body mt-6 max-w-xl text-[17px] leading-relaxed text-cream/70">
          The shop works in four styles, and they ask for different things from you. Blackwork and traditional want
          a strong shape you can read across a room. Color wants time in the chair. Fine line wants patience while
          it heals. Find yours below, then call {businessModel.phone}.
        </p>
      </Reveal>

      {/* Staggered two-column layout — a 2x2 of identical squares is the
          default answer and reads as filler. The second column drops. */}
      <div className="mt-16 grid gap-x-10 gap-y-12 md:mt-24 md:grid-cols-2">
        {businessModel.galleryCategories.map((category, i) => (
          <Reveal
            key={category.name}
            delay={(i % 2) * 0.08}
            className={i % 2 === 1 ? "md:mt-24" : undefined}
          >
            <PlaceholderImage
              label={`${category.name} piece`}
              aspect={i % 2 === 1 ? "aspect-[4/5]" : "aspect-[5/4]"}
              image="/placeholders/artist-station.svg"
            />
            <h2 className="voice-label mt-6 text-heading-sm text-cream">{category.name}</h2>
            <p className="voice-body mt-3 max-w-md text-[17px] leading-relaxed text-cream/70">
              {category.description}
            </p>
          </Reveal>
        ))}
      </div>

      {instagram && (
        <Reveal className="mt-24 flex flex-col items-start gap-6 border-t border-border pt-12 md:mt-32 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="voice-label text-heading-sm text-cream">Photos live on Instagram</h2>
            <p className="voice-body mt-3 max-w-md text-[17px] leading-relaxed text-cream/70">
              The studio posts its work to its own account. That feed is the current record of what comes out of
              the shop, so start there.
            </p>
          </div>
          <Button href={instagram} variant="outline" className="shrink-0" target="_blank" rel="noreferrer">
            @infamyandprestige
          </Button>
        </Reveal>
      )}
    </div>
  );
}
