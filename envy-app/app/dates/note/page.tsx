"use client";

import { NoteView } from "@/components/Notes";

export default function DateNotePage() {
  return <NoteView collection="dateNotes" backHref="/dates" backLabel="Date Ideas" />;
}
