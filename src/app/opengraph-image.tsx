import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() { return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(125deg,#f1f8e9,#fff 60%,#dcedd5)", color: "#1a1a1a", fontFamily: "sans-serif" }}><div style={{ color: "#2e7d32", fontSize: 28, fontWeight: 700 }}>SANEJO AGRIBUSINESS</div><div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, marginTop: 35, maxWidth: 900 }}>Fresh from our greenhouses, all year round.</div><div style={{ fontSize: 25, color: "#606960", marginTop: 26 }}>Fresh produce grown with care in Musanze, Rwanda</div></div>, size); }
