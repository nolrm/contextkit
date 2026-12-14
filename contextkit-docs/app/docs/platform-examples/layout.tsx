import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Platform Examples — Claude Code, Codex, Cursor, Copilot",
  description:
    "How ContextKit wires AGENTS.md into Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, OpenCode, Aider, Continue, and Windsurf.",
  alternates: { canonical: "/docs/platform-examples" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
