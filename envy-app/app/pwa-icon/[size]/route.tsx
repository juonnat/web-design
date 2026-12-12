import { iconResponse } from "@/lib/icon-art";

export const dynamic = "force-static";

const SIZES: Record<string, [number, number]> = {
  "192": [192, 1],
  "512": [512, 1],
  // Android crops maskable icons to a circle; keep the letter inside the safe zone.
  "maskable-512": [512, 0.8],
};

export function generateStaticParams() {
  return Object.keys(SIZES).map((size) => ({ size }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ size: string }> }) {
  const { size } = await params;
  const spec = SIZES[size];
  if (!spec) return new Response("Not found", { status: 404 });
  return iconResponse(spec[0], spec[1]);
}
