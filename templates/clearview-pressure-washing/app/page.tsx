import VideoHero from "@/components/VideoHero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FullProduction from "@/components/FullProduction";
import ContactForm from "@/components/ContactForm";
import AIChatWidget from "@/components/AIChatWidget";

export default function Home() {
  return (
    <>
      <VideoHero />
      <Services />
      <Testimonials />
      <FAQ />
      <FullProduction />
      <ContactForm />
      <AIChatWidget />
    </>
  );
}
