import RevealSection from "@/components/RevealSection";
import PricingCard from "@/components/PricingCard";
import PriceCounter from "@/components/PriceCounter";
import ScrambleText from "@/components/ScrambleText";
import { SITE } from "@/lib/site-config";

const TIERS = [
  {
    name: "Quick Shot",
    priceFrom: 250,
    depositAmount: 125,
    monthly: "then $50/month",
    description: "A clean, fast single-page site. Live in days, not weeks.",
    features: [
      "Single-page custom site",
      "Mobile-first, fast loading",
      "Click-to-call and contact form",
      "Google Business Profile setup",
      "Hosting and domain handled",
    ],
    recommended: false,
  },
  {
    name: "Medium",
    priceFrom: 450,
    depositAmount: 225,
    monthly: "then $50/month",
    description: "A full multi-page site with the branding to match.",
    features: [
      "Multi-page custom site",
      "Logo design included",
      "Personal portfolio section",
      "Mobile-first, fast loading",
      "Click-to-call and contact form",
      "Google Business Profile setup",
      "Hosting and domain handled",
    ],
    recommended: true,
  },
  {
    name: "Full Production",
    priceFrom: 750,
    priceTo: 1000,
    depositAmount: 375,
    monthly: "then $100/month",
    description: "Everything, plus the media and tooling most shops never get.",
    features: [
      "Everything in Medium",
      "Animated logo",
      "Professional photography of your business",
      "Walkthrough tour video",
      "AI chatbot on your site",
      "Priority support",
    ],
    recommended: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section border-t border-ash py-24 md:py-32 scroll-mt-16">
      <RevealSection>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-glow">
          <ScrambleText text="Pricing" />
        </p>
        <h2 className="mt-4 max-w-lg font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.02] text-paper text-balance">
          Pick the one that fits.
        </h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-fog">
          Every option includes the build, the hosting, and me running it afterward. No contracts, no setup
          surprises.
        </p>
      </RevealSection>

      {/* Same stagger recipe as the Work section: the middle card carries
          the weight instead of three identical columns. Medium is also
          the recommended tier, so raising it does double duty. */}
      <RevealSection delay={0.1} className="mt-12 grid gap-6 lg:grid-cols-3">
        {TIERS.map((tier, i) => {
          const stagger = i === 1 ? "lg:-mt-8" : i === 2 ? "lg:mt-8" : "";
          return (
            <PricingCard
              key={tier.name}
              className={`group relative flex flex-col justify-between overflow-visible rounded-lg border p-6 transition-[border-color,box-shadow,background-color] duration-500 ease-out hover:border-glow hover:shadow-[0_0_40px_-4px_var(--color-glow-bloom)] md:p-7 ${
                tier.recommended ? "border-[rgba(255,180,84,0.28)] bg-room-2" : "border-ash bg-room"
              } ${stagger}`}
            >
              <div>
                {tier.recommended && (
                  <span className="absolute -top-3 left-6 rounded-full border border-glow bg-void px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-glow">
                    Recommended
                  </span>
                )}

                <p className="font-mono text-[20px] uppercase tracking-[0.05em] text-paper md:text-[22px]">
                  {tier.name}
                </p>

                <div className="mt-4">
                  <p className="font-display text-[clamp(1.6rem,3vw,2rem)] leading-none text-paper">
                    <PriceCounter to={tier.priceFrom} />
                    {tier.priceTo !== undefined && (
                      <>
                        {"–"}
                        <PriceCounter to={tier.priceTo} />
                      </>
                    )}
                  </p>
                  <p className="mt-2 text-[13px] text-fog">{tier.monthly}</p>
                  <p className="mt-1 text-[12px] text-fog">50% deposit to start</p>
                </div>

                <p className="mt-5 text-[14px] leading-relaxed text-fog">{tier.description}</p>

                <ul className="mt-5 flex flex-col gap-2">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-baseline gap-2 text-[13.5px] leading-snug text-fog">
                      <span className="text-glow" aria-hidden>
                        –
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={`/pay?amount=${tier.depositAmount}&description=${encodeURIComponent(`${tier.name} — 50% deposit`)}`}
                  className="w-fit rounded-md border border-ash bg-room px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.1em] text-fog transition-[color,border-color,box-shadow] duration-500 ease-out hover:border-glow hover:text-paper hover:shadow-[0_0_32px_-4px_var(--color-glow-bloom)]"
                >
                  Pay ${tier.depositAmount} deposit
                </a>
                <a
                  href={SITE.phoneHref}
                  className="font-mono text-[12px] uppercase tracking-[0.1em] text-fog underline decoration-glow underline-offset-4 transition-colors duration-300 hover:text-paper"
                >
                  or call
                </a>
              </div>
            </PricingCard>
          );
        })}
      </RevealSection>

      <RevealSection delay={0.15}>
        <p className="mt-10 max-w-2xl text-[13px] leading-relaxed text-fog">
          All builds start with a 50% deposit, with the balance due at launch. Monthly covers hosting, updates, and
          Google Business Profile management — no contract, cancel anytime.
        </p>
      </RevealSection>
    </section>
  );
}
