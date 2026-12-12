import { ImageResponse } from "next/og";

// Hand-placed cheetah spots for the icon, in fractions of the icon size: [x, y, w, h, rotation].
const SPOTS: [number, number, number, number, number][] = [
  [0.06, 0.08, 0.16, 0.12, -20],
  [0.7, 0.05, 0.14, 0.11, 15],
  [0.82, 0.32, 0.13, 0.12, 40],
  [0.03, 0.55, 0.13, 0.1, 10],
  [0.8, 0.7, 0.15, 0.12, -30],
  [0.12, 0.82, 0.12, 0.1, 25],
  [0.55, 0.86, 0.13, 0.1, -10],
];

let fontCache: Promise<ArrayBuffer | null> | null = null;

/** Fraunces italic for the "E". Fetched once at build; falls back to the default face if offline. */
function loadFont(): Promise<ArrayBuffer | null> {
  fontCache ??= (async () => {
    try {
      const css = await fetch(
        "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,144,600&text=E",
      ).then((r) => r.text());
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
 * The app icon: a rose "E" on petal pink with fawn rosettes.
 * Full-bleed square; iOS rounds the corners itself. `inset` shrinks the letter
 * for Android's maskable safe zone.
 */
export async function iconResponse(size: number, inset = 1): Promise<ImageResponse> {
  const font = await loadFont();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FADCE3",
          position: "relative",
        }}
      >
        {SPOTS.map(([x, y, w, h, r], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x * size,
              top: y * size,
              width: w * size,
              height: h * size,
              borderRadius: i % 2 ? "62% 38% 55% 45%" : "45% 58% 40% 60%",
              background: "#D9AE8C",
              // A heavy rim on two sides only, so each spot reads as a broken rosette.
              borderLeft: `${Math.max(2, size * 0.026)}px solid #7d5242`,
              borderTop: `${Math.max(1, size * 0.014)}px solid #7d5242`,
              transform: `rotate(${r}deg)`,
            }}
          />
        ))}
        <div
          style={{
            width: size * 0.62 * inset,
            height: size * 0.62 * inset,
            borderRadius: "50%",
            background: "#FFF4F6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#C94F72",
            fontSize: size * 0.46 * inset,
            fontFamily: font ? "Fraunces" : "serif",
            fontStyle: font ? "italic" : "normal",
            fontWeight: 600,
            lineHeight: 1,
            paddingBottom: size * 0.03 * inset,
          }}
        >
          E
        </div>
      </div>
    ),
    {
      width: size,
      height: size,
      fonts: font ? [{ name: "Fraunces", data: font, style: "italic", weight: 600 }] : undefined,
    },
  );
}
