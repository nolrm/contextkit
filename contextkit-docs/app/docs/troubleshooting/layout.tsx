import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata: Metadata = pageMetadata({
  title: "Troubleshooting",
  description:
    "Fix common ContextKit issues: AGENTS.md not loading, stale context, hooks not running, and integration problems in Claude Code, Codex, and Cursor.",
  path: "/docs/troubleshooting",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
