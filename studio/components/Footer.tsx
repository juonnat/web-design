import { SITE } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="section border-t border-ash py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fog">
          {SITE.name} — Lehigh Valley, PA
        </p>
        <div className="flex gap-6">
          <a href={SITE.phoneHref} className="font-mono text-[11px] text-fog transition-colors duration-300 hover:text-glow">
            {SITE.phoneDisplay}
          </a>
          <a
            href={`mailto:${SITE.contactEmail}`}
            className="font-mono text-[11px] text-fog transition-colors duration-300 hover:text-glow"
          >
            {SITE.contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
