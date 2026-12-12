"use client";

import Link from "next/link";
import { useSaveError } from "@/lib/store";

export function SaveErrorBanner() {
  const err = useSaveError();
  if (!err) return null;
  return (
    <div role="alert" className="pt-safe border-b border-dashed border-rose bg-blush px-5 pb-3 text-[15px] leading-snug">
      {err}{" "}
      <Link href="/backup" className="font-semibold text-rose underline underline-offset-2">
        Back up
      </Link>
    </div>
  );
}
