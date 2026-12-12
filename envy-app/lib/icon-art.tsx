import { ImageResponse } from "next/og";

let fontCache: Promise<ArrayBuffer | null> | null = null;

/** Instrument Serif for the "E". Fetched once at build; falls back to the default face if offline. */
function loadFont(): Promise<ArrayBuffer | null> {
  fontCache ??= (async () => {
    try {
      const css = await fetch("https://fonts.googleapis.com/css2?family=Instrument+Serif&text=E").then((r) => r.text());
      const url = /src: url\((.+?)\) format\('(opentype|truetype)'\)/.exec(css)?.[1];
      if (!url) return null;
      return await fetch(url).then((r) => r.arrayBuffer());
    } catch {
      return null;
    }
  })();
  return fontCache;
}

/**
 * The app icon: a Bone serif "E" on Ink, inside a thin rose ring, like a watch dial.
 * Full-bleed square; iOS rounds the corners itself. `inset` shrinks the mark
 * for Android's maskable safe zone.
 */
export async function iconResponse(size: number, inset = 1): Promise<ImageResponse> {
  const font = await loadFont();
  const ring = size * 0.64 * inset;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #16203A 0%, #0E1626 100%)",
        }}
      >
        <div
          style={{
            width: ring,
            height: ring,
            borderRadius: "50%",
            border: `${Math.max(1.5, size * 0.012)}px solid #B8365F`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#F2EDE4",
            fontSize: size * 0.44 * inset,
            fontFamily: font ? "Instrument Serif" : "serif",
            lineHeight: 1,
            paddingBottom: size * 0.02 * inset,
          }}
        >
          E
        </div>
      </div>
    ),
    {
      width: size,
      height: size,
      fonts: font ? [{ name: "Instrument Serif", data: font, style: "normal", weight: 400 }] : undefined,
    },
  );
}
