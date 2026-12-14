import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata: Metadata = pageMetadata({
  title: "Project Structure",
  description:
    "What ContextKit installs: AGENTS.md, CLAUDE.md, the .contextkit/ standards folder, config.yml, and the bridge files for each AI tool.",
  path: "/docs/project-structure",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
