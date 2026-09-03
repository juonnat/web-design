import type { Metadata } from "next";
import { businessModel } from "@/config/business-model";
import Reveal from "@/components/Reveal";
import InitialsAvatar from "@/components/InitialsAvatar";
import Button from "@/components/Button";
import { InstagramIcon } from "@/components/icons/SocialIcons";

const hasRoster = Boolean(businessModel.owner.name) || businessModel.artists.length > 0;
// The owner sometimes appears in `artists` too (a single-person shop with no
// separate roster) — drop that duplicate so they're not shown twice.
const additionalArtists = businessModel.artists.filter((artist) => artist.name !== businessModel.owner.name);

export const metadata: Metadata = {
  title: `Artists | ${businessModel.name}`,
  description: hasRoster
    ? `Meet the artists behind ${businessModel.name}, a custom tattoo & piercing studio at ${businessModel.address}.`
    : `${businessModel.name}, a tattoo studio at ${businessModel.address}. Reach out to find the right artist for your piece.`,
};

export default function ArtistsPage() {
  return (
    <div className="section py-16 md:py-24">
      <Reveal>
        <p className="voice-label text-label text-ember">Our Team</p>
        <h1 className="voice-label mt-3 text-[clamp(2.25rem,7vw,4rem)] leading-[0.95] text-cream">Artists</h1>
      </Reveal>

      {businessModel.owner.name && (
        <Reveal
          delay={0.1}
          className="mt-12 flex flex-col gap-8 rounded-[var(--radius-card)] border border-border bg-bark/30 p-6 md:mt-16 md:flex-row md:items-center md:p-10"
        >
          <InitialsAvatar name={businessModel.owner.name} className="md:w-72 md:shrink-0" aspect="aspect-square" />
          <div>
            <p className="voice-label text-label text-driftwood">Owner &amp; Founder</p>
            <p className="voice-label mt-2 text-heading-sm text-cream">{businessModel.owner.name}</p>
            <p className="voice-body mt-4 max-w-xl text-[17px] leading-relaxed text-cream/70">
              {businessModel.owner.bio}
            </p>
          </div>
        </Reveal>
      )}

      {additionalArtists.length > 0 && (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          {additionalArtists.map((artist, i) => (
            <Reveal key={artist.name + i} delay={i * 0.08}>
              <InitialsAvatar name={artist.name} />
              <p className="voice-label mt-4 text-label text-cream">{artist.name}</p>
              <p className="voice-body text-sm text-cream/70">{artist.specialty}</p>
              {artist.bio && <p className="voice-body mt-2 text-sm leading-relaxed text-driftwood">{artist.bio}</p>}
            </Reveal>
          ))}
        </div>
      )}

      {!hasRoster && (
        <Reveal delay={0.1} className="mt-12 max-w-xl md:mt-16">
          <p className="voice-body text-[17px] leading-relaxed text-cream/70">
            We&apos;re still putting together artist profiles for the site. For a look at current
            work, follow {businessModel.name} on Instagram, or book a consultation and we&apos;ll
            get you set up with the right artist.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href="/book" variant="outline">
              Book a Consultation
            </Button>
            {businessModel.social.instagram && (
              <a
                href={businessModel.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="voice-label inline-flex items-center gap-2 text-label text-cream/70 hover:text-cream"
              >
                <InstagramIcon className="h-4 w-4" />
                View work on Instagram
              </a>
            )}
          </div>
        </Reveal>
      )}
    </div>
  );
}
