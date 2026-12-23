import { ImageResponse } from "next/og";

export const alt = "Aman Kumar — full-stack development for ambitious web products.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F5F4EF", padding: 64, color: "#181818", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "2px solid #DEDDD6", paddingBottom: 28 }}>
        <div style={{ display: "flex", fontSize: 55, fontWeight: 700, letterSpacing: -4 }}>amnk<span style={{ color: "#2345CE" }}>.</span></div>
        <div style={{ fontSize: 23, color: "#595951" }}>Independent full-stack developer</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 29, color: "#2345CE" }}>Aman Kumar</div>
        <div style={{ fontWeight: 700, fontSize: 75, lineHeight: 1.05, letterSpacing: -3.8, maxWidth: 950 }}>Full-stack development for ambitious web products.</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "2px solid #DEDDD6", paddingTop: 24 }}>
        <div style={{ fontSize: 25, color: "#595951" }}>SaaS · Dashboards · Backend systems</div>
        <div style={{ fontSize: 25, color: "#2345CE" }}>Selected work: Riven / Sahay</div>
      </div>
    </div>,
    size,
  );
}
