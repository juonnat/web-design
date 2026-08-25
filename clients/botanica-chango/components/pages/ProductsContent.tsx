"use client";

import { PageBanner } from "@/components/sections/PageBanner";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { ShopGrid } from "@/components/sections/ShopGrid";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
import { CTABand } from "@/components/sections/CTABand";
import { TextBlock } from "@/components/sections/TextBlock";
import { useTranslation } from "@/lib/i18n/useTranslation";

/**
 * Matched by index to t.products.gallery.captions (Blessed collares,
 * Crystal display, Candle wall, Bath salts, Orisha statues, Prayer cards).
 * Candle wall / Bath salts reuse the same shots as the home gallery —
 * only one clean photo of each came through in the batch.
 */
const PRODUCTS_GALLERY_IMAGES = [
  "/gallery/photo-6.webp",
  "/gallery/photo-3.webp",
  "/gallery/photo-9.webp",
  "/gallery/photo-14.webp",
  "/gallery/photo-7.webp",
  "/gallery/photo-17.webp",
];

export function ProductsContent() {
  const t = useTranslation();

  return (
    <main>
      <PageBanner
        kicker={t.products.banner.kicker}
        headline={t.products.banner.headline}
        headlineEffect="depth"
      />

      <FeatureGrid
        index="02"
        label={t.products.features.label}
        headline={t.products.features.headline}
        items={t.products.features.items}
      />

      <ShopGrid index="03" />

      <GalleryGrid
        index="04"
        label={t.products.gallery.label}
        images={PRODUCTS_GALLERY_IMAGES}
        captions={t.products.gallery.captions}
      />

      <TestimonialGrid />

      <CTABand
        kicker={t.products.cta.kicker}
        headline={t.products.cta.headline}
        buttons={t.products.cta.buttons}
      />

      <TextBlock
        index="06"
        label={t.products.story.label}
        headline={t.products.story.headline}
        paragraphs={t.products.story.paragraphs}
      />
    </main>
  );
}
