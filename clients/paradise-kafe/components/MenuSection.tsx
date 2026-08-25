import type { MenuCategory } from "@/lib/business";
import { Reveal } from "@/components/Reveal";

export function MenuSection({ category }: { category: MenuCategory }) {
  return (
    <section id={category.id} className="border-t border-line py-12 first:border-t-0 first:pt-0 sm:py-16">
      <Reveal>
        <h2 className="voice-heading text-3xl text-ink sm:text-4xl">{category.name}</h2>
        <p className="voice-body mt-2 max-w-xl text-mute">{category.description}</p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {category.items.map((item) => (
            <div key={item.name} className="flex h-full flex-col gap-1.5 rounded-[24px] border border-line bg-surface p-5">
              <h3 className="voice-heading text-lg text-ink">{item.name}</h3>
              <p className="voice-body text-sm text-mute">{item.description}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
