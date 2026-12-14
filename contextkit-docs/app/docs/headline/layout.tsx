import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "/headline — Short, Result-First AI Replies",
  description:
    "An always-on response style for AI coding agents: lead with the result, no narration, plain sentences. Added to AGENTS.md by ContextKit.",
  alternates: { canonical: "/docs/headline" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
