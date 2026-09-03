import Link from "next/link";
import { businessModel } from "@/config/business-model";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { hasRealPhone, telHref } from "@/lib/phone";

export default function Footer() {
  return (
    // Extra bottom padding on mobile only — matches `main`'s pb-24 in layout.tsx —
    // so the fixed MobileCtaBar doesn't cover the copyright line at the page end.
    <footer className="section border-t border-border pt-12 pb-32 md:pb-12">
      <div className="grid gap-10 md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <span className="voice-label text-label text-cream">{businessModel.name}</span>
          <p className="voice-body max-w-xs text-[15px] leading-relaxed text-cream/70">{businessModel.tagline}</p>
        </div>

        <div className="flex flex-col gap-3">
          {hasRealPhone(businessModel.phone) ? (
            <a href={telHref(businessModel.phone)} className="voice-label text-label text-cream/80 hover:text-cream">
              {businessModel.phone}
            </a>
          ) : (
            <span className="voice-label text-label text-cream/80">{businessModel.phone}</span>
          )}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessModel.address)}`}
            target="_blank"
            rel="noreferrer"
            className="voice-body text-[15px] text-cream/70 hover:text-cream"
          >
            {businessModel.address}
          </a>
        </div>

        <div className="flex flex-col gap-4">
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/artists" className="voice-label text-label text-cream/70 hover:text-cream">
              Artists
            </Link>
            <Link href="/gallery" className="voice-label text-label text-cream/70 hover:text-cream">
              Gallery
            </Link>
            <Link href="/book" className="voice-label text-label text-cream/70 hover:text-cream">
              Book
            </Link>
          </nav>
          <div className="flex gap-3">
            {businessModel.social.instagram && (
              <a
                href={businessModel.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-cream/70 hover:border-cream hover:text-cream"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            )}
            {businessModel.social.facebook && (
              <a
                href={businessModel.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-cream/70 hover:border-cream hover:text-cream"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      <p className="text-legal mt-10 text-driftwood">
        © {new Date().getFullYear()} {businessModel.name}. All rights reserved.
      </p>
    </footer>
  );
}
