import { ImageResponse } from "next/og"

// Default Open Graph image for every page except guides, which have their own.
// A plain route rather than app/opengraph-image.tsx: in Next 16.0 the root
// file-based image overrides the images set by child routes.
export const dynamic = "force-static"

const size = { width: 1200, height: 630 }

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0b0d12",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 40, color: "#38bdf8", fontWeight: 700 }}>ContextKit</div>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.15, marginTop: 24 }}>
          Context engineering for AI coding tools
        </div>
        <div style={{ fontSize: 30, color: "#a1a1aa", marginTop: 32 }}>
          One AGENTS.md · path-scoped standards · quality gates
        </div>
      </div>
    ),
    size,
  )
}
