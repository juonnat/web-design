"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { NoteList } from "@/components/Notes";

export default function SituationsPage() {
  return (
    <NoteList
      collection="situations"
      viewPath="/situations/view"
      kicker="Tap what's happening"
      title="Situations"
      intro={
        <div className="mb-3 px-4">
          <Link href="/overwhelmed" className="press raised-hi flex items-center gap-4 rounded-[24px] px-5 py-5">
            <span className="min-w-0 flex-1">
              <span className="label">Before I say something wrong</span>
              <span className="mt-2 block font-display text-[28px] leading-none">I'm overwhelmed</span>
              <span className="mt-2 block text-[15px] text-fog">My Go-To and scripts, ready to copy</span>
            </span>
            <ChevronRight size={20} strokeWidth={1.75} className="shrink-0 text-fog" aria-hidden />
          </Link>
          <p className="label mt-10 px-1">Everything else</p>
        </div>
      }
    />
  );
}
