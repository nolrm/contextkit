import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Monorepo Support",
  description:
    "Use ContextKit in a monorepo: per-package standards, path-scoped rules, and one AGENTS.md that AI coding tools read across workspaces.",
  alternates: { canonical: "/docs/monorepo" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
