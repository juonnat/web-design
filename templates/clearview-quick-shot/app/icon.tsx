import { ImageResponse } from "next/og";

// Favicon: a simple water-droplet mark in Spray Blue on Navy, matching the
// brief's logo direction ("simple wordmark + a water-droplet or spray-arc
// mark, no gimmicks").

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

const NAVY = "#1b3a4b";
const SPRAY = "#3fa9dc";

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
          background: NAVY,
        }}
      >
        <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
          <path
            d="M8 0C8 0 0 10.5 0 14.5C0 18.5 3.5 20 8 20C12.5 20 16 18.5 16 14.5C16 10.5 8 0 8 0Z"
            fill={SPRAY}
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
