"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import RevealSection from "@/components/RevealSection";
import WorkPreviewModal, { type WorkSlot } from "@/components/WorkPreviewModal";
import TiltCard from "@/components/TiltCard";
import ScrambleText from "@/components/ScrambleText";

const workSlots: WorkSlot[] = [
  {
    name: "ClearView Pressure Washing",
    description: "One package, one page — live in days.",
    href: "https://quickshot-eight.vercel.app",
    image: "/work/clearview-quickshot-v1.jpg",
    tier: "Quick Shot · $250",
    tierName: "Quick Shot",
    depositAmount: 125,
  },
  {
    name: "ClearView Pressure Washing",
    description: "The same business, the Medium build.",
    href: "https://clearview-medium.vercel.app",
    image: "/work/clearview-medium-v1.jpg",
    tier: "Medium · $450",
    tierName: "Medium",
    depositAmount: 225,
  },
  {
    name: "ClearView Pressure Washing",
    description: "The same business, at Full Production.",
    href: "https://fullpackage-pi.vercel.app",
    image: "/work/clearview-fullproduction-v1.jpg",
    tier: "Full Production · $750–$1,000",
    tierName: "Full Production",
    depositAmount: 375,
  },
];

export default function Work() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeSlot = activeIndex === null ? null : workSlots[activeIndex];

  return (
    <section id="work" className="section border-t border-ash py-24 md:py-32 scroll-mt-16">
      <RevealSection>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-glow">
          <ScrambleText text="Work" />
        </p>
        <h2 className="mt-4 max-w-lg font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.02] text-paper text-balance">
          Real sites, for real businesses.
        </h2>
      </RevealSection>

      {/* Staggered, not a uniform 3-up: the middle card sits higher, the
          last sits lower, so this doesn't read as the template default. */}
      <RevealSection delay={0.1} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {workSlots.map((slot, i) => {
          const stagger = i === 1 ? "lg:-mt-8" : i === 2 ? "lg:mt-8" : "";
          return (
            <TiltCard key={i} className={stagger}>
              <button
                ref={(el) => {
                  triggerRefs.current[i] = el;
                }}
                type="button"
                onClick={() => setActiveIndex(i)}
                className="group relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-lg border border-ash p-5 text-left transition-[border-color,box-shadow] duration-500 ease-out hover:border-glow hover:shadow-[0_0_40px_-4px_var(--color-glow-bloom)]"
              >
                <Image
                  src={slot.image}
                  alt={`${slot.name} — ${slot.tier}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/10 to-void/50" />
                <div className="relative flex items-start justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ash transition-colors duration-500 group-hover:text-glow">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full border border-glow bg-void/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-glow">
                    {slot.tier}
                  </span>
                </div>
                <div className="relative">
                  <p className="text-[15px] font-medium text-paper">{slot.name}</p>
                  <p className="mt-1 text-[13px] text-fog">{slot.description}</p>
                </div>
              </button>
            </TiltCard>
          );
        })}
      </RevealSection>

      <WorkPreviewModal
        slot={activeSlot}
        onClose={() => setActiveIndex(null)}
        triggerEl={activeIndex === null ? null : triggerRefs.current[activeIndex]}
      />
    </section>
  );
}
