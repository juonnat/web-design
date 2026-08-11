import type { Metadata } from "next";
import BannerSection from "@/components/BannerSection";
import SectionIntro from "@/components/SectionIntro";
import ContactFormSection from "@/components/ContactFormSection";
import LocationSection from "@/components/LocationSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaSection from "@/components/CtaSection";
import { InstagramIcon } from "@/components/icons/SocialIcons";
import Reveal from "@/components/Reveal";
import { business } from "@/config/a1gallery";

export const metadata: Metadata = {
  title: "Contact A1 Gallery — Allentown's Private Tattoo Studio",
  description: "Get in touch with A1 Gallery, a private tattoo studio in Allentown, PA, to book an appointment or ask a question.",
};

const contactTestimonials = [
  {
    quote:
      "Came in with a rough sketch and left with a piece I'll never stop showing off. A1 Gallery took the time to understand exactly what I wanted and made it better.",
    author: "Alex M., Custom sleeve client",
  },
  {
    quote:
      "First tattoo and I was nervous. A1 Gallery walked me through the whole thing, made sure the design was right, and the result is cleaner than I imagined.",
    author: "Jordan R., First-time tattoo client",
  },
  {
    quote:
      "The level of detail in the linework is unreal. You can tell this isn't a shop that rushes. Every appointment feels like it matters.",
    author: "Sam T., Return client",
  },
];

export default function ContactPage() {
  return (
    <>
      <BannerSection
        kicker="GET IN TOUCH"
        heading="Book your appointment today."
        description="Custom work on Hamilton Street. One artist, one appointment at a time. Send us a message and we'll get back to you."
        buttons={[
          { label: "Email us", kind: "email" },
          { label: "Call 484-460-6931", kind: "call" },
        ]}
      />

      <ContactFormSection
        id="contact-form"
        bordered={false}
        kicker="GET INKED"
        heading="Start your custom piece on Hamilton Street"
        description="Tell us about your tattoo idea. We'll design it, then ink it. One appointment at a time."
        showPhone
        placementLabel="Placement/Size"
        styleOptions={["Realism/Portrait", "Traditional/Neo-Traditional", "Blackwork/Geometric", "Watercolor/Illustrative", "Not sure yet"]}
        successMessage="Thanks — we'll get back to you soon."
      />

      <LocationSection
        kicker="OUR STUDIO"
        heading="A studio on Hamilton Street, open daily."
        description="We work one-on-one in a private space designed for custom ink. Walk-ins welcome, appointments preferred."
      />

      <section className="border-t border-border px-[var(--pad)] py-20 md:py-28">
        <SectionIntro
          kicker="STUDIO HOURS"
          heading="Need to plan your visit? Here is when we are open."
          description="We are open daily, including evenings, so you can schedule your appointment when it works for you. Just give us a call or send a message to book your time."
        />
      </section>

      <TestimonialsSection kicker="THE INK SPEAKS" heading="We don't do flash. We listen." testimonials={contactTestimonials} />

      <CtaSection
        kicker="BOOK YOUR SESSION"
        heading="Your custom piece starts with a conversation"
        description="Send a message or call the studio. We'll talk about your idea, the design, and get you on the books."
        buttons={[
          { label: "Call 484-460-6931", kind: "call" },
          { label: "Send a message", kind: "anchor", href: "#contact-form" },
        ]}
      />

      <section className="border-t border-border px-[var(--pad)] py-20 md:py-28">
        <SectionIntro
          kicker="BEHIND THE SCREEN"
          heading="What you see on Instagram is what you get on skin"
          description="No filters. Just fresh ink, healed properly, and ready for your appointment at the studio on Hamilton Street."
        />
        <Reveal delay={0.1} className="mt-6">
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong px-6 py-3.5 text-[15px] font-semibold text-ink transition-all duration-300 ease-[var(--ease-mass)] hover:border-accent hover:text-accent hover:bg-accent-soft active:scale-[0.98]"
          >
            <InstagramIcon className="h-4 w-4" />
            Follow {business.instagramHandle}
          </a>
        </Reveal>
      </section>
    </>
  );
}
