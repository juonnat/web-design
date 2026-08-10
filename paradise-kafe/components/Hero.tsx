import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { BUSINESS, MAPS_DIRECTIONS_URL } from "@/lib/business";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";

export function Hero() {
  return (
    <section id="top" className="section relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="fade-up flex flex-col items-start gap-6">
          <span className="voice-label inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[11px] text-ink">
            <Star className="h-3.5 w-3.5 fill-terracotta text-terracotta" aria-hidden />
            {BUSINESS.rating} &middot; {BUSINESS.reviewCount}+ Google Reviews
          </span>

          <h1 className="voice-heading text-4xl text-ink sm:text-6xl md:text-7xl">
            A calm retreat in the heart of Bethlehem.
          </h1>

          <p className="voice-body max-w-xl text-lg text-mute sm:text-xl">
            Arabic coffee brewed tableside in hot sand, matcha you won&rsquo;t find anywhere else in the
            Lehigh Valley, and a plant-filled room built for lingering — not rushing out the door.
          </p>

          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
              className="voice-label inline-flex items-center justify-center gap-3 rounded-full bg-forest px-8 py-4 text-sm text-on-forest transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <MapPin className="h-4 w-4" aria-hidden />
              Get Directions
            </a>
            <Link
              href="/menu"
              className="voice-label inline-flex items-center justify-center gap-3 rounded-full border border-line px-8 py-4 text-sm text-ink transition-colors hover:border-forest hover:text-forest"
            >
              View Menu
            </Link>
          </div>
        </div>

        <PlaceholderPhoto
          label="Hero shot — greenery-draped seating area, live-edge counter"
          tone="forest"
          aspectClass="aspect-[4/5] lg:aspect-[3/4]"
          className="fade-up w-full"
        />
      </div>
    </section>
  );
}
