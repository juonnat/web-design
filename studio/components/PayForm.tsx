"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import MagneticButton from "@/components/MagneticButton";
import { SITE } from "@/lib/site-config";

type Status = "idle" | "loading" | "error";

// Kept in sync with Pricing.tsx's own tier prices by hand — a 50% deposit
// matches the "50% deposit to start" line already on that section. The
// Pricing cards and Work section link here with their own amount in the
// URL (see the `initialAmount`/`initialDescription` props below), so
// these presets are really just the walk-in-cold fallback for someone
// who lands on /pay directly without a specific tier in mind yet.
const PRESETS = [
  { label: "Quick Shot deposit", amount: 125, description: "Quick Shot — 50% deposit" },
  { label: "Medium deposit", amount: 225, description: "Medium — 50% deposit" },
  { label: "Full Production deposit", amount: 375, description: "Full Production — 50% deposit" },
];

export default function PayForm({
  initialAmount,
  initialDescription,
}: {
  initialAmount?: string;
  initialDescription?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState(initialAmount || "");
  const [description, setDescription] = useState(initialDescription || "");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function applyPreset(preset: (typeof PRESETS)[number]) {
    setAmount(String(preset.amount));
    setDescription(preset.description);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const parsed = Number(amount);
    if (!parsed || parsed < 1) {
      setStatus("error");
      setError("Enter an amount greater than $0.");
      return;
    }

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: parsed, description: description || "Payment to Ju Ju", name, email }),
      });
      const body = await res.json();
      if (!res.ok || !body.ok) throw new Error(body.error || "Something went wrong.");
      window.location.href = body.url;
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className="section flex min-h-svh flex-col justify-center py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto w-full max-w-md"
      >
        <a
          href="/"
          className="inline-block font-mono text-[11px] uppercase tracking-[0.1em] text-fog transition-colors duration-300 hover:text-glow"
        >
          ← Back to home
        </a>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-glow">Pay Ju Ju</p>
        <h1 className="mt-4 font-display text-[clamp(1.8rem,4vw,2.4rem)] leading-[1.05] text-paper text-balance">
          Send a payment.
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-fog">
          {description
            ? "Confirm the details below, then continue to checkout."
            : "For a deposit, a balance, or the monthly retainer — enter what it's for below."}
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-300 hover:border-glow hover:text-paper ${
                description === preset.description ? "border-glow text-paper" : "border-ash text-fog"
              }`}
            >
              {preset.label} — ${preset.amount}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3.5 rounded-lg border border-ash bg-room-2 p-6">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <Field label="Name" value={name} onChange={setName} placeholder="Full name" autoComplete="name" />
            <Field label="Email" value={email} onChange={setEmail} placeholder="you@business.com" type="email" autoComplete="email" required />
          </div>

          <div>
            <label htmlFor="amount" className="font-mono text-[11px] uppercase tracking-[0.1em] text-fog">
              Amount (USD)
            </label>
            <div className="relative mt-1.5">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[15px] text-fog">
                $
              </span>
              <input
                id="amount"
                inputMode="decimal"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
                placeholder="0.00"
                className="w-full rounded-md border border-ash bg-room py-2.5 pl-7 pr-3.5 text-[15px] text-paper outline-none transition-colors duration-300 placeholder:text-ash focus:border-glow"
              />
            </div>
          </div>

          <Field
            label="What's it for?"
            value={description}
            onChange={setDescription}
            placeholder="e.g. Medium — 50% deposit"
            required
          />

          <MagneticButton className="mt-1 w-fit">
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-md border border-ash bg-room px-6 py-2.5 font-mono text-[12px] uppercase tracking-[0.1em] text-fog transition-[color,border-color,box-shadow] duration-500 ease-out hover:border-glow hover:text-paper hover:shadow-[0_0_32px_-4px_var(--color-glow-bloom)] disabled:cursor-default disabled:opacity-50"
            >
              {status === "loading" ? "Redirecting…" : "Continue to secure checkout"}
            </button>
          </MagneticButton>

          {status === "error" && <p className="text-[14px] text-red-400">{error}</p>}

          <p className="mt-1 text-[12.5px] leading-relaxed text-fog">
            Handled entirely by Stripe on their own secure page — your card details are never entered on this site
            or seen by it. Prefer to talk it through?{" "}
            <a href={`mailto:${SITE.contactEmail}`} className="text-paper underline decoration-glow underline-offset-4">
              Email {SITE.contactEmail}
            </a>
            .
          </p>
        </form>
      </motion.div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div>
      <label htmlFor={id} className="font-mono text-[11px] uppercase tracking-[0.1em] text-fog">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        className="mt-1.5 w-full rounded-md border border-ash bg-room px-3.5 py-2.5 text-[15px] text-paper outline-none transition-colors duration-300 placeholder:text-ash focus:border-glow"
      />
    </div>
  );
}
