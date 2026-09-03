import type { Metadata } from "next";
import { businessModel } from "@/config/business-model";
import Reveal from "@/components/Reveal";
import InitialsAvatar from "@/components/InitialsAvatar";

export const metadata: Metadata = {
  title: `Artists | ${businessModel.name}`,
};

// The owner sometimes appears in `artists` too (a single-person shop with no
// separate roster) — drop that duplicate so they're not shown twice.
const additionalArtists = businessModel.artists.filter((artist) => artist.name !== businessModel.owner.name);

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
    </div>
  );
}
