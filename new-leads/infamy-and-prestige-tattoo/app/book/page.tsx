import type { Metadata } from "next";
import { businessModel } from "@/config/business-model";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { hasRealPhone, telHref } from "@/lib/phone";

export const metadata: Metadata = {
  title: `Book | ${businessModel.name}`,
  description: `Call ${businessModel.name} at ${businessModel.phone} or get directions to ${businessModel.address}. Open ${businessModel.hours[0].day} ${businessModel.hours[0].time}.`,
};

export default function BookPage() {
  return (
    <div className="section py-16 md:py-24">
      <Reveal>
        <p className="voice-label text-label text-ember">Visit Us</p>
        <h1 className="voice-label mt-3 text-[clamp(2.25rem,7vw,4rem)] leading-[0.95] text-cream">Book a Session</h1>
        {/* Both statements come from the studio's own Instagram bio —
            "Appointments encouraged / Walk-ins welcomed". */}
        {(businessModel.booking.appointmentsEncouraged || businessModel.booking.walkInsWelcome) && (
          <p className="voice-body mt-6 max-w-xl text-[17px] leading-relaxed text-cream/70">
            {businessModel.booking.appointmentsEncouraged &&
              "The studio would rather you booked a time, so it can put the right artist and enough of the day aside for your piece. "}
            {businessModel.booking.walkInsWelcome &&
              "Walk-ins are welcome too — come by during opening hours and you get seen once a chair frees up."}
          </p>
        )}
      </Reveal>

      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-16">
        <Reveal className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            {hasRealPhone(businessModel.phone) ? (
              <a href={telHref(businessModel.phone)} className="voice-label text-label text-cream hover:text-cream/80">
                {businessModel.phone}
              </a>
            ) : (
              <span className="voice-label text-label text-cream">{businessModel.phone}</span>
            )}
            {businessModel.email && (
              <a
                href={`mailto:${businessModel.email}`}
                className="voice-body text-[17px] text-cream/70 hover:text-cream"
              >
                {businessModel.email}
              </a>
            )}
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessModel.address)}`}
              target="_blank"
              rel="noreferrer"
              className="voice-body text-[17px] text-cream/70 hover:text-cream"
            >
              {businessModel.address}
            </a>
          </div>

          <div>
            <div className="voice-label mb-3 text-label text-driftwood">Hours</div>
            <table className="w-full text-[15px]">
              <tbody>
                {businessModel.hours.map((row) => (
                  <tr key={row.day} className="border-b border-border last:border-0">
                    <td className="voice-label py-2.5 pr-4 text-label text-cream">{row.day}</td>
                    <td className="voice-body py-2.5 text-right text-cream/70">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {hasRealPhone(businessModel.phone) && (
            <Button href={telHref(businessModel.phone)} variant="filled" className="w-full sm:w-fit">
              Call to Book
            </Button>
          )}

          {(businessModel.social.instagram || businessModel.social.facebook) && (
            <div className="flex gap-3">
              {businessModel.social.instagram && (
                <a
                  href={businessModel.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-cream/70 hover:border-cream hover:text-cream"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              )}
              {businessModel.social.facebook && (
                <a
                  href={businessModel.social.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-cream/70 hover:border-cream hover:text-cream"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
              )}
            </div>
          )}
        </Reveal>

        <Reveal
          delay={0.1}
          className="min-h-[320px] overflow-hidden rounded-[var(--radius-card)] border border-border"
        >
          <iframe
            title={`${businessModel.name} location`}
            src={businessModel.mapEmbedUrl}
            className="h-full min-h-[320px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </div>
  );
}
