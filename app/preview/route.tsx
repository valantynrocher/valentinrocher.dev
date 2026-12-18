import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#faf9f6",
        color: "#20282c",
        width: "100%",
        height: "100%",
        padding: 80,
        fontSize: 46,
        borderBottom: "36px solid #ffad87",
      }}
    >
      Valentin Rocher
      <div style={{ display: "flex", fontSize: 132, marginTop: 100, letterSpacing: -8 }}>
        Product Builder<span style={{ color: "#f65bb5" }}>*</span>
      </div>
      <div style={{ display: "flex", background: "#f2e54d", padding: 10, fontSize: 34 }}>
        valentinrocher.dev
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
