import type { Metadata } from "next";
import BannerSection from "@/components/BannerSection";
import SectionIntro from "@/components/SectionIntro";
import GalleryBento from "@/components/GalleryBento";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaSection from "@/components/CtaSection";

export const metadata: Metadata = {
  title: "A1 Gallery Tattoo Portfolio — Custom Tattoo Artistry",
  description:
    "Explore our gallery of custom tattoo work, showcasing our artists' expertise in various styles, from minimalist to intricate designs.",
};

const portfolioTestimonials = [
  {
    quote:
      "A1 Gallery took my vague idea for a sleeve and turned it into something I never could have imagined. The detail in the black and grey work is incredible. I've already booked my next piece.",
    author: "Marcus T., Sleeve client, Allentown",
  },
  {
    quote:
      "I was nervous about my first tattoo, but A1 Gallery made the whole process easy. The studio is clean and private, and the design came out better than I hoped. Five stars for a reason.",
    author: "Emily R., First-time tattoo client",
  },
  {
    quote:
      "I've been tattooed at a few shops in the Lehigh Valley, but nothing compares to the one-on-one attention you get at A1 Gallery. The line work is clean, the pricing is fair, and A1 Gallery actually listens.",
    author: "Derek S., Returning client, Allentown",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <BannerSection
        kicker="CUSTOM INK"
        heading="See the work fresh off the needle."
        description="Every piece we ink starts as a conversation and ends with something you'll want to show off. Real work, real skin, real detail on Hamilton Street."
        buttons={[
          { label: "Browse the gallery", kind: "anchor", href: "#gallery" },
          { label: "Book your consultation", kind: "instagram" },
        ]}
      />

      <section id="gallery" className="scroll-mt-20 border-t border-border px-[var(--pad)] py-20 md:py-28">
        <SectionIntro
          kicker="OUR WORK, YOUR STORY"
          heading="We've been making custom ink magic right here on Hamilton Street for years."
          description="Every piece created within these walls begins not with a template, but with a deliberate consultation — evolving from a personal dialogue into a refined sketch, and ultimately into precision artwork delivered by needle on Hamilton Street. We do not offer flash designs. We craft custom tattoos, built entirely around you."
        />
        <div className="mt-10">
          <GalleryBento />
        </div>
      </section>

      <TestimonialsSection kicker="CLIENT REVIEWS" heading="We don't need to sell ourselves." testimonials={portfolioTestimonials} />

      <section className="border-t border-border px-[var(--pad)] py-20 md:py-28">
        <SectionIntro
          kicker="OUR ARTIST"
          heading="A1 Gallery: the hand behind the ink on Hamilton Street"
          description="One artist, one private studio, and a five-star reputation earned one custom piece at a time. A1 Gallery works directly with you from the first sketch to the final line."
        />
      </section>

      <CtaSection
        kicker="BOOK YOUR PIECE"
        heading="Let's ink something together"
        description="Reach out to start your custom tattoo consultation. A1 Gallery works one-on-one from the first sketch to the final line."
        buttons={[
          { label: "Book a consultation", kind: "instagram" },
          { label: "Call the studio", kind: "call" },
        ]}
      />
    </>
  );
}
