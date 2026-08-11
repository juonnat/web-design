import { Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionIntro from "@/components/SectionIntro";

export type Testimonial = {
  quote: string;
  author: string;
};

export default function TestimonialsSection({
  kicker,
  heading,
  testimonials,
  bordered = true,
}: {
  kicker: string;
  heading: string;
  testimonials: Testimonial[];
  bordered?: boolean;
}) {
  return (
    <section className={`px-[var(--pad)] py-20 md:py-28 ${bordered ? "border-t border-border" : ""}`}>
      <SectionIntro kicker={kicker} heading={heading} align="center" />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((review, i) => (
          <Reveal
            key={review.author + i}
            delay={i * 0.08}
            className="rounded-[var(--radius-card)] border border-border bg-surface p-6"
          >
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star key={starIndex} className="h-4 w-4 fill-gold text-gold" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">&ldquo;{review.quote}&rdquo;</p>
            <p className="mt-4 text-sm font-semibold text-ink">{review.author}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
