import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? "Used Construction Machinery";
  const brand = searchParams.get("brand") ?? "";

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
        {/* Accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            background: "#F59E0B",
          }}
        />

        {/* Brand name badge */}
        {brand && (
          <div
            style={{
              display: "flex",
              background: "rgba(245,158,11,0.15)",
              border: "1px solid rgba(245,158,11,0.4)",
              borderRadius: "8px",
              padding: "8px 16px",
              marginBottom: "16px",
              width: "fit-content",
            }}
          >
            <span style={{ color: "#F59E0B", fontSize: "18px", fontWeight: 700, letterSpacing: "0.1em" }}>
              {brand.toUpperCase()}
            </span>
          </div>
        )}

        {/* Product title */}
        <h1
          style={{
            color: "white",
            fontSize: title.length > 40 ? "44px" : "56px",
            fontWeight: 800,
            lineHeight: 1.1,
            margin: 0,
            marginBottom: "24px",
          }}
        >
          {title}
        </h1>

        {/* Footer row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ color: "#F59E0B", fontSize: "28px", fontWeight: 900, letterSpacing: "-0.02em" }}>
              KENKI
            </span>
            <span style={{ color: "white", fontSize: "28px", fontWeight: 900, letterSpacing: "-0.02em" }}>
              {" "}TRADER
            </span>
          </div>
          <span style={{ color: "#64748b", fontSize: "16px" }}>kenkitrader.com</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
