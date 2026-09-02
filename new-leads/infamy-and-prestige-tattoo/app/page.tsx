import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";
import { businessModel } from "@/config/business-model";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import PlaceholderImage from "@/components/PlaceholderImage";
import Button from "@/components/Button";

export const metadata: Metadata = {
  description: `Book a custom tattoo or piercing session at ${businessModel.name}, ${businessModel.address}. Open daily, including evenings and weekends.`,
};

export default function Home() {
  return (
    <>
      <Hero />

      {businessModel.trustBadges.length > 0 && (
        <Reveal className="section border-y border-border py-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {businessModel.trustBadges.map((badge) => (
              <li key={badge} className="voice-label text-label text-cream/70">
                {badge}
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      {businessModel.artists.length > 0 && (
        <section className="section py-20 md:py-28">
          <Reveal className="flex items-end justify-between gap-4">
            <h2 className="voice-label text-heading-sm text-cream">Meet the artists</h2>
            <Link href="/artists" className="voice-label hidden text-label text-cream/70 hover:text-cream md:block">
              View all &rarr;
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {businessModel.artists.slice(0, 3).map((artist, i) => (
              <Reveal key={artist.name + i} delay={i * 0.08}>
                <PlaceholderImage label={artist.name} image="/placeholders/artist-station.svg" />
                <p className="voice-label mt-4 text-label text-cream">{artist.name}</p>
                <p className="voice-body text-sm text-cream/70">{artist.specialty}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 md:hidden">
            <Button href="/artists" variant="outline" className="w-full">
              View all artists
            </Button>
          </Reveal>
        </section>
      )}

      {businessModel.reviews.length > 0 && (
        <section className="section py-20 md:py-28">
          <Reveal>
            <h2 className="voice-label text-heading-sm text-cream">What clients say</h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {businessModel.reviews.map((review, i) => (
              <Reveal
                key={review.author + i}
                delay={i * 0.08}
                className="rounded-[var(--radius-card)] border border-border bg-bark/30 p-6"
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4 fill-ember text-ember" strokeWidth={0} />
                  ))}
                </div>
                <p className="voice-body mt-4 text-[15px] leading-relaxed text-cream/70">&ldquo;{review.quote}&rdquo;</p>
                <p className="voice-label mt-4 text-label text-cream">{review.author}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="section py-20 md:py-28">
        <Reveal className="flex flex-col items-start gap-6 rounded-[var(--radius-card)] border border-border bg-bark/30 p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h2 className="voice-label text-heading-sm text-cream">Ready to get started?</h2>
            <p className="voice-body mt-2 max-w-md text-cream/70">
              Book a consultation with {businessModel.name} and bring your idea to life.
            </p>
          </div>
          <Button href="/book" variant="filled" className="shrink-0">
            Book a Session
          </Button>
        </Reveal>
      </section>
    </>
  );
}
