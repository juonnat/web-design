"use client";

import { Phone } from "lucide-react";
import { business } from "@/config/a1gallery";
import { InstagramIcon } from "@/components/icons/SocialIcons";

export default function MobileCtaBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-border bg-canvas/95 px-3 pt-2 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
    >
      <a
        href={`tel:${business.phoneHref}`}
        className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-border-strong text-sm font-semibold text-ink active:scale-[0.98]"
      >
        <Phone className="h-4 w-4" strokeWidth={2.25} />
        Call
      </a>
      <a
        href={business.instagramUrl}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-white active:scale-[0.98]"
      >
        <InstagramIcon className="h-4 w-4" />
        Book Now
      </a>
    </div>
  );
}
