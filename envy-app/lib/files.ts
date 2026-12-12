"use client";

/**
 * Hand a file to the user. On iPhone the share sheet is the dependable route
 * (Save to Files, AirDrop, Messages); elsewhere a plain download works.
 * Returns "shared", "downloaded" or "cancelled".
 */
export async function deliverFile(name: string, type: string, text: string): Promise<"shared" | "downloaded" | "cancelled"> {
  const file = new File([text], name, { type });
  try {
    if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: name });
      return "shared";
    }
  } catch (e) {
    if (e instanceof DOMException && e.name === "AbortError") return "cancelled";
    // Any other share failure: fall back to a download below.
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return "downloaded";
}

export function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
