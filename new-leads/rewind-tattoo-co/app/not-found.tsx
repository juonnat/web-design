import Link from "next/link";
import { businessModel } from "@/config/business-model";

export default function NotFound() {
  return (
    <div className="section flex min-h-[70svh] flex-col justify-center py-16 md:py-24">
      <p className="voice-label text-label text-ember">404</p>
      <h1 className="voice-label mt-3 text-[clamp(2.25rem,7vw,4rem)] leading-[0.95] text-cream">Page not found</h1>
      <p className="voice-body mt-4 max-w-xl text-[17px] leading-relaxed text-cream/70">
        That page doesn&apos;t exist. Head back to {businessModel.name}&apos;s home page.
      </p>
      <Link
        href="/"
        className="voice-label mt-10 inline-flex w-fit items-center rounded-[var(--radius-outline)] border border-border px-6 py-3 text-label text-cream transition-colors duration-300 ease-[var(--ease-mass)] hover:bg-bark/40"
      >
        Back to home
      </Link>
    </div>
  );
}
