"use client";

import { NoteList } from "@/components/Notes";

export default function SituationsPage() {
  return <NoteList collection="situations" viewPath="/situations/view" kicker="Tap what's happening" title="Situations" />;
}
