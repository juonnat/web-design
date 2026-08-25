"use client";

import { useRef } from "react";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { BUSINESS, MAPS_DIRECTIONS_URL } from "@/lib/business";
import { ScrollScrubVideo } from "@/components/ScrollScrubVideo";

export function Hero() {
  const wrapperRef = useRef<HTMLElement>(null);

  return (
    <section id="top" ref={wrapperRef} className="relative" style={{ height: "250vh" }}>
      <div className="sticky top-0 isolate flex h-svh flex-col overflow-hidden">
        <ScrollScrubVideo
          wrapperRef={wrapperRef}
          src="/scrubbable.mp4"
          poster="/greenery.webp"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        />

        {/* Bottom-only blur, no darkening — the warm tones stay rich. This is a
            duplicate of the hero photo, pre-blurred and pre-faded to transparent
            (real alpha channel baked into the file itself), not a live CSS effect.
            Two prior approaches both failed on real phones: backdrop-filter
            live-samples the video underneath on every scroll-driven seek, which
            is expensive enough GPU compositing to crash the renderer; and CSS
            mask-image silently didn't apply on at least one real device, leaving
            the blurred image fully opaque and hiding the video under it entirely.
            Baking the fade into the image's own alpha channel needs no filter or
            mask support at runtime — just ordinary image transparency. */}
        <div className="hero-contrast-scrim pointer-events-none absolute inset-0 z-[1]" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-cover bg-center"
          style={{ backgroundImage: "url(/hero-blur-fade.webp)" }}
          aria-hidden
        />
        <div className="hero-crumb-scrim pointer-events-none absolute inset-0 z-[1]" aria-hidden />

        <div className="section relative z-10 mt-auto flex flex-col items-start gap-6 pt-12 pb-16 sm:pt-16 sm:pb-24">
          <div className="animate-float-slow">
            <span
              className="liquid-glass voice-label animate-blur-fade-up inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] text-canvas"
              style={{ animationDelay: "100ms" }}
            >
              <Star className="h-3.5 w-3.5 fill-terracotta text-terracotta" aria-hidden />
              {BUSINESS.rating} &middot; {BUSINESS.reviewCount}+ Google Reviews
            </span>
          </div>

          <h1
            className="voice-heading animate-blur-fade-up max-w-3xl text-4xl text-canvas sm:text-6xl md:text-7xl"
            style={{ animationDelay: "220ms" }}
          >
            A calm retreat in the heart of Bethlehem.
          </h1>

          <p
            className="voice-body animate-blur-fade-up max-w-xl text-lg text-canvas/70 sm:text-xl"
            style={{ animationDelay: "340ms" }}
          >
            Arabic coffee brewed tableside in hot sand, matcha you won&rsquo;t find anywhere else in the
            Lehigh Valley, and a plant-filled room built for lingering — not rushing out the door.
          </p>

          <div
            className="animate-blur-fade-up mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            style={{ animationDelay: "460ms" }}
          >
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
              className="liquid-glass voice-label inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm text-canvas transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              View Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
