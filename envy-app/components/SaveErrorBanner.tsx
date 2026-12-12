"use client";

import Link from "next/link";
import { useSaveError } from "@/lib/store";

export function SaveErrorBanner() {
  const err = useSaveError();
  if (!err) return null;
  return (
    <div role="alert" className="pt-safe raised border-t-2 border-rose px-5 pb-4 text-[15px] leading-snug">
      {err}{" "}
      <Link href="/backup" className="font-medium text-bone underline underline-offset-4">
        Back up
      </Link>
    </div>
  );
}
