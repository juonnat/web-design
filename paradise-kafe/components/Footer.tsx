import Link from "next/link";
import { MapPin, Phone, AtSign, Clock } from "lucide-react";
import { BUSINESS, FULL_ADDRESS, MAPS_DIRECTIONS_URL } from "@/lib/business";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Visit", href: "/visit" },
];

export function Footer() {
  return (
    <footer className="section border-t border-line bg-surface py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div className="flex flex-col gap-2">
            <p className="voice-heading text-2xl text-ink">
              Paradise <span className="text-terracotta">Kafe</span>
            </p>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
              className="voice-body inline-flex items-start gap-2 text-sm text-mute hover:text-forest"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {FULL_ADDRESS}
            </a>
            <a href={BUSINESS.phone.href} className="voice-body inline-flex items-center gap-2 text-sm text-mute hover:text-forest">
              <Phone className="h-4 w-4 shrink-0" aria-hidden />
              {BUSINESS.phone.display}
            </a>
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="voice-body inline-flex items-center gap-2 text-sm text-mute hover:text-forest"
            >
              <AtSign className="h-4 w-4 shrink-0" aria-hidden />
              {BUSINESS.instagramHandle}
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <span className="voice-label text-xs text-terracotta">Hours</span>
            <div className="voice-body flex items-start gap-2 text-sm text-mute">
              <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <div className="flex flex-col gap-0.5">
                <span>Mon–Thu 8AM–5PM</span>
                <span>Fri 8AM–8PM</span>
                <span>Sat–Sun 9AM–5PM</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="voice-label text-xs text-terracotta">Explore</span>
            <nav className="flex flex-col gap-1.5" aria-label="Footer">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="voice-body text-sm text-mute hover:text-forest">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <p className="voice-label text-[11px] text-mute/70">
          &copy; {new Date().getFullYear()} {BUSINESS.name}. {BUSINESS.address.city}, {BUSINESS.address.state}.
        </p>
      </div>
    </footer>
  );
}
