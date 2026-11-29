import { ImageResponse } from "next/og";
import { fetchInsight } from "@/lib/data";
import { getTextureBySlug } from "@/lib/textures";
import { formatDisplayDate } from "@/lib/site";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function InsightOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = await fetchInsight(slug);
  const textureSlug =
    insight?.textureOverride || insight?.topic.textureSlug || "lake-magadi";
  const texture = getTextureBySlug(textureSlug);

  const labelText = `Sharp Boys Playbook · ${insight?.topic.title || "Insights"}`;
  const titleText = insight?.title || "Sharp Boys Playbook";
  const checkedText = insight
    ? `Checked ${formatDisplayDate(insight.lastChecked)}`
    : "Nairobi, Kenya";
  const readTimeText = insight ? `${insight.readingTime} min read` : "Playbook";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#F6EEE2",
          color: "#17211B",
        }}
      >
        <div
          style={{
            width: 300,
            height: "100%",
            backgroundColor: texture?.averageColor || "#AEA89D",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: 32,
            color: "#F6EEE2",
          }}
        >
          <div style={{ display: "flex", fontSize: 18 }}>
            {texture?.title || "Lake Magadi"}
          </div>
          <div style={{ display: "flex", fontSize: 14, opacity: 0.8, marginTop: 4 }}>
            {insight?.topic.title || "Sharp Boys Playbook"}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 60px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 32,
                height: 32,
                backgroundColor: "#B3301F",
                color: "#F6EEE2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              s.
            </div>
            <div style={{ display: "flex", fontSize: 20, color: "#5E645B" }}>
              {labelText}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 48,
              lineHeight: 1.15,
              letterSpacing: "-0.01em",
            }}
          >
            {titleText}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid #DCD0BC",
              paddingTop: 20,
              fontSize: 18,
              color: "#5E645B",
            }}
          >
            <div style={{ display: "flex" }}>{checkedText}</div>
            <div style={{ display: "flex" }}>{readTimeText}</div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
