"use client";

import { useRef, useState } from "react";
import { Download, RotateCcw, Upload } from "lucide-react";
import { Blank, OutlineButton, PageHeader, PrimaryButton } from "@/components/ui";
import { deliverFile } from "@/lib/files";
import { useNow } from "@/lib/hooks";
import { normalize, save, useData } from "@/lib/store";
import { seedData } from "@/lib/seed";
import { dateKey } from "@/lib/time";

export default function BackupPage() {
  const [data] = useData();
  const now = useNow();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);

  if (!data) return <Blank />;

  const exportJson = async () => {
    const name = `envy-backup-${dateKey(now)}.json`;
    try {
      const res = await deliverFile(name, "application/json", JSON.stringify(data, null, 2));
      if (res === "downloaded") setMsg(`Saved ${name}.`);
      if (res === "shared") setMsg("Backup shared. Keep it somewhere safe, like Files or iCloud Drive.");
    } catch {
      setMsg("Couldn't create the backup file. Try again.");
    }
  };

  const importJson = async (file: File) => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(await file.text());
    } catch {
      setMsg("That file isn't an Envy backup. Nothing was changed.");
      return;
    }
    if (typeof parsed !== "object" || parsed === null || (parsed as { version?: unknown }).version !== 1) {
      setMsg("That file isn't an Envy backup. Nothing was changed.");
      return;
    }
    if (!window.confirm("Replace everything in the app with this backup? What's here now will be overwritten.")) return;
    save(normalize(parsed));
    setMsg("Backup restored.");
  };

  const reset = () => {
    if (!window.confirm("Reset everything to the starting content? Your edits, additions and today's checkmarks will be erased. Export a backup first if you want to keep them.")) return;
    save(seedData());
    setMsg("Everything is back to the starting content.");
  };

  return (
    <main className="pb-safe">
      <PageHeader kicker="Keep it safe" title="Backup" />
      <div className="space-y-4 px-4">
        <p className="px-1 text-[18px] leading-relaxed">
          Everything lives on this phone only. Export a backup now and then, and before you switch phones or delete the
          app.
        </p>
        <PrimaryButton onClick={exportJson}>
          <Download size={22} /> Export backup
        </PrimaryButton>
        <OutlineButton onClick={() => fileRef.current?.click()}>
          <Upload size={20} /> Restore from a backup
        </OutlineButton>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (f) void importJson(f);
          }}
        />
        {msg && (
          <p role="status" className="rounded-[18px] bg-blush px-5 py-4 text-[17px]">
            {msg}
          </p>
        )}
        <div className="pt-10">
          <OutlineButton onClick={reset}>
            <RotateCcw size={20} /> Reset to starting content
          </OutlineButton>
        </div>
      </div>
    </main>
  );
}
