import type { Metadata } from "next";
import BannerSection from "@/components/BannerSection";
import SectionIntro from "@/components/SectionIntro";
import FeatureCard from "@/components/FeatureCard";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaSection from "@/components/CtaSection";
import LocationSection from "@/components/LocationSection";
import ContactFormSection from "@/components/ContactFormSection";

export const metadata: Metadata = {
  title: "Tattoo Services — A1 Gallery — Allentown's Private Tattoo Studio",
  description: "A1 Gallery offers a variety of custom tattoo services, including portrait, realism, and abstract tattoos.",
};

const servicesTestimonials = [
  {
    quote:
      "A1 Gallery turned my idea into something better than I imagined. The linework is clean, the shading is smooth, and the whole experience felt personal from start to finish.",
    author: "Alex M., Custom portrait client",
  },
  {
    quote:
      "I came in for a cover-up and left with a piece I actually want to show off. The consultation was thorough, the pricing was fair, and the result is permanent.",
    author: "Jordan P., Cover-up client",
  },
  {
    quote:
      "This was my first tattoo and I was nervous. A1 Gallery walked me through every step, made sure I was comfortable, and the result is exactly what I wanted.",
    author: "Sam R., First-time client",
  },
];

export default function ServicesPage() {
  return (
    <>
      <BannerSection
        kicker="GET INKED"
        heading="Book your custom tattoo in Allentown."
        description="Private studio, one-on-one sessions, and five-star work at a fair price. Call 484-460-6931 to start your piece."
        buttons={[
          { label: "Call to book", kind: "call" },
          { label: "View our work on Instagram", kind: "instagram" },
        ]}
      />

      <section className="border-t border-border px-[var(--pad)] py-20 md:py-28">
        <SectionIntro
          kicker="TATTOO STYLES"
          heading="We don't do every style. We do ours well."
          description="A short list of styles we've spent years perfecting. If yours isn't here, we'll point you to an artist who gets it right."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <FeatureCard
            title="Realism and portraits"
            description="We ink the people, pets, and scenes that matter most. Each piece starts with a consultation to get the reference right."
          />
          <FeatureCard
            title="Abstract and illustrative"
            description="Lines, shapes, and color that let a design breathe. We work bold or fine — whatever tells the story better."
            delay={0.08}
          />
        </div>
      </section>

      <TestimonialsSection kicker="FIVE STAR INK" heading="Custom work that speaks for itself" testimonials={servicesTestimonials} />

      <section className="border-t border-border px-[var(--pad)] py-20 md:py-28">
        <SectionIntro
          kicker="HOW WE WORK"
          heading="The hum of the machine, the smell of fresh ink"
          description="We start with a conversation about the design. Once we nail it down, we get to work — one-on-one, with your custom piece from the first line to the last."
        />
      </section>

      <CtaSection
        kicker="BOOK YOUR APPOINTMENT"
        heading="Let's ink your idea on Hamilton Street"
        description="One artist. One appointment at a time. Book your custom tattoo session at A1 Gallery in Allentown."
        buttons={[{ label: "Book now on Instagram", kind: "instagram" }]}
      />

      <LocationSection
        kicker="OUR STUDIO"
        heading="Looking for a private tattoo studio in Allentown?"
        description="We're on Hamilton Street. One artist, one appointment at a time. Custom work, fair prices, and a space that's all yours."
        buttons={[
          { label: "Get directions", kind: "directions" },
          { label: "Call us", kind: "call" },
        ]}
      />

      <ContactFormSection
        kicker="YOUR NEXT PIECE"
        heading="Start your custom piece today"
        description="Tell us about your idea and we'll get back to you within 24 hours to schedule a consultation."
        showPhone
        placementLabel="Placement"
        styleOptions={["Realism", "Abstract", "Traditional", "Black & grey", "Not sure yet"]}
        successMessage="Thanks — we'll get back to you within 24 hours to schedule a consultation."
      />
    </>
  );
}
