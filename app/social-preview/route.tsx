import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#070812", color: "#f4f5fb", padding: "64px 76px", fontFamily: "sans-serif", backgroundImage: "radial-gradient(ellipse at 95% 10%, #29204d 0%, #070812 65%)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #36354c", paddingBottom: 22, fontSize: 22, color: "#a99af7" }}>
          <span>PORTFOLIO / NIGERIA</span><span>BA.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 86, letterSpacing: -4, lineHeight: 1.05, fontWeight: 700 }}>Barnabas Adejo</div>
          <div style={{ fontSize: 34, marginTop: 24, color: "#c6cad9" }}>Engineering · Software · Machine Learning</div>
          <div style={{ fontSize: 24, marginTop: 18, color: "#9298ad" }}>Electrical and Electronics Engineering / FUTA</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #36354c", paddingTop: 22, fontSize: 20, color: "#9298ad" }}>
          <span>LEARN. BUILD. IMPROVE.</span><span>b-a-r-n-s.vercel.app</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
