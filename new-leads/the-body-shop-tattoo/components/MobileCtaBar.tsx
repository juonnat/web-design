"use client";

import Link from "next/link";
import { businessModel } from "@/config/business-model";
import { hasRealPhone, telHref } from "@/lib/phone";

export default function MobileCtaBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-border bg-shadow/95 px-3 pt-2 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
    >
      {hasRealPhone(businessModel.phone) && (
        <Link
          href={telHref(businessModel.phone)}
          className="voice-label flex min-h-[48px] flex-1 items-center justify-center rounded-[var(--radius-outline)] border border-border text-label text-cream active:scale-[0.98]"
        >
          Call
        </Link>
      )}
      <Link
        href="/book"
        className="voice-label flex min-h-[48px] flex-1 items-center justify-center rounded-[var(--radius-pill)] bg-cream text-label text-shadow active:scale-[0.98]"
      >
        Book Now
      </Link>
    </div>
  );
}
