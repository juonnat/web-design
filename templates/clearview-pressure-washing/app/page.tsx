import WipeHero from "@/components/WipeHero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import FullProduction from "@/components/FullProduction";
import ContactForm from "@/components/ContactForm";
import AIChatWidget from "@/components/AIChatWidget";

export default function Home() {
  return (
    <>
      {/* hero-dirty.jpg: Barb McMahon (mossy roof) / hero-clean.jpg: ROCCO
          STOPPOLONI (clean terracotta roof) — Unsplash free license. */}
      <WipeHero dirtySrc="/images/hero-dirty.jpg" cleanSrc="/images/hero-clean.jpg" />
      <Services />
      <Portfolio />
      <Testimonials />
      <FullProduction />
      <ContactForm />
      <AIChatWidget />
    </>
  );
}
