"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, Plus } from "lucide-react";
import { Blank, OutlineButton, PageHeader } from "@/components/ui";
import { useData } from "@/lib/store";
import { uid } from "@/lib/uid";

export default function SituationsPage() {
  const [data, update] = useData();
  const router = useRouter();
  if (!data) return <Blank />;

  const addNew = () => {
    const id = uid();
    update((d) => ({
      ...d,
      situations: [...d.situations, { id, title: "", subtitle: "", steps: [] }],
    }));
    router.push(`/situations/view?id=${encodeURIComponent(id)}&edit=1`);
  };

  return (
    <main className="pb-safe">
      <PageHeader kicker="Tap what's happening" title="Situations" />
      <div className="space-y-3 px-4">
        {data.situations.map((s) => (
          <Link
            key={s.id}
            href={`/situations/view?id=${encodeURIComponent(s.id)}`}
            className="press flex min-h-24 items-center gap-3 rounded-[24px] bg-blush px-5 py-4"
          >
            <span className="flex-1">
              <span className="block font-display text-[23px] leading-[1.1] font-semibold">
                {s.title || "Untitled situation"}
              </span>
              {s.subtitle && <span className="mt-1 block text-[16px] leading-snug text-cocoa/75">{s.subtitle}</span>}
            </span>
            <ChevronRight size={24} className="shrink-0 text-cocoa/75" aria-hidden />
          </Link>
        ))}
        <OutlineButton onClick={addNew} className="mt-2">
          <Plus size={22} /> Add a situation
        </OutlineButton>
      </div>
    </main>
  );
}
