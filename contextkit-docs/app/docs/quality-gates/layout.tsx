import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Git Hooks & Quality Gates",
  description:
    "Pre-push and commit-msg quality gates that check AI-written code before it leaves your machine — lint, types, and tests by project type.",
  alternates: { canonical: "/docs/quality-gates" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
