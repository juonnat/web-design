import type { Metadata } from "next";
import BannerSection from "@/components/BannerSection";
import SectionIntro from "@/components/SectionIntro";
import ArtistCard from "@/components/ArtistCard";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaSection from "@/components/CtaSection";
import LocationSection from "@/components/LocationSection";
import ContactFormSection from "@/components/ContactFormSection";
import { business } from "@/config/a1gallery";

export const metadata: Metadata = {
  title: "About A1 Gallery — Allentown's Private Tattoo Studio",
  description:
    "Learn more about A1 Gallery, a private tattoo studio in Allentown, PA, and our team of professional tattoo artists.",
};

const aboutTestimonials = [
  {
    quote:
      "The custom piece A1 Gallery designed for me is exactly what I wanted. Clean lines, solid color, and it healed perfectly. Worth the wait for an appointment.",
    author: "Megan R., Allentown, PA",
  },
  {
    quote:
      "Came in with a rough sketch and left with a tattoo that's better than I imagined. The private studio setup makes the whole experience relaxed and personal.",
    author: "Derek L., Bethlehem, PA",
  },
  {
    quote:
      "Five stars says it all. Fair pricing, great work, and a space that feels like your own. Already booking my next piece.",
    author: "Alicia V., Allentown, PA",
  },
];

export default function AboutPage() {
  return (
    <>
      <BannerSection
        kicker="GET INKED IN ALLENTOWN"
        heading="Book your custom tattoo today."
        description="One-on-one custom work at a private studio on Hamilton Street. Excellent art, fair prices."
        buttons={[
          { label: "Book now", kind: "instagram" },
          { label: "Call the studio", kind: "call" },
        ]}
      />

      <section className="border-t border-border px-[var(--pad)] py-20 md:py-28">
        <SectionIntro
          kicker="OUR STORY"
          heading="How did A1 Gallery get its start?"
          description="It started with one artist who believed custom ink deserved a private space. On Hamilton Street, A1 Gallery was built around that idea — one appointment, one piece, every time."
        />
      </section>

      <section className="border-t border-border px-[var(--pad)] py-20 md:py-28">
        <SectionIntro
          kicker="OUR ARTISTS"
          heading="The hand behind the needle"
          description="Every line, every shade, every piece starts with one person and a conversation. Get to know the artist who will bring your idea to life."
        />
        <div className="mt-10 max-w-sm">
          <ArtistCard
            name="tbrookz"
            specialty="Owner & Lead Artist"
            bio="Custom work built from scratch, one appointment at a time on Hamilton Street."
            instagramHandle={business.instagramHandle}
            instagramUrl={business.instagramUrl}
          />
        </div>
      </section>

      <TestimonialsSection kicker="CLIENT REVIEWS" heading="What clients say about A1 Gallery" testimonials={aboutTestimonials} />

      <CtaSection
        kicker="BOOK YOUR SESSION"
        heading="One-on-one custom work. Five stars across the board."
        description="We take one appointment at a time so every piece gets the focus it deserves. Reach out and let's start on yours."
        buttons={[
          { label: "Book your appointment", kind: "instagram" },
          { label: "Call the studio", kind: "call" },
        ]}
      />

      <LocationSection
        kicker="THE STUDIO"
        heading="Custom ink on Hamilton Street"
        description="Our private studio sits at 1101 Hamilton St in Allentown. One artist, one appointment at a time. Walk-ins welcome during evening hours."
      />

      <ContactFormSection
        kicker="TELL US ABOUT YOUR IDEA"
        heading="Here is what happens next. No games, no upselling, no surprises."
        description="You send us your idea. We look it over and send you a straight answer on whether it fits, what it will cost, and when we can start. That is the whole process."
        showPhone
        placementLabel="Tattoo placement"
        styleOptions={[
          "Black & grey realism",
          "Traditional/neo-traditional",
          "Japanese/irezumi",
          "Linework/fine line",
          "Something custom/not sure",
        ]}
        successMessage="Thanks — we'll take a look and send you a straight answer soon."
      />
    </>
  );
}
