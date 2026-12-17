import { ImageResponse } from "next/og";

export const alt = "Jamil Malik · Full Stack Engineer & Voice AI Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "radial-gradient(circle at 78% 30%, rgba(251,133,0,0.45), transparent 45%), radial-gradient(circle at 20% 85%, rgba(33,158,188,0.6), transparent 45%), #011823",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#8ecae6" }}>
          PORTFOLIO · 2026
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>Jamil Malik</div>
          <div style={{ fontSize: 40, marginTop: 24, color: "#cfe6f0" }}>
            Full Stack Engineer · React Native · Voice AI & VoIP
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#ffb703" }}>
          MERN · MEAN · Next.js · POS Suites · AI Voice Bots
        </div>
      </div>
    ),
    size,
  );
}
