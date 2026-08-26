import Image from "next/image";
import RevealSection from "@/components/RevealSection";

const workSlots = [
  {
    name: "A1 Gallery",
    description: "Private custom-tattoo studio in Allentown.",
    href: "https://a1gallery.vercel.app",
    image: "/work/a1-gallery-v2.jpg",
  },
  {
    name: "David A. Klein Real Estate",
    description: "Residential brokerage in Bethlehem.",
    href: "https://david-a-klein-real-estate.vercel.app",
    image: "/work/david-klein-real-estate-v2.jpg",
  },
  {
    name: "Botanica Chango",
    description: "Spiritual supply store in Allentown.",
    href: "https://botanica-juju16.vercel.app",
    image: "/work/botanica-chango-v3.jpg",
  },
];

export default function Work() {
  return (
    <section id="work" className="section border-t border-ash py-24 md:py-32 scroll-mt-16">
      <RevealSection>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-glow">Work</p>
        <h2 className="mt-4 max-w-lg font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.02] text-paper text-balance">
          Real sites, for real businesses.
        </h2>
      </RevealSection>

      {/* Staggered, not a uniform 3-up: the middle card sits higher, the
          last sits lower, so this doesn't read as the template default. */}
      <RevealSection delay={0.1} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {workSlots.map((slot, i) => {
          const stagger = i === 1 ? "lg:-mt-8" : i === 2 ? "lg:mt-8" : "";
          return (
            <a
              key={i}
              href={slot.href}
              target="_blank"
              rel="noreferrer"
              className={`group relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-lg border border-ash p-5 transition-[border-color,box-shadow,transform] duration-500 ease-out hover:border-glow hover:shadow-[0_0_40px_-4px_var(--color-glow-bloom)] ${stagger}`}
            >
              <Image
                src={slot.image}
                alt={slot.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/10 to-void/50" />
              <span className="relative font-mono text-[10px] uppercase tracking-[0.12em] text-ash transition-colors duration-500 group-hover:text-glow">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative">
                <p className="text-[15px] font-medium text-paper">{slot.name}</p>
                <p className="mt-1 text-[13px] text-fog">{slot.description}</p>
              </div>
            </a>
          );
        })}
      </RevealSection>
    </section>
  );
}
