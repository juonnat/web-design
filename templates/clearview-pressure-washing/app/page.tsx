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
      <WipeHero />
      <Services />
      <Portfolio />
      <Testimonials />
      <FullProduction />
      <ContactForm />
      <AIChatWidget />
    </>
  );
}
