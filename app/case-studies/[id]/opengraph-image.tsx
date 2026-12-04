import { ImageResponse } from "next/og";
import { builtWithInfo } from "@/lib/cms/caseStudyBuiltWith";
import { getCaseStudyBySlug } from "@/lib/cms/caseStudies";

export const alt = "DocLink Technologies case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Share card for a case study: navy like the hero, the client, the headline, the
 * figure that changed and what it runs on. Text only: no client logos or photos.
 */
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cs = await getCaseStudyBySlug(id);
  const info = cs ? builtWithInfo(cs.builtWith) : null;
  const stat = cs?.stats[0];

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
          <span>Case study{cs ? `: ${cs.client}` : ""}</span>
        </div>

        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 960 }}>
          {cs?.headline ?? "What we built, and what changed"}
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          {stat ? (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 72, fontWeight: 700 }}>{stat.number}</span>
              <span style={{ fontSize: 26, color: "#b9c6e0", maxWidth: 560 }}>{stat.label}</span>
            </div>
          ) : (
            <div style={{ display: "flex" }} />
          )}
          {info && (
            <span
              style={{
                display: "flex",
                fontSize: 26,
                padding: "12px 24px",
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              {info.chip}
            </span>
          )}
        </div>
      </div>
    ),
    size,
  );
}
