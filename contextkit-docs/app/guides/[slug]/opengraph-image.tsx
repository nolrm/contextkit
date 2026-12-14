import { ImageResponse } from "next/og"
import { GUIDES, getGuide } from "@/lib/guides"

export const alt = "ContextKit guide"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }))
}

export default async function GuideOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getGuide((await params).slug)
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0b0d12",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, color: "#38bdf8", fontWeight: 700 }}>{`ContextKit Guides · ${guide?.topic ?? ""}`}</div>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.15 }}>{guide?.h1 ?? "ContextKit"}</div>
        <div style={{ fontSize: 26, color: "#a1a1aa" }}>contextkit-docs.vercel.app</div>
      </div>
    ),
    size,
  )
}
