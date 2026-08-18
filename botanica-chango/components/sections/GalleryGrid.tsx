"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { staggerChildren, fadeUp } from "@/lib/motion";

/**
 * `images` and `captions` are matched by index — captions are localized
 * (see translations.ts), images are the fixed store photos in
 * /public/gallery so the pairing stays in sync across locales.
 */
export function GalleryGrid({
  index,
  label,
  images,
  captions,
}: {
  index: string;
  label: string;
  images: string[];
  captions: string[];
}) {
  return (
    <section className="section flex flex-col justify-center gap-45 py-68">
      <Reveal>
        <SectionLabel index={index} title={label} />
      </Reveal>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={staggerChildren(0.06)}
        className="grid grid-cols-2 gap-1 md:grid-cols-3"
      >
        {captions.map((caption, i) => (
          <motion.div
            key={caption}
            variants={fadeUp}
            className="relative flex aspect-square items-end overflow-hidden border border-dashed border-line p-14"
          >
            <Image
              src={images[i]}
              alt={caption}
              fill
              sizes="(min-width: 768px) 33vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background: "linear-gradient(0deg, rgba(0,0,0,0.55) 0%, transparent 55%)",
              }}
            />
            <span className="voice-label relative text-label text-on-accent">{caption}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
