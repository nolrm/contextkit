import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Troubleshooting",
  description:
    "Fix common ContextKit issues: AGENTS.md not loading, stale context, hooks not running, and integration problems in Claude Code, Codex, and Cursor.",
  alternates: { canonical: "/docs/troubleshooting" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
