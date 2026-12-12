"use client";

import { NoteList } from "@/components/Notes";

export default function GuidePage() {
  return <NoteList collection="guide" viewPath="/guide/view" kicker="Things she's told me" title="Her Guide" />;
}
