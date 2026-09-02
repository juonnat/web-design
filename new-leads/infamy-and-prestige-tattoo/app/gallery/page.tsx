import type { Metadata } from "next";
import { businessModel } from "@/config/business-model";
import Reveal from "@/components/Reveal";
import PlaceholderImage from "@/components/PlaceholderImage";

export const metadata: Metadata = {
  title: `Gallery | ${businessModel.name}`,
  description: `${businessModel.galleryCategories.join(", ")} tattoo work from ${businessModel.name}, browsable by category. Located in Passaic, NJ.`,
};

const PLACEHOLDER_COUNT_PER_CATEGORY = 6;

export default function GalleryPage() {
  return (
    <div className="section py-16 md:py-24">
      <Reveal>
        <p className="voice-label text-label text-ember">Portfolio</p>
        <h1 className="voice-label mt-3 text-[clamp(2.25rem,7vw,4rem)] leading-[0.95] text-cream">Gallery</h1>
        <p className="voice-body mt-4 max-w-xl text-[17px] leading-relaxed text-cream/70">
          Drop real photography into the placeholders below, organized by {businessModel.name}&apos;s work
          categories.
        </p>
      </Reveal>

      {businessModel.galleryCategories.map((category) => (
        <section key={category} className="mt-14 md:mt-20">
          <Reveal>
            <h2 className="voice-label text-heading-sm text-cream">{category}</h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: PLACEHOLDER_COUNT_PER_CATEGORY }).map((_, i) => (
              <Reveal key={i} delay={(i % PLACEHOLDER_COUNT_PER_CATEGORY) * 0.04}>
                <PlaceholderImage label={`${category} #${i + 1}`} aspect="aspect-square" />
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
