import CursorGlow from "@/components/CursorGlow";
import RevealSection from "@/components/RevealSection";
import DrawLine from "@/components/DrawLine";
import ScrambleText from "@/components/ScrambleText";

const steps = [
  {
    n: "01",
    title: "I research your business",
    body: "Your services, your service area, what people actually search for to find a business like yours, what your competitors' sites get wrong. Before I open an editor.",
  },
  {
    n: "02",
    title: "I build the site first",
    body: "No mood boards, no wireframes to approve over email. I build the real, working site using what I learned in step one — you see the actual thing, not a pitch for one.",
  },
  {
    n: "03",
    title: "Then I show you",
    body: "If you like it, we go live and I take it from there — hosting, updates, keeping your Google listing current, all for one monthly fee. If you don't, you've lost nothing.",
  },
];

export default function HowItWorks() {
  return (
    <CursorGlow id="process" className="section border-t border-ash py-16 md:py-24 scroll-mt-16">
      <RevealSection>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-glow">
          <ScrambleText text="How it works" />
        </p>
        <h2 className="mt-4 max-w-lg font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.02] text-paper text-balance">
          I build it before I pitch it. Most people don&apos;t.
        </h2>
      </RevealSection>

      <div className="mt-14">
        {/* Timeline row — numbers connected by a rule, visible once the
            steps sit side by side. On mobile each step carries its own
            number inline instead (below), so nothing here needs to stack. */}
        <div className="hidden md:flex md:items-center">
          {steps.map((step, i) => (
            <div key={step.n} className="flex flex-1 items-center">
              <span className="font-mono text-[13px] text-glow">{step.n}</span>
              {i < steps.length - 1 && <DrawLine delay={i * 0.15} className="mx-4 flex-1" />}
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <RevealSection key={step.n} delay={i * 0.08}>
              <p className="font-mono text-[13px] text-glow md:hidden">{step.n}</p>
              <h3 className="mt-3 text-[18px] font-medium text-paper md:mt-0">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-fog">{step.body}</p>
            </RevealSection>
          ))}
        </div>
      </div>
    </CursorGlow>
  );
}
