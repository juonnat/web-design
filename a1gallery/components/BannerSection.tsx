"use client";

import { Mail, Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/Button";
import { InstagramIcon } from "@/components/icons/SocialIcons";
import { business } from "@/config/a1gallery";

export type BannerButton =
  | { label: string; kind: "instagram" }
  | { label: string; kind: "call" }
  | { label: string; kind: "email" }
  | { label: string; kind: "anchor"; href: string };

export default function BannerSection({
  kicker,
  heading,
  description,
  buttons,
}: {
  kicker: string;
  heading: string;
  description: string;
  buttons: BannerButton[];
}) {
  const reduceMotion = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden px-[var(--pad)] py-16 md:min-h-[calc(100svh-5rem)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1/3 right-[-10%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(124,108,255,0.16),transparent_65%)]"
      />

      <motion.p
        initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="relative mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-accent-strong"
      >
        {kicker}
      </motion.p>

      <motion.h1
        initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease, delay: 0.05 }}
        className="relative max-w-3xl font-display text-[clamp(2.5rem,9vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight text-ink"
      >
        {heading}
      </motion.h1>

      <motion.p
        initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease, delay: 0.15 }}
        className="relative mt-5 max-w-xl text-lg text-ink-muted md:text-xl"
      >
        {description}
      </motion.p>

      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease, delay: 0.25 }}
        className="relative mt-8 flex flex-wrap gap-3"
      >
        {buttons.map((btn) => {
          if (btn.kind === "instagram") {
            return (
              <Button key={btn.label} href={business.instagramUrl} target="_blank" rel="noreferrer" variant="primary">
                <InstagramIcon className="h-4 w-4" />
                {btn.label}
              </Button>
            );
          }
          if (btn.kind === "call") {
            return (
              <Button key={btn.label} href={`tel:${business.phoneHref}`} variant="outline">
                <Phone className="h-4 w-4" strokeWidth={2.25} />
                {btn.label}
              </Button>
            );
          }
          if (btn.kind === "email") {
            return (
              <Button key={btn.label} href={`mailto:${business.contactEmail}`} variant="outline">
                <Mail className="h-4 w-4" strokeWidth={2.25} />
                {btn.label}
              </Button>
            );
          }
          return (
            <Button key={btn.label} href={btn.href} variant="outline">
              {btn.label}
            </Button>
          );
        })}
      </motion.div>
    </section>
  );
}
