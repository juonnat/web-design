import { ImageResponse } from "next/og";
import { businessModel } from "@/config/business-model";

// Route segment config for this generated image.
export const alt = `${businessModel.name} — ${businessModel.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Clean typographic OG card — no fabricated studio photography, matching
// this repo's placeholder-photo convention (see components/PlaceholderImage.tsx).
// Colors mirror the metallic gunmetal palette in app/globals.css.
// Best-effort "City, ST" pulled from the free-text address field, e.g.
// "22 N Mulberry St, Hagerstown, MD 21742" -> "Hagerstown, MD". Strips a
// trailing ZIP off the last part since a ZIP doesn't belong in a
// city/state eyebrow. Falls back to the full address string if it
// doesn't parse into the expected shape.
function locationLabel(address: string): string {
  const parts = address.split(",").map((p) => p.trim());
  if (parts.length < 2) return address;
  const [city, stateZip] = parts.slice(-2);
  const state = stateZip.replace(/\s*\d{5}(?:-\d{4})?$/, "").trim();
  return state ? `${city}, ${state}` : `${city}, ${stateZip}`;
}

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
          background: "#0d0e10",
          color: "#e9eaec",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 20,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#9a9fa8",
            marginBottom: 28,
          }}
        >
          {locationLabel(businessModel.address)}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            fontWeight: 500,
            letterSpacing: -1,
            lineHeight: 1.05,
            maxWidth: 1000,
          }}
        >
          {businessModel.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            fontWeight: 400,
            marginTop: 32,
            color: "#e9eaec",
            opacity: 0.75,
            maxWidth: 900,
          }}
        >
          {businessModel.tagline}
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
