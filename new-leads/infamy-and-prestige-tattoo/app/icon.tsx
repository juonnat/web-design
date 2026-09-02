import { ImageResponse } from "next/og";

// Branded favicon generated from the business name's initials ("Infamy &
// Prestige"). The static app/favicon.ico stays in place as a fallback;
// Next.js 16 surfaces this route as the primary icon automatically.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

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
          backgroundColor: "#0d0e10",
          color: "#e9eaec",
          fontSize: 15,
          fontWeight: 600,
          letterSpacing: "-0.02em",
          fontFamily: "sans-serif",
        }}
      >
        I&P
      </div>
    ),
    { ...size }
  );
}
