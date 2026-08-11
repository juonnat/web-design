import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Specialties } from "@/components/Specialties";
import { WhyKlein } from "@/components/WhyKlein";
import { Neighborhoods } from "@/components/Neighborhoods";
import { Team } from "@/components/Team";
import { Reviews } from "@/components/Reviews";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Specialties />
        <WhyKlein />
        <Neighborhoods />
        <Team />
        <Reviews />
        <Location />
      </main>
      <Footer />
    </>
  );
}
