import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#070812",
          color: "#f4f5fb",
          padding: "60px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #1c2036",
            paddingBottom: 22,
            fontSize: 18,
            letterSpacing: 3,
            color: "#38bdf8",
          }}
        >
          <span>ELECTRICAL &amp; ELECTRONICS ENGINEERING · FUTA</span>
          <span style={{ color: "#8b92a9" }}>NIGERIA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 82,
              letterSpacing: -3,
              lineHeight: 1.04,
              fontWeight: 700,
              color: "#f4f5fb",
            }}
          >
            Barnabas Adejo
          </div>
          <div
            style={{
              fontSize: 30,
              marginTop: 22,
              color: "#c5cadc",
              lineHeight: 1.4,
            }}
          >
            Full-Stack Web · Embedded Systems · Machine Learning · Control
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #1c2036",
            paddingTop: 22,
            fontSize: 18,
            color: "#8b92a9",
          }}
        >
          <span>BARNABAS ADEJO / PORTFOLIO</span>
          <span style={{ color: "#f4f5fb" }}>b-a-r-n-s.vercel.app</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
