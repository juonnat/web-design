"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { businessModel } from "@/config/business-model";
import Button from "@/components/Button";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section className="section relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 pt-32">
      <Image
        src="/images/studio-interior.jpg"
        alt=""
        aria-hidden
        fill
        priority
        sizes="100vw"
        className="pointer-events-none absolute inset-0 object-cover opacity-90 [filter:brightness(1.35)_contrast(1.05)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,9,4,0.05)_0%,rgba(16,9,4,0.3)_60%,var(--color-walnut-shadow)_100%)]"
      />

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
        <Button href={`tel:${businessModel.phone.replace(/[^\d+]/g, "")}`} variant="outline">
          {businessModel.phone}
        </Button>
      </motion.div>
    </section>
  );
}
