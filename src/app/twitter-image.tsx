import { ImageResponse } from "next/og";
import { WORDMARK_SVG } from "@/components/site/wordmark-svg";

// The picture shown when the site is shared (X, WhatsApp, Telegram, LinkedIn…)
export const alt = "Brains — the ai that lives next to your cursor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const wordmark = `data:image/svg+xml;base64,${Buffer.from(WORDMARK_SVG).toString("base64")}`;
  const chips = ["talk to your screen", "2D whiteboard", "3D models", "fill documents", "solve exams"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#FFFFFF",
          backgroundImage: "radial-gradient(circle, #E3E5EA 1.5px, transparent 1.5px)",
          backgroundSize: "36px 36px",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={wordmark} width={560} height={164} alt="" />
        <div style={{ marginTop: 34, fontSize: 54, fontWeight: 800, color: "#111114", letterSpacing: -1.5 }}>
          the ai that lives next to your cursor
        </div>
        <div style={{ marginTop: 34, display: "flex", gap: 14 }}>
          {chips.map((c, i) => (
            <div
              key={c}
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                fontSize: 24,
                fontWeight: 700,
                color: i === 2 ? "#FFFFFF" : "#111114",
                background: i === 2 ? "#3380FF" : "#F2F3F6",
              }}
            >
              {c}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 30, fontSize: 24, color: "#6B7280" }}>free for Mac and Windows · by Brains Balance</div>
      </div>
    ),
    size
  );
}
