import WipeHero from "@/components/WipeHero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      {/* hero-dirty.jpg: Barb McMahon (mossy roof) / hero-clean.jpg: ROCCO
          STOPPOLONI (clean terracotta roof) — Unsplash free license. */}
      <WipeHero dirtySrc="/images/hero-dirty.jpg" cleanSrc="/images/hero-clean.jpg" />
      <Services />
      <Testimonials />
      <FAQ />
      <ContactForm />
    </>
  );
}
