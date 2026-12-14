import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Quick Start",
  description:
    "Install ContextKit in 60 seconds: npm i -g @nolrm/contextkit, run contextkit install, then /ck setup to generate AGENTS.md standards from your codebase.",
  alternates: { canonical: "/docs/quick-start" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
