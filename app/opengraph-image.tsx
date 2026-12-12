import { ImageResponse } from "next/og"

export const alt = "SwypeJobs — swipe on jobs, match with employers, chat directly"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** Link-preview card for shared links (QA WEB-1). Also used for Twitter/X. */
export default function OpengraphImage() {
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
          background: "linear-gradient(135deg, #14102e 0%, #2a1f6b 60%, #5a48ff 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 56, fontWeight: 700, letterSpacing: -2 }}>
          swypejobs<span style={{ color: "#a99dff" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3, maxWidth: 960 }}>
            Swipe on jobs. Match with employers.
          </div>
          <div style={{ fontSize: 32, opacity: 0.8 }}>Chat directly. No cold emails. No ghosting.</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24, opacity: 0.75 }}>
          <span>Students</span>
          <span>·</span>
          <span>Employers</span>
          <span>·</span>
          <span>Career offices</span>
        </div>
      </div>
    ),
    size
  )
}
