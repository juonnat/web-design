import { ImageResponse } from "next/og";

// Branded favicon replacement for the stock Next.js default icon. Simple
// monogram in the site's metallic palette (see app/globals.css) — "TLS" for
// Tattoo Love Shack. Next.js serves this at /icon and prefers it over
// app/favicon.ico in modern browsers, which still fall back to favicon.ico.
// Three-letter monogram uses a smaller fontSize than a two-letter one so
// it doesn't overflow the 32px frame.

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

const WALNUT_SHADOW = "#0d0e10";
const WARM_CREAM = "#e9eaec";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: WALNUT_SHADOW,
          color: WARM_CREAM,
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: 0.2,
          textTransform: "uppercase",
        }}
      >
        TLS
      </div>
    ),
    { ...size }
  );
}
