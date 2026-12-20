import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#101D2D",
        }}
      >
        <svg width="120" height="120" viewBox="0 0 40 40" fill="none">
          <rect x="6" y="8" width="13" height="13" rx="2.5" fill="#2549E8" />
          <rect x="21" y="19" width="13" height="13" rx="2.5" fill="#BDEEDB" />
          <path
            d="M19 14.5h5.2c1.6 0 2.8 1.2 2.8 2.8V20"
            stroke="#F5F6F2"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M24.6 18.2 27 20.6l-2.4 2.4"
            stroke="#F5F6F2"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
