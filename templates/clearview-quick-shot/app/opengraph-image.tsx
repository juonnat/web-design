import { ImageResponse } from "next/og";

export const alt = "ClearView Pressure Washing — Curb appeal, restored.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAVY = "#1b3a4b";
const SPRAY = "#3fa9dc";
const WHITE = "#ffffff";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "80px",
          background: NAVY,
          color: WHITE,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 20,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: SPRAY,
            marginBottom: 28,
          }}
        >
          Allentown · Bethlehem · Easton · Emmaus · Whitehall
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 88,
            fontWeight: 800,
            letterSpacing: -1,
            lineHeight: 0.98,
            maxWidth: 1000,
          }}
        >
          Curb appeal, restored.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            fontWeight: 400,
            marginTop: 32,
            color: WHITE,
            opacity: 0.75,
            maxWidth: 900,
          }}
        >
          ClearView Pressure Washing
        </div>
      </div>
    ),
    { ...size }
  );
}
