import { ImageResponse } from "next/og";

export const alt = "Abhinav Maurya, AI Lead building LLM agents and Document AI in production";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          backgroundColor: "#14120e",
          color: "#f6f1e7",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, color: "#e4b15a", letterSpacing: 1 }}>
          Open to remote roles · Notice ends 30 Dec 2026
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -1.5 }}>Abhinav Maurya</div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 36, lineHeight: 1.25, color: "#e7e0d4", maxWidth: 980 }}>
            AI Lead building LLM agents and Document AI in production
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#b7ae9f" }}>
          Qualtech Edge · Noida · abhinavmaurya.vercel.app
        </div>
      </div>
    ),
    { ...size },
  );
}
