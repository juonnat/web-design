import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MENU_HIGHLIGHTS } from "@/lib/business";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function MenuHighlights() {
  return (
    <section className="section py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading kicker="On the Menu" title="A Few Favorites" />
        </Reveal>

        <Reveal className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MENU_HIGHLIGHTS.map((item) => (
            <Link
              key={item.name}
              href="/menu"
              className="group flex h-full flex-col gap-2 rounded-[24px] border border-line bg-surface p-6 transition-colors hover:border-forest"
            >
              <h3 className="voice-heading text-xl text-ink">{item.name}</h3>
              <p className="voice-body text-sm text-mute">{item.description}</p>
              <span className="voice-label mt-auto inline-flex items-center gap-1.5 pt-3 text-[11px] text-forest">
                View Menu
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
