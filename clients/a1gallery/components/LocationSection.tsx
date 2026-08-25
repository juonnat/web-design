import { Phone } from "lucide-react";
import { MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionIntro from "@/components/SectionIntro";
import Button from "@/components/Button";
import { business } from "@/config/a1gallery";

type LocationButton = { label: string; kind: "directions" | "call" };

export default function LocationSection({
  kicker,
  heading,
  description,
  buttons,
  showMap = true,
  bordered = true,
}: {
  kicker: string;
  heading: string;
  description: string;
  buttons?: LocationButton[];
  showMap?: boolean;
  bordered?: boolean;
}) {
  return (
    <section className={`px-[var(--pad)] py-20 md:py-28 ${bordered ? "border-t border-border" : ""}`}>
      <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-16">
        <SectionIntro kicker={kicker} heading={heading} description={description} />

        <Reveal delay={0.1}>
          {showMap ? (
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-border">
              <iframe
                title={`${business.name} location map`}
                src={business.mapEmbedUrl}
                width="100%"
                height="320"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : (
            <div className="flex items-start gap-3 rounded-[var(--radius-card)] border border-border bg-surface p-6">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-strong" strokeWidth={2} />
              <p className="text-ink-muted">{business.address}</p>
            </div>
          )}

          {buttons && buttons.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {buttons.map((btn) =>
                btn.kind === "directions" ? (
                  <Button
                    key={btn.label}
                    href={`https://maps.google.com/?q=${encodeURIComponent(business.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    variant="outline"
                  >
                    <MapPin className="h-4 w-4" strokeWidth={2.25} />
                    {btn.label}
                  </Button>
                ) : (
                  <Button key={btn.label} href={`tel:${business.phoneHref}`} variant="outline">
                    <Phone className="h-4 w-4" strokeWidth={2.25} />
                    {btn.label}
                  </Button>
                )
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
