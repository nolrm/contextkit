import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata: Metadata = pageMetadata({
  title: "Monorepo Support",
  description:
    "Use ContextKit in a monorepo: per-package standards, path-scoped rules, and one AGENTS.md that AI coding tools read across workspaces.",
  path: "/docs/monorepo",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
