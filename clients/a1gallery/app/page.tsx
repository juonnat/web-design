import NeedleScrollHero from "@/components/NeedleScrollHero";
import SectionIntro from "@/components/SectionIntro";
import ArtistCard from "@/components/ArtistCard";
import FeatureCard from "@/components/FeatureCard";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactFormSection from "@/components/ContactFormSection";
import CtaSection from "@/components/CtaSection";
import LocationSection from "@/components/LocationSection";
import { business } from "@/config/a1gallery";

const homeTestimonials = [
  {
    quote:
      "A1 Gallery took my rough sketch and turned it into a piece I'll wear forever. The detail work is incredible, and the whole process felt personal from start to finish.",
    author: "Alex R., Allentown, PA",
  },
  {
    quote:
      "Clean lines, great conversation, and a price that actually matched the estimate. Found my permanent artist here. No question.",
    author: "Maria S., Bethlehem, PA",
  },
  {
    quote:
      "I was nervous about my first piece. A1 Gallery walked me through every design choice, made sure I was comfortable, and the result is better than I imagined.",
    author: "Damon K., Allentown, PA",
  },
  {
    quote:
      "Private studio means zero distractions. Just good music, honest advice, and really sharp ink. Already booked my next session.",
    author: "Elena V., Easton, PA",
  },
];

export default function Home() {
  return (
    <>
      <NeedleScrollHero
        headline="Black ink on clean skin. Custom work on Hamilton Street."
        subheadline="A private studio in Allentown for one-on-one custom tattoos. Excellent work, fair prices, and a five-star reputation."
      />

      {/* Artists */}
      <section className="px-[var(--pad)] py-20 md:py-28">
        <SectionIntro
          kicker="THE INK BEHIND THE WORK"
          heading="Two artists. One studio. Every piece custom."
          description="Small studio. Two distinct hands. No rotating roster of strangers — just the people whose work you already saw and liked."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:max-w-2xl">
          <ArtistCard
            name="TBrookz"
            specialty="Black & Grey Realism, Custom Lettering"
            bio="Specializing in high-contrast portraits and hand-drawn lettering that holds its shape for decades."
            instagramHandle="@tbrookz"
            instagramUrl="https://instagram.com/tbrookz"
          />
          <ArtistCard
            name="Jay"
            specialty="Neo-Traditional, Fine Line, Illustrative"
            bio="Bringing illustrative storywork and crisp neo-traditional designs with a refined, delicate hand."
            instagramHandle="@hsk_jay"
            instagramUrl="https://instagram.com/hsk_jay"
            delay={0.08}
          />
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-border px-[var(--pad)] py-20 md:py-28">
        <SectionIntro
          kicker="OUR SERVICES"
          heading="Three ways to get inked at A1 Gallery"
          description="From the first sketch to the final line, we keep it personal. Custom work, free consults, and touch ups that actually match."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <FeatureCard
            title="Custom tattoos"
            description="Original designs drawn from scratch, just for you. No flash sheets, no cookie-cutter pieces — every line starts with your idea."
          />
          <FeatureCard
            title="Free consultations"
            description="One-on-one design session to map out your piece. We talk placement, size, style, and get the sketch right before any ink touches skin."
            delay={0.08}
          />
        </div>
      </section>

      {/* Custom Work */}
      <section className="border-t border-border px-[var(--pad)] py-20 md:py-28">
        <SectionIntro
          kicker="CUSTOM WORK"
          heading="Not every idea needs a flash book"
          description="We design every tattoo from scratch. You bring the thought, and we handle the rest in our private Allentown studio."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <FeatureCard
            title="One drawing, one client"
            description="Your design never gets reused. We draw it fresh, just for you, and we don't rush the sketch."
          />
          <FeatureCard
            title="Your style, not ours"
            description="Tell us what you're into — realism, traditional, blackwork, fine line. We adapt to your idea, not the other way around."
            delay={0.08}
          />
        </div>
      </section>

      <TestimonialsSection kicker="5.0 ★ RATING" heading="Ink that speaks for itself" testimonials={homeTestimonials} />

      <ContactFormSection
        kicker="REACH OUT"
        heading="Ready to book your custom piece?"
        description="We have a straightforward process: message us on Instagram with your idea and we will take it from there."
        showPhone={false}
        showContactInfo
        placementLabel="Placement/Size"
        styleOptions={["Black & grey realism", "Traditional", "Neo-traditional", "Fine line/minimal", "Not sure yet"]}
        successMessage="We will get back to you on Instagram soon."
      />

      <CtaSection
        kicker="BOOK YOUR SESSION"
        heading="A custom piece designed just for you"
        description={`We work one-on-one from your first sketch to the final line. Call ${business.phone} or message us on Instagram to get started.`}
        buttons={[
          { label: "Message us on Instagram", kind: "instagram" },
          { label: "Call the studio", kind: "call" },
        ]}
      />

      <LocationSection
        kicker="STUDIO LOCATION"
        heading="Need a tattoo studio in Allentown that's easy to get to?"
        description="We are right on Hamilton Street, open daily with evening hours. A private studio with one artist, one appointment at a time."
      />
    </>
  );
}
