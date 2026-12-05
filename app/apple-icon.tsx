import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#141414", color: "#f3f1ee", fontFamily: "Georgia, serif", fontSize: 120, position: "relative" }}>
        <span style={{ marginRight: 30, marginTop: -10 }}>j</span>
        <div style={{ position: "absolute", right: 42, bottom: 48, width: 34, height: 34, borderRadius: 17, background: "#f2a31b" }} />
      </div>
    ),
    size,
  );
}
