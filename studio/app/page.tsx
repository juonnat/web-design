import HeroFrameSequence from "@/components/HeroFrameSequence";
import WhatIDo from "@/components/WhatIDo";
import Work from "@/components/Work";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div id="top">
      <HeroFrameSequence />
      <WhatIDo />
      <Work />
      <HowItWorks />
      <Pricing />
      <Contact />
    </div>
  );
}
