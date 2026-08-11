"use client";

import { useState, type FormEvent } from "react";
import { Loader2, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionIntro from "@/components/SectionIntro";
import { business } from "@/config/a1gallery";

export default function ContactFormSection({
  id,
  kicker,
  heading,
  description,
  showPhone = true,
  showContactInfo = false,
  placementLabel,
  styleOptions,
  successMessage,
  bordered = true,
}: {
  id?: string;
  kicker: string;
  heading: string;
  description: string;
  showPhone?: boolean;
  showContactInfo?: boolean;
  placementLabel: string;
  styleOptions: string[];
  successMessage: string;
  bordered?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id={id} className={`scroll-mt-20 px-[var(--pad)] py-20 md:py-28 ${bordered ? "border-t border-border" : ""}`}>
      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <SectionIntro kicker={kicker} heading={heading} description={description} />
          {showContactInfo && (
            <div className="mt-4 flex flex-col text-sm text-ink-muted">
              <a href={`tel:${business.phoneHref}`} className="flex min-h-11 items-center gap-2 hover:text-ink">
                <Phone className="h-4 w-4 shrink-0" strokeWidth={2} />
                {business.phone}
              </a>
              <span className="flex items-start gap-2 py-1.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
                {business.address}
              </span>
            </div>
          )}
        </div>

        <Reveal delay={0.1}>
          {status === "success" ? (
            <div className="rounded-[var(--radius-card)] border border-border bg-surface p-8 text-center">
              <p className="font-display text-lg font-bold text-ink">Message sent.</p>
              <p className="mt-2 text-[15px] text-ink-muted">{successMessage}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>

              {showPhone && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Phone" name="phone" type="tel" />
                  <SelectField label="Tattoo Style" name="style" options={styleOptions} />
                </div>
              )}

              {!showPhone && <SelectField label="Tattoo Style" name="style" options={styleOptions} />}

              <Field label={placementLabel} name="placement" />

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full resize-none rounded-2xl border border-border-strong bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
                  placeholder="Tell us about your idea..."
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[15px] font-semibold text-white transition-all duration-300 ease-[var(--ease-mass)] hover:bg-accent-strong hover:shadow-[0_0_28px_4px_rgba(124,108,255,0.45)] active:scale-[0.98] disabled:opacity-60"
              >
                {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
                {status === "submitting" ? "Sending..." : "Send message"}
              </button>

              {status === "error" && (
                <p className="text-sm text-red-400">Something went wrong. Please call or message us on Instagram instead.</p>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink-muted">
        {label}
        {required && <span className="text-accent-strong"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="min-h-11 w-full rounded-full border border-border-strong bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
      />
    </div>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink-muted">
        {label}
      </label>
      <select
        id={name}
        name={name}
        defaultValue=""
        className="min-h-11 w-full rounded-full border border-border-strong bg-surface px-4 py-3 text-[15px] text-ink focus:border-accent focus:outline-none"
      >
        <option value="" disabled>
          Select a style
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
