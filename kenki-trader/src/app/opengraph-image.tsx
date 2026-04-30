import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Kenki Trader — Used Construction Machinery Export from Japan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #0A1628 0%, #0d2040 60%, #1a3a5c 100%)",
          padding: "60px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "6px", background: "#F59E0B" }} />

        <div
          style={{
            display: "flex",
            background: "rgba(245,158,11,0.15)",
            border: "1px solid rgba(245,158,11,0.4)",
            borderRadius: "8px",
            padding: "8px 16px",
            marginBottom: "20px",
            width: "fit-content",
          }}
        >
          <span style={{ color: "#F59E0B", fontSize: "16px", fontWeight: 700, letterSpacing: "0.1em" }}>
            JAPAN EXPORT SPECIALISTS · 10+ YEARS EXPERIENCE
          </span>
        </div>

        <h1 style={{ color: "white", fontSize: "62px", fontWeight: 800, lineHeight: 1.1, margin: 0, marginBottom: "16px" }}>
          Used Construction Machinery from Japan
        </h1>

        <p style={{ color: "#94a3b8", fontSize: "22px", margin: 0, marginBottom: "40px" }}>
          Excavators · Wheel Loaders · Bulldozers · Cranes · Generators
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "4px" }}>
            <span style={{ color: "#F59E0B", fontSize: "32px", fontWeight: 900 }}>KENKI</span>
            <span style={{ color: "white", fontSize: "32px", fontWeight: 900 }}> TRADER</span>
          </div>
          <span style={{ color: "#64748b", fontSize: "18px" }}>kenkitrader.com</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
