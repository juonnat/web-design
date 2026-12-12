"use client";

import { NoteView } from "@/components/Notes";

export default function SituationViewPage() {
  return <NoteView collection="situations" backHref="/situations" backLabel="Situations" />;
}
