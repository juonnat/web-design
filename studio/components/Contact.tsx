"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import RevealSection from "@/components/RevealSection";
import MagneticButton from "@/components/MagneticButton";
import ScrambleText from "@/components/ScrambleText";
import { SITE } from "@/lib/site-config";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (!res.ok || !body.ok) throw new Error(body.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="section border-t border-ash py-28 md:py-40 scroll-mt-16">
      <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <RevealSection>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-glow">
            <ScrambleText text="Contact" />
          </p>
          <h2 className="mt-4 max-w-sm font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.02] text-paper text-balance">
            Tell me about your business.
          </h2>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href={SITE.phoneHref}
              className="w-fit font-mono text-[15px] text-paper transition-colors duration-300 hover:text-glow"
            >
              {SITE.phoneDisplay}
            </a>
            <a
              href={`mailto:${SITE.contactEmail}`}
              className="w-fit font-mono text-[15px] text-paper transition-colors duration-300 hover:text-glow"
            >
              {SITE.contactEmail}
            </a>
            <p className="mt-2 text-[14px] text-fog">Lehigh Valley, PA — usually respond within a day.</p>
          </div>
        </RevealSection>

        <RevealSection delay={0.1}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <Field label="Name" name="name" type="text" autoComplete="name" required />
              <Field label="Email" name="email" type="email" autoComplete="email" required />
            </div>
            <Field label="Business name" name="business" type="text" autoComplete="organization" />
            <div>
              <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-[0.1em] text-fog">
                What do you need?
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                required
                className="mt-1.5 w-full resize-none rounded-md border border-ash bg-room px-3.5 py-2.5 text-[15px] text-paper outline-none transition-colors duration-300 placeholder:text-ash focus:border-glow"
                placeholder="A new site, or a site that needs someone running it."
              />
            </div>

            <MagneticButton className="mt-1 w-fit">
              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className={`flex w-fit items-center gap-2 rounded-md border px-6 py-2.5 font-mono text-[12px] uppercase tracking-[0.1em] transition-[color,border-color,box-shadow,transform] duration-500 ease-out disabled:cursor-default ${
                  status === "sent"
                    ? "border-glow text-glow shadow-[0_0_32px_-4px_var(--color-glow-bloom)]"
                    : "border-ash bg-room text-fog hover:border-glow hover:text-paper hover:shadow-[0_0_32px_-4px_var(--color-glow-bloom)] disabled:opacity-50"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={status}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="inline-flex items-center gap-2"
                  >
                    {status === "sent" && (
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden>
                        <path
                          d="M3 8.5L6.2 11.5L13 4.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                    {status === "sending" ? "Sending…" : status === "sent" ? "Sent" : "Send"}
                  </motion.span>
                </AnimatePresence>
              </button>
            </MagneticButton>

            {status === "sent" && <p className="text-[14px] text-glow">I&apos;ll get back to you within a day.</p>}
            {status === "error" && <p className="text-[14px] text-red-400">{errorMessage} Try calling or emailing directly instead.</p>}
          </form>
        </RevealSection>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  autoComplete,
  required,
}: {
  label: string;
  name: string;
  type: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="font-mono text-[11px] uppercase tracking-[0.1em] text-fog">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="mt-1.5 w-full rounded-md border border-ash bg-room px-3.5 py-2.5 text-[15px] text-paper outline-none transition-colors duration-300 focus:border-glow"
      />
    </div>
  );
}
