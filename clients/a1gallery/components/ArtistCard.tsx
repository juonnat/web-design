import Reveal from "@/components/Reveal";
import PlaceholderImage from "@/components/PlaceholderImage";
import { InstagramIcon } from "@/components/icons/SocialIcons";

export default function ArtistCard({
  name,
  specialty,
  bio,
  instagramHandle,
  instagramUrl,
  delay = 0,
}: {
  name: string;
  specialty: string;
  bio: string;
  instagramHandle: string;
  instagramUrl: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <PlaceholderImage label={name} />
      <p className="mt-4 font-display text-lg font-bold text-ink">{name}</p>
      <p className="mt-1 text-sm font-medium text-accent-strong">{specialty}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{bio}</p>
      <a
        href={instagramUrl}
        target="_blank"
        rel="noreferrer"
        className="-ml-1 mt-1 inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-semibold text-ink-muted hover:text-accent"
      >
        <InstagramIcon className="h-4 w-4" />
        {instagramHandle}
      </a>
    </Reveal>
  );
}
