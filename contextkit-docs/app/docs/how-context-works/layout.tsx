import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata: Metadata = pageMetadata({
  title: "How Context Engineering Works",
  description:
    "How ContextKit does context engineering: one canonical AGENTS.md, a short always-loaded index, and path-scoped standards that load only where they apply.",
  path: "/docs/how-context-works",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
