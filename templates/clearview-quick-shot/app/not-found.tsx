import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Page not found | ClearView Pressure Washing",
  description: "The page you're looking for doesn't exist. Find services and contact info at ClearView Pressure Washing.",
};

export default function NotFound() {
  return (
    <div className="section flex min-h-[70svh] flex-col justify-center py-16 md:py-24">
      <Reveal>
        <p className="voice-label text-[11px] text-spray">404</p>
        <h1 className="mt-3 text-[clamp(2.25rem,7vw,4rem)] font-extrabold leading-[0.95] tracking-tight text-navy">
          Page not found
        </h1>
        <p className="voice-body mt-4 max-w-xl text-[17px] leading-relaxed text-slate">
          That page doesn&apos;t exist. Here&apos;s how to get back, or reach us directly.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link
          href="/"
          className="voice-label inline-flex min-h-11 items-center justify-center rounded-full bg-spray px-7 py-4 text-[12px] text-navy"
        >
          Back home
        </Link>
        <a href="tel:+16105550142" className="voice-label text-[12px] text-navy/70 underline decoration-spray decoration-2 underline-offset-4 hover:text-navy">
          Call (610) 555-0142
        </a>
      </Reveal>
    </div>
  );
}
