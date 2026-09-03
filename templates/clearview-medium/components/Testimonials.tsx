import Reveal from "@/components/Reveal";

export default function Testimonials() {
  return (
    <section className="section bg-spray-tint py-20 md:py-28">
      <Reveal>
        <p className="voice-label text-[11px] text-slate">What clients say</p>
      </Reveal>

      <Reveal delay={0.08} className="mt-8 max-w-xl rounded-lg border border-concrete bg-white p-8 md:mt-10 md:p-10">
        <div className="flex gap-1 text-spray" aria-hidden>
          {"★★★★★".split("").map((star, i) => (
            <span key={i} className="text-lg">
              {star}
            </span>
          ))}
        </div>
        <p className="voice-body mt-5 text-[19px] leading-relaxed text-navy/80">
          Reviews from real clients will appear here.
        </p>
        <p className="voice-label mt-6 text-[11px] text-slate">— Google Business Profile</p>
      </Reveal>
    </section>
  );
}
