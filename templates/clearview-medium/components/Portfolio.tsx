import Reveal from "@/components/Reveal";

export type PortfolioItem = {
  label: string;
  span?: "wide" | "tall" | "normal";
  src?: string;
};

// Stock photography from Unsplash (free license, no attribution required,
// credited here anyway) — illustrative only, not actual ClearView jobs,
// since ClearView is a fictional showcase business (see /public/images
// filenames + README). Swap for real client photos if this pattern is
// ever reused for an actual client.
// - house-wash.jpg: Sebastian Schuster
// - driveway.jpg: web seo (webseoweb)
// - roof-clean.jpg: ROCCO STOPPOLONI
// - deck.jpg: Zac Gudakov
// - gutter.jpg: Zachary Keimig
// - patio-pavers.jpg: Kellen Riggin
const ITEMS: PortfolioItem[] = [
  { label: "House wash — Allentown", span: "wide", src: "/images/house-wash.jpg" },
  { label: "Driveway — Bethlehem", src: "/images/driveway.jpg" },
  { label: "Roof soft wash — Easton", span: "tall", src: "/images/roof-clean.jpg" },
  { label: "Deck restoration — Emmaus", src: "/images/deck.jpg" },
  { label: "Gutter clear — Whitehall", src: "/images/gutter.jpg" },
  { label: "Patio pavers — Allentown", span: "wide", src: "/images/patio-pavers.jpg" },
];

function spanClass(span: PortfolioItem["span"]) {
  if (span === "wide") return "sm:col-span-2 aspect-[16/10]";
  if (span === "tall") return "sm:row-span-2 aspect-[3/4] sm:aspect-auto sm:h-full";
  return "aspect-[4/3]";
}

export default function Portfolio({ items = ITEMS }: { items?: PortfolioItem[] }) {
  return (
    <section id="work" className="section py-20 md:py-28">
      <Reveal className="flex items-end justify-between gap-4">
        <div>
          <p className="voice-label text-[11px] text-slate">Recent work</p>
          <h2 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-extrabold leading-[0.95] tracking-tight text-navy">
            See the difference.
          </h2>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 md:mt-16">
        {items.map((item, i) => (
          <Reveal key={item.label} delay={(i % 3) * 0.06} className={spanClass(item.span)}>
            <div className="group relative h-full w-full overflow-hidden bg-concrete">
              {item.src ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-mass)] group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-concrete">
                  <span className="voice-label text-[11px] text-slate/70">Photo pending</span>
                </div>
              )}
              <span className="voice-label absolute bottom-3 left-3 rounded-full bg-navy/85 px-3 py-1.5 text-[10px] text-white">
                {item.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
