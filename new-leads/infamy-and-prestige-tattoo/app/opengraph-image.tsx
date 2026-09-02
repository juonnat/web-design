import { ImageResponse } from "next/og";
import { businessModel } from "@/config/business-model";

// Static generated OG card — no external assets, no network fetch. Uses
// the site's actual metallic-palette tokens (see app/globals.css):
// --color-walnut-shadow #0d0e10 and --color-warm-cream #e9eaec.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          backgroundColor: "#0d0e10",
          padding: "96px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#9a9fa8",
            marginBottom: 28,
          }}
        >
          Passaic, NJ
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 600,
            letterSpacing: "0.01em",
            textTransform: "uppercase",
            color: "#e9eaec",
            lineHeight: 1.05,
            maxWidth: 980,
          }}
        >
          {businessModel.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            fontWeight: 400,
            color: "#e9eaec",
            opacity: 0.72,
            marginTop: 36,
            maxWidth: 820,
          }}
        >
          {businessModel.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
