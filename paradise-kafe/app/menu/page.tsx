import type { Metadata } from "next";
import { MENU_CATEGORIES } from "@/lib/business";
import { MenuSection } from "@/components/MenuSection";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Menu | Paradise Kafe",
  description:
    "Arabic coffee brewed tableside in hot sand, karak tea, specialty matcha, espresso drinks, baklava, and more at Paradise Kafe in Bethlehem, PA.",
};

export default function MenuPage() {
  return (
    <div className="section py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SectionHeading kicker="Menu" title="Egyptian & Pakistani Coffee Traditions, One Menu" />
        </Reveal>

        <div className="mt-2">
          {MENU_CATEGORIES.map((category) => (
            <MenuSection key={category.id} category={category} />
          ))}
        </div>

        <p className="voice-body mt-12 border-t border-line pt-6 text-sm text-mute">
          Menu items are representative of what we serve and are subject to change. We don&rsquo;t have
          verified current pricing to list here — call {" "}
          <a href="tel:+16104190578" className="text-forest underline">
            (610) 419-0578
          </a>{" "}
          for today&rsquo;s offerings.
        </p>
      </div>
    </div>
  );
}
