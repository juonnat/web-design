import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";
import { businessModel } from "@/config/business-model";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { hasRealPhone, telHref } from "@/lib/phone";

export const metadata: Metadata = {
  description: `Book a custom tattoo or piercing session at ${businessModel.name}, ${businessModel.address}. Open daily, including evenings and weekends.`,
};

/**
 * Every claim on this page is traceable to something the studio itself
 * published — see the sourcing rule at the top of config/business-model.ts.
 * The booking steps below are built from `businessModel.booking` and the
 * real contact details, so turning off a flag in config removes the step
 * rather than leaving stale copy behind.
 */
function bookingSteps() {
  const steps: { title: string; body: string }[] = [];

  if (businessModel.booking.appointmentsEncouraged) {
    steps.push({
      title: "Call ahead",
      body: businessModel.email
        ? `The studio asks you to book a time. Call ${businessModel.phone} or email ${businessModel.email} with the piece you want, where it goes on you, and roughly how big.`
        : `The studio asks you to book a time. Call ${businessModel.phone} with the piece you want, where it goes on you, and roughly how big.`,
    });
  }

  if (businessModel.booking.walkInsWelcome) {
    steps.push({
      title: "Or walk in",
      body: "No date booked, no problem. Come by during opening hours and you get seen once a chair opens up. Smaller pieces stand the best chance on a busy afternoon.",
    });
  }

  steps.push({
    title: "Bring references",
    body: "Photos, a rough sketch, a font you like, a scar or an older tattoo you want worked around. Anything you can put in front of an artist beats describing it.",
  });

  return steps;
}

export default function Home() {
  const steps = bookingSteps();

  return (
    <>
      <Hero />

      {/* Booking — the one thing a cold visitor to a tattoo shop's site
          actually needs to know. Heading sits left, steps run right. */}
      <section className="section py-24 md:py-40">
        <div className="grid gap-12 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:gap-20">
          <Reveal>
            <h2 className="voice-label text-heading-sm text-cream">Getting tattooed here</h2>
            <p className="voice-body mt-4 max-w-xs text-[15px] leading-relaxed text-driftwood">
              Open seven days a week on Van Houten Ave, evenings included.
            </p>
          </Reveal>

          <ol className="flex flex-col">
            {steps.map((step, i) => (
              <Reveal
                key={step.title}
                delay={i * 0.08}
                className="flex flex-col gap-3 border-t border-border py-8 first:border-t-0 first:pt-0 sm:flex-row sm:gap-10 md:py-10"
              >
                <span className="voice-label shrink-0 text-label text-ember sm:w-10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="voice-label text-label text-cream">{step.title}</h3>
                  <p className="voice-body mt-3 max-w-lg text-[17px] leading-relaxed text-cream/70">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* The four styles the studio lists as its own. Text-led on purpose:
          until real photography arrives, a row of empty image boxes says
          less than the words do. */}
      <section className="section py-16 md:py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="voice-label text-heading-sm text-cream">What the shop tattoos</h2>
            <p className="voice-body mt-4 max-w-md text-[17px] leading-relaxed text-cream/70">
              Four styles, listed by the studio. Naming the closest one when you call saves a whole conversation.
            </p>
          </div>
          <Link href="/gallery" className="voice-label text-label text-cream/70 hover:text-cream">
            See the gallery &rarr;
          </Link>
        </Reveal>

        <dl className="mt-12 border-t border-border">
          {businessModel.galleryCategories.map((category, i) => (
            <Reveal
              key={category.name}
              delay={i * 0.06}
              className="grid gap-2 border-b border-border py-6 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-10 md:py-8"
            >
              <dt className="voice-label text-label text-cream">{category.name}</dt>
              <dd className="voice-body max-w-xl text-[17px] leading-relaxed text-cream/70">{category.description}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {businessModel.reviews.length > 0 && (
        <section className="section py-20 md:py-28">
          <Reveal>
            <h2 className="voice-label text-heading-sm text-cream">What clients say</h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {businessModel.reviews.map((review, i) => (
              <Reveal
                key={review.author + i}
                delay={i * 0.08}
                className="rounded-[var(--radius-card)] border border-border bg-bark/30 p-6"
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4 fill-ember text-ember" strokeWidth={0} />
                  ))}
                </div>
                <p className="voice-body mt-4 text-[15px] leading-relaxed text-cream/70">&ldquo;{review.quote}&rdquo;</p>
                <p className="voice-label mt-4 text-label text-cream">{review.author}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="section py-20 md:py-32">
        <Reveal className="flex flex-col items-start gap-8 rounded-[var(--radius-card)] border border-border bg-bark/30 p-8 md:flex-row md:items-end md:justify-between md:p-12">
          <div>
            <h2 className="voice-label text-heading-sm text-cream">{businessModel.address}</h2>
            <dl className="mt-6 flex flex-col gap-2">
              {businessModel.hours.map((row) => (
                <div key={row.day} className="flex gap-4 text-[15px]">
                  <dt className="voice-label w-20 shrink-0 text-label text-driftwood">{row.day}</dt>
                  <dd className="voice-body text-cream/70">{row.time}</dd>
                </div>
              ))}
            </dl>
            {hasRealPhone(businessModel.phone) && (
              <a
                href={telHref(businessModel.phone)}
                className="voice-label mt-6 inline-block text-label text-cream hover:text-cream/80"
              >
                {businessModel.phone}
              </a>
            )}
          </div>
          <Button href="/book" variant="filled" className="shrink-0">
            Book a Session
          </Button>
        </Reveal>
      </section>
    </>
  );
}
