import Reveal from "@/components/Reveal";

const CALLOUTS = [
  {
    label: "Professional photography",
    body: "A scheduled shoot of real jobs in progress — not stock photos, not phone snapshots.",
  },
  {
    label: "Real footage, not stock",
    body: "That driveway timelapse at the top of the page is actual footage, not a stock photo pair — scroll back up and watch it loop.",
  },
  {
    label: "AI assistant",
    body: "Answers pricing, service-area, and scheduling questions instantly — try the chat bubble, bottom right.",
  },
];

export default function FullProduction() {
  return (
    <section className="section border-y border-navy/10 bg-navy py-20 text-white md:py-28">
      <Reveal>
        <p className="voice-label text-[11px] text-spray">The full build</p>
        <h2 className="mt-3 max-w-lg text-[clamp(1.75rem,4.5vw,2.75rem)] font-extrabold leading-[1.05] tracking-tight">
          What Full Production adds on top.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-px overflow-hidden rounded-lg bg-white/15 sm:grid-cols-3 md:mt-16">
        {CALLOUTS.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.08} className="bg-navy">
            <div className="flex h-full flex-col gap-3 p-7">
              <span className="voice-label inline-flex w-fit items-center rounded-full border border-spray/40 px-3 py-1 text-[10px] text-spray">
                Full Production
              </span>
              <p className="voice-label text-[14px] text-white">{item.label}</p>
              <p className="voice-body text-[15px] leading-relaxed text-white/70">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
