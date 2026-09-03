import Reveal from "@/components/Reveal";

const SERVICES = [
  { n: "01", name: "House washing", detail: "Soft wash, safe on siding" },
  { n: "02", name: "Driveway & patio cleaning", detail: "Concrete, pavers, stamped" },
  { n: "03", name: "Roof soft washing", detail: "Low-pressure, shingle-safe" },
  { n: "04", name: "Gutter cleaning", detail: "Clear, flushed, checked" },
  { n: "05", name: "Deck & fence washing", detail: "Wood and composite" },
];

export default function Services() {
  return (
    <section id="services" className="section py-20 md:py-28">
      <Reveal>
        <p className="voice-label text-[11px] text-slate">What we do</p>
        <h2 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-extrabold leading-[0.95] tracking-tight text-navy">
          Five services. No upsells.
        </h2>
      </Reveal>

      <div className="mt-12 divide-y divide-concrete border-y border-concrete md:mt-16">
        {SERVICES.map((service, i) => (
          <Reveal key={service.n} delay={i * 0.05}>
            <a
              href="#contact"
              className="group flex flex-col gap-1 py-6 pl-0 pr-4 transition-[background-color,padding] duration-300 ease-[var(--ease-mass)] hover:bg-spray-tint hover:pl-4 md:flex-row md:items-baseline md:gap-8 md:py-7"
            >
              <span className="voice-label text-[13px] text-spray">{service.n}</span>
              <span className="voice-body text-[19px] font-medium text-navy md:w-80">{service.name}</span>
              <span className="voice-body text-[15px] text-slate">{service.detail}</span>
              <span
                aria-hidden
                className="voice-label ml-auto hidden translate-x-[-6px] text-[11px] text-navy opacity-0 transition-[transform,opacity] duration-300 ease-[var(--ease-mass)] group-hover:translate-x-0 group-hover:opacity-100 md:block"
              >
                Get a quote &rarr;
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
