"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { NoteList } from "@/components/Notes";
import { useData } from "@/lib/store";

export default function GuidePage() {
  return (
    <NoteList
      collection="guide"
      viewPath="/guide/view"
      kicker="Things she's told me"
      title="Her Guide"
      intro={<AnswersLink />}
    />
  );
}

function AnswersLink() {
  const [data] = useData();
  const n = data?.answers.length ?? 0;
  return (
    <div className="mb-3 px-4">
      <Link href="/guide/answers" className="press raised-hi flex items-center gap-4 rounded-[24px] px-5 py-5">
        <span className="min-w-0 flex-1">
          <span className="label">In her words</span>
          <span className="mt-2 block font-display text-[28px] leading-none">Her Answers</span>
          <span className="mt-2 block text-[15px] text-fog">
            {n === 1 ? "1 question" : `${n} questions`}, answered word for word
          </span>
        </span>
        <ChevronRight size={20} strokeWidth={1.75} className="shrink-0 text-fog" aria-hidden />
      </Link>
      <p className="label mt-10 px-1">My notes</p>
    </div>
  );
}
