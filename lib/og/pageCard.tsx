import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Navy share card for a company page, matching the case-study cards: text only, no logos or photos */
export function pageCard({ kicker, headline, footer }: { kicker: string; headline: string; footer: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#ffffff",
          backgroundColor: "#0a1a3f",
          backgroundImage: "linear-gradient(135deg, #0a1a3f 0%, #1e3a8a 60%, #1d4ed8 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#b9c6e0" }}>
          <span style={{ fontWeight: 700, color: "#ffffff" }}>DocLink</span>
          <span>{kicker}</span>
        </div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 980 }}>
          {headline}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#b9c6e0" }}>{footer}</div>
      </div>
    ),
    ogSize,
  );
}
