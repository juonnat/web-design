"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { businessModel } from "@/config/business-model";
import Button from "@/components/Button";
import { hasRealPhone, telHref } from "@/lib/phone";

/**
 * Code-split: this pulls in @react-three/fiber + three/webgpu (~1.5MB
 * uncompressed / ~400KB+ gzipped) for a purely decorative overlay. Loading
 * it via next/dynamic with ssr:false keeps that weight out of the homepage's
 * initial/shared bundle — it fetches asynchronously after hydration instead.
 * A brief pop-in is fine since the hero photo is always the real fallback.
 */
const HeroFuturistic = dynamic(
  () => import("@/components/ui/hero-futuristic").then((m) => m.HeroFuturistic),
  { ssr: false },
);

/**
 * Real studio photography hasn't been supplied yet, so the hero sits on a
 * generic stock tattoo-parlor photo rather than this studio's own — swap
 * `/placeholders/hero-parlor.jpg` for a real photo once the client sends
 * one. HeroFuturistic is a decorative animated overlay (WebGPU scan-line +
 * bloom); it renders nothing on unsupported browsers, so the photo behind
 * it is always the real fallback, never a blank canvas.
 */
export default function Hero() {
  const reduceMotion = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  // Gate the WebGPU overlay behind an explicit client-side capability + motion
  // check. HeroFuturistic already self-gates on "gpu" in navigator at runtime,
  // but next/dynamic still fetches its ~400KB+ gzipped chunk as soon as the
  // component is rendered. Not rendering it at all for reduced-motion users
  // and browsers without WebGPU keeps that chunk off the wire entirely for
  // them — the hero photo + gradient are the real fallback either way.
  const [showFuturistic, setShowFuturistic] = useState(false);
  useEffect(() => {
    const supportsWebgpu = typeof navigator !== "undefined" && "gpu" in navigator;
    setShowFuturistic(supportsWebgpu && !reduceMotion);
  }, [reduceMotion]);

  return (
    <section className="section relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/placeholders/hero-parlor.svg)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 border border-border"
        style={{ background: "linear-gradient(0deg, var(--color-shadow) 5%, color-mix(in srgb, var(--color-shadow) 55%, transparent) 55%, color-mix(in srgb, var(--color-shadow) 25%, transparent) 100%)" }}
      />
      {showFuturistic && <HeroFuturistic />}
      {/* Full-opacity driftwood (not /70) — at this 8px legal size, the
          diluted opacity drops below WCAG AA contrast against the dark
          canvas even with the lightened token in globals.css. */}
      <p className="voice-label absolute bottom-3 right-[var(--pad)] text-legal text-driftwood">
        Photo placeholder
      </p>

      <motion.p
        initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="voice-label relative mb-4 text-label text-ember"
      >
        Tattoo &amp; Piercing Studio
      </motion.p>

      <motion.h1
        initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease, delay: 0.05 }}
        className="voice-label relative max-w-4xl text-[clamp(2.75rem,9vw,5.5rem)] leading-[0.9] text-cream"
      >
        {businessModel.name}
      </motion.h1>

      <motion.p
        initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease, delay: 0.15 }}
        className="voice-body relative mt-6 max-w-xl text-subheading text-cream/85"
      >
        {businessModel.tagline}
      </motion.p>

      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease, delay: 0.25 }}
        className="relative mt-9 flex flex-wrap items-center gap-4"
      >
        <Button href="/book" variant="filled">
          Book a Session
        </Button>
        {hasRealPhone(businessModel.phone) && (
          <Button href={telHref(businessModel.phone)} variant="outline">
            {businessModel.phone}
          </Button>
        )}
      </motion.div>
    </section>
  );
}
