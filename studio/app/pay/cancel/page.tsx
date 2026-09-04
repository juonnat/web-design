export const metadata = { title: "Checkout canceled — Ju Ju" };

export default function PayCancelPage() {
  return (
    <div className="section flex min-h-svh flex-col items-start justify-center py-24 md:py-32">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-glow">Checkout canceled</p>
      <h1 className="mt-4 max-w-md font-display text-[clamp(1.8rem,4vw,2.4rem)] leading-[1.05] text-paper text-balance">
        No charge was made.
      </h1>
      <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-fog">
        Nothing went through. You can try again whenever you&apos;re ready.
      </p>
      <a
        href="/pay"
        className="mt-6 font-mono text-[12px] uppercase tracking-[0.1em] text-fog underline decoration-glow underline-offset-4 transition-colors duration-300 hover:text-paper"
      >
        Back to payment
      </a>
    </div>
  );
}
