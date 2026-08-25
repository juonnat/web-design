import Image from "next/image";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/animations/Reveal";
import { useTranslation } from "@/lib/i18n/useTranslation";

export function ShopReveal() {
  const t = useTranslation();

  return (
    <section className="relative overflow-hidden bg-surface py-68">
      <div className="px-[var(--pad)]">
        <Reveal>
          <SectionLabel index="04" title={t.home.shopReveal.stepInside} />
        </Reveal>
      </div>

      <ContainerScroll
        titleComponent={
          <>
            <span className="voice-label text-label text-mute">{t.home.shopReveal.kicker}</span>
            <h2 className="voice-heading mt-14 text-heading-sm text-ink md:text-heading">
              {t.home.shopReveal.headline[0]}
              <br />
              {t.home.shopReveal.headline[1]}
            </h2>
          </>
        }
      >
        <div className="relative flex h-full items-end overflow-hidden p-24">
          <Image
            src="/gallery/photo-1.webp"
            alt={t.home.shopReveal.outside}
            fill
            sizes="(min-width: 1024px) 900px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background: "linear-gradient(0deg, rgba(0,0,0,0.6) 0%, transparent 50%)",
            }}
          />
          <span className="voice-label relative text-label text-on-accent">{t.home.shopReveal.outside}</span>
        </div>
      </ContainerScroll>
    </section>
  );
}
