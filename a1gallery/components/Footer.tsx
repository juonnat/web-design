import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { business, navLinks } from "@/config/a1gallery";
import { InstagramIcon } from "@/components/icons/SocialIcons";

export default function Footer() {
  return (
    <footer className="border-t border-border px-[var(--pad)] py-12">
      <div className="grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-extrabold tracking-tight text-ink">{business.name}</p>
          <p className="mt-2 max-w-xs text-sm text-ink-muted">{business.tagline}</p>
        </div>

        <div className="flex flex-col text-sm text-ink-muted">
          <a href={`tel:${business.phoneHref}`} className="flex min-h-11 items-center gap-2 hover:text-ink">
            <Phone className="h-4 w-4 shrink-0" strokeWidth={2} />
            {business.phone}
          </a>
          <span className="flex items-start gap-2 py-1.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
            {business.address}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <nav className="flex flex-wrap gap-x-5 text-sm text-ink-muted">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="flex min-h-11 items-center hover:text-ink">
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong text-ink-muted hover:border-accent hover:text-accent"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
        </div>
      </div>

      <p className="mt-10 text-xs text-ink-faint">
        © {new Date().getFullYear()} {business.name}. All rights reserved.
      </p>
    </footer>
  );
}
