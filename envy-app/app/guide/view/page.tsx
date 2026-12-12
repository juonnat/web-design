"use client";

import { NoteView } from "@/components/Notes";

export default function GuideViewPage() {
  return <NoteView collection="guide" backHref="/guide" backLabel="Her Guide" />;
}
