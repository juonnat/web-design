import { ArrowRight, Clock, Gift, Wheat } from "lucide-react";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div id="top" className="relative flex h-svh flex-col overflow-hidden bg-[#0d0a07] text-white">
      <BackgroundVideo />

      <div className="blur-overlay pointer-events-none absolute inset-0 z-[1] backdrop-blur-xl" aria-hidden />
      <div className="crumb-scrim pointer-events-none absolute inset-0 z-[1]" aria-hidden />

      <Navbar />

      <div className="relative z-10 flex flex-1 flex-col justify-end px-4 pb-8 sm:px-6 md:px-12 md:pb-16">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-end">
          <div className="flex-1">
            <div className="animate-float-slow mb-6">
              <div
                className="animate-blur-fade-up flex flex-wrap items-center gap-4 text-xs sm:text-sm"
                style={{ animationDelay: "300ms" }}
              >
                <span
                  className="liquid-glass animate-blur-fade-up inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] tracking-[0.25em] uppercase"
                  style={{ animationDelay: "260ms" }}
                >
                  <Gift size={12} aria-hidden className="text-[#d9a066]" />
                  Free Template
                </span>
                <span className="inline-flex items-center gap-1.5 text-white/70">
                  <Clock size={16} aria-hidden />
                  Baked at 5am
                </span>
                <span className="inline-flex items-center gap-1.5 text-white/70">
                  <Wheat size={16} aria-hidden className="text-[#d9a066]" />
                  Wild Yeast
                </span>
              </div>
            </div>

            <h1
              className="animate-blur-fade-up font-display mb-5 text-4xl leading-[1.03] font-medium tracking-[-0.02em] [font-optical-sizing:auto] sm:text-6xl md:text-7xl"
              style={{ animationDelay: "420ms" }}
            >
              Slow Dough. <em className="crust-text italic">Honest</em> Crust.
            </h1>

            <p
              className="animate-blur-fade-up mb-8 max-w-xl text-base text-white/60 sm:text-lg"
              style={{ animationDelay: "540ms" }}
            >
              A neighborhood bakehouse folding real sourdough by hand, one warm batch a morning.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#order"
                className="animate-blur-fade-up inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3 font-medium text-black transition-colors hover:bg-white/90 sm:w-auto"
                style={{ animationDelay: "640ms" }}
              >
                Order Ahead
                <ArrowRight size={18} aria-hidden />
              </a>
              <a
                href="#bakes"
                className="liquid-glass animate-blur-fade-up inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 sm:w-auto"
                style={{ animationDelay: "740ms" }}
              >
                See Today&rsquo;s Bakes
              </a>
            </div>
          </div>

          <div
            className="liquid-glass animate-blur-fade-up w-full max-w-xs rounded-2xl px-6 py-5 text-left md:w-auto md:text-right"
            style={{ animationDelay: "820ms" }}
          >
            <p className="font-display text-sm text-white/90 italic">Today&rsquo;s Batch</p>
            <p className="mt-2 text-sm text-white/60">Country loaf &middot; Rye &middot; Seeded</p>
            <p className="mt-1 text-xs text-white/40">Fresh from 7am &middot; while it lasts</p>
          </div>
        </div>
      </div>
    </div>
  );
}
