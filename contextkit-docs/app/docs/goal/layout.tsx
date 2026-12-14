import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "/goal — Spec-Driven Long Tasks",
  description:
    "Run long AI coding tasks from a one-page Markdown goal spec: human-owned outcomes, checks, a change log, and an independent review per milestone.",
  alternates: { canonical: "/docs/goal" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
