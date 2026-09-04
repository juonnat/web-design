export const metadata = { title: "Payment received — Ju Ju" };

export default function PaySuccessPage() {
  return (
    <div className="section flex min-h-svh flex-col items-start justify-center py-24 md:py-32">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-glow">Payment received</p>
      <h1 className="mt-4 max-w-md font-display text-[clamp(1.8rem,4vw,2.4rem)] leading-[1.05] text-paper text-balance">
        Thanks — that&apos;s in.
      </h1>
      <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-fog">
        You&apos;ll get a receipt by email from Stripe. I&apos;ll follow up shortly with next steps.
      </p>
      <a
        href="/"
        className="mt-6 font-mono text-[12px] uppercase tracking-[0.1em] text-fog underline decoration-glow underline-offset-4 transition-colors duration-300 hover:text-paper"
      >
        Back to the site
      </a>
    </div>
  );
}
