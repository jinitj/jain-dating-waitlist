import { ImageResponse } from "next/og";

export const alt = "jain.dating · The invite-only Jain dating app";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#141414", color: "#f3f1ee", padding: 80, fontFamily: "Georgia, serif" }}>
        <div style={{ display: "flex", fontSize: 44 }}>
          jain<span style={{ color: "#f2a31b" }}>.</span>dating
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, lineHeight: 1 }}>Love, pre-approved.</div>
          <div style={{ fontSize: 40, color: "#bdb9b2", marginTop: 28 }}>The invite-only dating app for Jain singles, 18 to 35.</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: "#f2a31b" }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#f2a31b" }} />
          Verified · Hand-reviewed · By invitation only
        </div>
      </div>
    ),
    size,
  );
}
