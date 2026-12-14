import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata: Metadata = pageMetadata({
  title: "Quick Start",
  description:
    "Install ContextKit in 60 seconds: npm i -g @nolrm/contextkit, run contextkit install, then /ck setup to generate AGENTS.md standards from your codebase.",
  path: "/docs/quick-start",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
