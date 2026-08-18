import type { Metadata } from "next";
import Image from "next/image";
import { businessModel } from "@/config/business-model";
import Reveal from "@/components/Reveal";
import PlaceholderImage from "@/components/PlaceholderImage";

export const metadata: Metadata = {
  title: `Gallery | ${businessModel.name}`,
};

const PLACEHOLDER_COUNT_PER_CATEGORY = 6;

// A couple of real photos pulled from the shop's public Facebook page —
// only the first tile in a matching category gets a real photo, the rest
// stay placeholders until more come in.
const REAL_PHOTOS: Record<string, string> = {
  Traditional: "/images/tattoo-traditional-1.jpg",
  Color: "/images/tattoo-color-1.jpg",
};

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
            {Array.from({ length: PLACEHOLDER_COUNT_PER_CATEGORY }).map((_, i) => {
              const realPhoto = i === 0 ? REAL_PHOTOS[category] : undefined;
              return (
                <Reveal key={i} delay={(i % PLACEHOLDER_COUNT_PER_CATEGORY) * 0.04}>
                  {realPhoto ? (
                    <div className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-card)]">
                      <Image
                        src={realPhoto}
                        alt={`${category} tattoo by ${businessModel.name}`}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <PlaceholderImage label={`${category} #${i + 1}`} aspect="aspect-square" />
                  )}
                </Reveal>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
