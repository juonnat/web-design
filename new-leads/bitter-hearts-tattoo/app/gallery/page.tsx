import type { Metadata } from "next";
import { businessModel } from "@/config/business-model";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { InstagramIcon, FacebookIcon } from "@/components/icons/SocialIcons";

export const metadata: Metadata = {
  title: `Gallery | ${businessModel.name}`,
  description: `${businessModel.name} tattoo portfolio: ${businessModel.galleryCategories.join(", ")}.`,
};

/**
 * Until the studio sends photographs, this page stays text-led rather than
 * showing a wall of boxes labeled "photo placeholder" — that reads as
 * broken to a visitor. Swap this list for real photography per category
 * once it arrives.
 */
export default function GalleryPage() {
  const instagram = businessModel.social.instagram;
  const facebook = businessModel.social.facebook;

  return (
    <div className="section py-16 md:py-24">
      <Reveal>
        <p className="voice-label text-label text-ember">Portfolio</p>
        <h1 className="voice-label mt-3 text-[clamp(2.25rem,7vw,4rem)] leading-[0.95] text-cream">Gallery</h1>
        <p className="voice-body mt-6 max-w-xl text-[17px] leading-relaxed text-cream/70">
          {businessModel.name} works in {businessModel.galleryCategories.join(", ")}. Full portfolio
          photography for the site is still being put together — for a look at current work,{" "}
          {instagram ? "follow along on Instagram" : facebook ? "follow along on Facebook" : "reach out directly"}.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-16 flex flex-wrap gap-3 md:mt-24">
        {businessModel.galleryCategories.map((category) => (
          <span
            key={category}
            className="voice-label rounded-[var(--radius-outline)] border border-border px-5 py-2.5 text-label text-cream/80"
          >
            {category}
          </span>
        ))}
      </Reveal>

      {(instagram || facebook) && (
        <Reveal
          delay={0.15}
          className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-12 md:mt-24"
        >
          <Button href="/book" variant="outline">
            Book a Consultation
          </Button>
          {instagram ? (
            <a
              href={instagram}
              target="_blank"
              rel="noreferrer"
              className="voice-label inline-flex items-center gap-2 text-label text-cream/70 hover:text-cream"
            >
              <InstagramIcon className="h-4 w-4" />
              View work on Instagram
            </a>
          ) : (
            facebook && (
              <a
                href={facebook}
                target="_blank"
                rel="noreferrer"
                className="voice-label inline-flex items-center gap-2 text-label text-cream/70 hover:text-cream"
              >
                <FacebookIcon className="h-4 w-4" />
                View work on Facebook
              </a>
            )
          )}
        </Reveal>
      )}
    </div>
  );
}
