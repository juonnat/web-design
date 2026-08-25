"use client";

import { HomeHero } from "@/components/sections/HomeHero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
import { ShopReveal } from "@/components/sections/ShopReveal";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { CTABand } from "@/components/sections/CTABand";
import { TextBlock } from "@/components/sections/TextBlock";
import { useTranslation } from "@/lib/i18n/useTranslation";

/**
 * Matched by index to t.home.gallery.captions (Candles, Collares on the
 * counter, Cards & crystals, Soap aisle, Bath salts, Intention candles).
 */
const HOME_GALLERY_IMAGES = [
  "/gallery/photo-9.webp",
  "/gallery/photo-13.webp",
  "/gallery/photo-5.webp",
  "/gallery/photo-4.webp",
  "/gallery/photo-14.webp",
  "/gallery/photo-11.webp",
];

export function HomeContent() {
  const t = useTranslation();

  return (
    <main>
      <HomeHero kicker={t.home.hero.kicker} headline={t.home.hero.headline} buttons={t.home.hero.buttons} />

      <FeatureGrid
        index="02"
        label={t.home.features.label}
        headline={t.home.features.headline}
        items={t.home.features.items}
      />

      <TestimonialGrid />

      <ShopReveal />

      <GalleryGrid
        index="05"
        label={t.home.gallery.label}
        images={HOME_GALLERY_IMAGES}
        captions={t.home.gallery.captions}
      />

      <CTABand kicker={t.home.cta.kicker} headline={t.home.cta.headline} buttons={t.home.cta.buttons} />

      <TextBlock
        index="06"
        label={t.home.story.label}
        headline={t.home.story.headline}
        paragraphs={t.home.story.paragraphs}
        cta={t.home.story.cta}
      />
    </main>
  );
}
