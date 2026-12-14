import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata: Metadata = pageMetadata({
  title: "Slash Commands — /ck, /doc, /learn, /goal, /headline",
  description:
    "The five ContextKit skills for Claude Code, Codex, and Cursor: set up and tidy context, update docs, turn corrections into rules, and run spec-driven goals.",
  path: "/docs/slash-commands",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
