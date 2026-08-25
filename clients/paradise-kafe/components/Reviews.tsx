import { Star, Quote } from "lucide-react";
import { BUSINESS, REVIEW_QUOTES } from "@/lib/business";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Reviews() {
  return (
    <section className="section py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading kicker="Reviews" title="What People Are Saying" />
            <div className="voice-label flex items-center gap-2 text-sm text-ink">
              <div className="flex" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-terracotta text-terracotta" />
                ))}
              </div>
              {BUSINESS.rating} &middot; {BUSINESS.reviewCount}+ Reviews
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {REVIEW_QUOTES.map((review) => (
              <blockquote key={review.quote} className="flex h-full flex-col gap-4 rounded-[24px] border border-line bg-surface p-6">
                <Quote className="h-6 w-6 text-terracotta" aria-hidden />
                <p className="voice-body text-lg text-ink">&ldquo;{review.quote}&rdquo;</p>
                <footer className="voice-label mt-auto text-xs text-mute">{review.attribution}</footer>
              </blockquote>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
