import { ImageResponse } from "next/og";
import { getTextureBySlug } from "@/lib/textures";

export const alt = "Sharp Boys Playbook — Field notes on modern work in Kenya";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OgImage() {
  const texture = getTextureBySlug("lake-magadi");
  const accentBg = texture?.averageColor || "#AEA89D";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#F6EEE2",
          color: "#17211B",
          padding: 0,
        }}
      >
        <div
          style={{
            width: 340,
            height: "100%",
            backgroundColor: accentBg,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: 36,
            color: "#F6EEE2",
          }}
        >
          <div style={{ fontSize: 18, opacity: 0.9 }}>
            {texture?.title || "Lake Magadi"}
          </div>
          <div style={{ fontSize: 14, opacity: 0.75, marginTop: 4 }}>
            Nairobi, Kenya
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 36,
                height: 36,
                backgroundColor: "#B3301F",
                color: "#F6EEE2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 600,
              }}
            >
              s.
            </div>
            <div style={{ fontSize: 22, fontWeight: 500 }}>
              Sharp Boys Playbook
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                fontSize: 64,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
              }}
            >
              sharp boys
            </div>
            <div
              style={{
                fontSize: 26,
                lineHeight: 1.4,
                color: "#5E645B",
              }}
            >
              A written record of what actually works in AI, remote work, and
              automation for Kenyans.
            </div>
          </div>

          <div
            style={{
              fontSize: 18,
              color: "#5E645B",
              borderTop: "1px solid #DCD0BC",
              paddingTop: 20,
            }}
          >
            Tried, dated, and kept here for anyone to read.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
