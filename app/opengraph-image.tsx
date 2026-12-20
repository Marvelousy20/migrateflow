import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "MigrateFlow — Change your software. Keep your business moving.";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F5F6F2",
          color: "#101D2D",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#101D2D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
              <rect x="6" y="8" width="13" height="13" rx="2.5" fill="#2549E8" />
              <rect x="21" y="19" width="13" height="13" rx="2.5" fill="#BDEEDB" />
              <path
                d="M19 14.5h5.2c1.6 0 2.8 1.2 2.8 2.8V20"
                stroke="#F5F6F2"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 1 }}>MigrateFlow</div>
        </div>
        <div style={{ display: "flex", fontSize: 64, lineHeight: 1.05, maxWidth: 920 }}>
          Change your software. Keep your business moving.
        </div>
        <div style={{ display: "flex", color: "#607084", fontSize: 26 }}>
          AI-powered migration and integration
        </div>
      </div>
    ),
    size,
  );
}
