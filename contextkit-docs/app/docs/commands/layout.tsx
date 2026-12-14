import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata: Metadata = pageMetadata({
  title: "CLI Commands Reference",
  description:
    "Every ContextKit CLI command — install, update, check, note — for managing AGENTS.md and AI context across Claude Code, Codex, Cursor, and Copilot.",
  path: "/docs/commands",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
