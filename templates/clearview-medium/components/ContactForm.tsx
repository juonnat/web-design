"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="section py-20 md:py-28">
      <div className="grid gap-12 md:grid-cols-2 md:gap-20">
        <Reveal>
          <p className="voice-label text-[11px] text-slate">Get a free quote</p>
          <h2 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-extrabold leading-[0.95] tracking-tight text-navy">
            Tell us what needs cleaning.
          </h2>
          <p className="voice-body mt-6 max-w-sm text-[17px] leading-relaxed text-slate">
            Prefer to talk it through? Call{" "}
            <a href="tel:+16105550142" className="text-navy underline decoration-spray decoration-2 underline-offset-4">
              (610) 555-0142
            </a>{" "}
            — a real person answers, 7 days a week.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {submitted ? (
            <div className="rounded-lg border border-concrete bg-spray-tint p-8">
              <p className="voice-label text-[13px] text-navy">Thanks — request received.</p>
              <p className="voice-body mt-3 text-[15px] text-slate">
                We&apos;ll reach out within one business day to schedule a walkthrough.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="flex flex-col gap-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="voice-label text-[11px] text-slate">Name</span>
                  <input
                    required
                    name="name"
                    type="text"
                    className="min-h-11 rounded-md border border-concrete bg-white px-4 py-3 text-[15px] text-navy outline-none focus:border-spray"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="voice-label text-[11px] text-slate">Phone</span>
                  <input
                    required
                    name="phone"
                    type="tel"
                    className="min-h-11 rounded-md border border-concrete bg-white px-4 py-3 text-[15px] text-navy outline-none focus:border-spray"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-2">
                <span className="voice-label text-[11px] text-slate">What needs cleaning?</span>
                <textarea
                  name="message"
                  rows={4}
                  className="rounded-md border border-concrete bg-white px-4 py-3 text-[15px] text-navy outline-none focus:border-spray"
                />
              </label>
              <MagneticButton className="w-fit">
                <button
                  type="submit"
                  className="voice-label mt-2 inline-flex min-h-11 w-fit items-center justify-center rounded-full bg-spray px-8 py-4 text-[12px] text-navy transition-transform duration-300 ease-[var(--ease-mass)] active:scale-[0.98]"
                >
                  Request a quote
                </button>
              </MagneticButton>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
