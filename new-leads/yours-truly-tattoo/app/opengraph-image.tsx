import { ImageResponse } from "next/og";
import { businessModel } from "@/config/business-model";

// Generated OG image — wordmark + tagline only, on the site's real metallic
// palette (app/globals.css). Deliberately text-only: this site has no real
// studio photography (only labeled placeholders), and a placeholder must
// never be presented as real photography, including as a share-card image.

export const alt = `${businessModel.name} — ${businessModel.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Metallic palette tokens, copied from app/globals.css (ImageResponse can't
// read CSS custom properties, so these must be literal here).
const WALNUT_SHADOW = "#0d0e10";
const WARM_CREAM = "#e9eaec";
const DRIFTWOOD = "#6b6f76";
const CORK_BORDER = "#3a3d42";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          background: WALNUT_SHADOW,
          border: `1px solid ${CORK_BORDER}`,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: DRIFTWOOD,
            fontWeight: 500,
          }}
        >
          Hagerstown, MD
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 72,
            lineHeight: 1.05,
            letterSpacing: 1,
            textTransform: "uppercase",
            color: WARM_CREAM,
            fontWeight: 600,
            maxWidth: 980,
          }}
        >
          {businessModel.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 32,
            lineHeight: 1.3,
            color: DRIFTWOOD,
            fontWeight: 400,
            maxWidth: 780,
          }}
        >
          {businessModel.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
