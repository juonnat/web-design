import CursorGlow from "@/components/CursorGlow";
import RevealSection from "@/components/RevealSection";
import ScrambleText from "@/components/ScrambleText";

export default function WhatIDo() {
  return (
    // No top border here on purpose — this section sits right after the
    // hero, which already dissolves to solid void at its own bottom edge.
    // A hairline here would put a visible seam right where the brief
    // asked for a seamless hand-off. Every section after this one keeps
    // the hairline as the site's normal internal rhythm.
    <CursorGlow className="section py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <RevealSection>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-glow">
            <ScrambleText text="What I do" />
          </p>
          <h2 className="mt-4 max-w-sm font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.02] text-paper text-balance">
            I build the site, then I stick around and run it.
          </h2>
        </RevealSection>

        <RevealSection delay={0.08} className="flex flex-col gap-6 text-[16.5px] leading-relaxed text-fog">
          <p>
            Most web design work stops at handoff. Mine doesn&apos;t. I build a custom site for your business, and
            then I run it for you every month — hosting, updates, and keeping your Google Business Profile current so
            people who search for you actually find you.
          </p>
          <p>
            You don&apos;t need a login to a page builder, and you don&apos;t need to learn one. When something needs
            to change — new hours, a new service, a photo from the job you just finished — you call or text me, and
            it&apos;s done.
          </p>
          <p className="text-paper">
            One person, one relationship, one monthly bill. Not an agency retainer with three people cc&apos;d on
            every email.
          </p>
        </RevealSection>
      </div>
    </CursorGlow>
  );
}
