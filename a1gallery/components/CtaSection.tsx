import { InstagramIcon } from "@/components/icons/SocialIcons";
import { Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import Kicker from "@/components/Kicker";
import Button from "@/components/Button";
import { business } from "@/config/a1gallery";

type CtaButton =
  | { label: string; kind: "instagram" }
  | { label: string; kind: "call" }
  | { label: string; kind: "anchor"; href: string };

export default function CtaSection({
  kicker,
  heading,
  description,
  buttons,
  bordered = true,
}: {
  kicker: string;
  heading: string;
  description: string;
  buttons: CtaButton[];
  bordered?: boolean;
}) {
  return (
    <section className={`px-[var(--pad)] py-20 md:py-28 ${bordered ? "border-t border-border" : ""}`}>
      <Reveal className="flex flex-col items-start gap-6 rounded-[var(--radius-card)] border border-border bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-12">
        <div>
          <Kicker>{kicker}</Kicker>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
            {heading}
          </h2>
          <p className="mt-2 max-w-md text-ink-muted">{description}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          {buttons.map((btn) => {
            if (btn.kind === "instagram") {
              return (
                <Button key={btn.label} href={business.instagramUrl} target="_blank" rel="noreferrer" variant="primary">
                  <InstagramIcon className="h-4 w-4" />
                  {btn.label}
                </Button>
              );
            }
            if (btn.kind === "call") {
              return (
                <Button key={btn.label} href={`tel:${business.phoneHref}`} variant="outline">
                  <Phone className="h-4 w-4" strokeWidth={2.25} />
                  {btn.label}
                </Button>
              );
            }
            return (
              <Button key={btn.label} href={btn.href} variant="outline">
                {btn.label}
              </Button>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
