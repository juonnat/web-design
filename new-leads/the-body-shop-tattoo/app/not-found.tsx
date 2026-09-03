import type { Metadata } from "next";
import { businessModel } from "@/config/business-model";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: `Page not found | ${businessModel.name}`,
  description: `The page you're looking for doesn't exist. Find hours, location, and how to book at ${businessModel.name}.`,
};

export default function NotFound() {
  return (
    <div className="section flex min-h-[70svh] flex-col justify-center py-16 md:py-24">
      <Reveal>
        <p className="voice-label text-label text-ember">404</p>
        <h1 className="voice-label mt-3 text-[clamp(2.25rem,7vw,4rem)] leading-[0.95] text-cream">
          Page not found
        </h1>
        <p className="voice-body mt-4 max-w-xl text-[17px] leading-relaxed text-cream/70">
          That page doesn&apos;t exist. Here&apos;s how to find {businessModel.name}, or get in touch to book.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-4">
        <Button href="/" variant="filled">
          Back home
        </Button>
        <Button href="/book" variant="outline">
          Book a session
        </Button>
      </Reveal>
    </div>
  );
}
