import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata: Metadata = pageMetadata({
  title: "Enterprise Features",
  description:
    "Team-wide AI context with ContextKit: shared AGENTS.md standards, quality gates, and consistent conventions across every AI coding tool.",
  path: "/docs/enterprise-features",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
