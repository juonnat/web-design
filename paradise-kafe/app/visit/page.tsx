import type { Metadata } from "next";
import { MapPin, Phone } from "lucide-react";
import { BUSINESS, FULL_ADDRESS, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL } from "@/lib/business";
import { SectionHeading } from "@/components/SectionHeading";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Visit | Paradise Kafe",
  description:
    "Find Paradise Kafe at 552 N New St, Bethlehem, PA 18018. Open Mon–Thu 8AM–5PM, Fri 8AM–8PM, Sat–Sun 9AM–5PM. Call (610) 419-0578.",
};

export default function VisitPage() {
  return (
    <div className="section py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading kicker="Visit" title="Come See Us" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-6">
            <Photo
              src="/storefront.webp"
              alt="Paradise Kafe storefront at 552 N New St, Bethlehem"
              aspectClass="aspect-[2/3]"
              className="w-full"
            />

            <div className="flex flex-col gap-4 rounded-[24px] border border-line bg-surface p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden />
                <div>
                  <p className="voice-body text-ink">{BUSINESS.address.street}</p>
                  <p className="voice-body text-mute">
                    {BUSINESS.address.city}, {BUSINESS.address.state} {BUSINESS.address.zip}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-terracotta" aria-hidden />
                <a href={BUSINESS.phone.href} className="voice-body text-ink hover:text-forest">
                  {BUSINESS.phone.display}
                </a>
              </div>
              <p className="voice-body text-sm text-mute">
                Downtown Bethlehem street parking is available along and near N New St.
              </p>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noreferrer"
                className="voice-label mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-xs text-on-forest transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Get Directions
              </a>
            </div>

            <table className="w-full overflow-hidden rounded-[24px] border border-line text-sm">
              <tbody>
                {BUSINESS.hours.map((row) => (
                  <tr key={row.days} className="border-b border-line bg-surface last:border-b-0">
                    <td className="voice-label px-5 py-3 text-xs text-mute">{row.days}</td>
                    <td className="voice-body px-5 py-3 text-right text-ink">
                      {row.open} &ndash; {row.close}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <Reveal className="min-h-[320px] overflow-hidden rounded-[24px] border border-line lg:min-h-full">
            <iframe
              title={`Map to ${BUSINESS.name}`}
              src={MAPS_EMBED_URL}
              className="h-full min-h-[320px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label={`Map showing ${FULL_ADDRESS}`}
            />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
