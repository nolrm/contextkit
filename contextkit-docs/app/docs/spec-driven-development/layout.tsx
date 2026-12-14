import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata: Metadata = pageMetadata({
  title: "Spec-Driven Development with Markdown",
  description:
    "Spec-driven development without a heavy framework: write the Markdown spec before the code, keep it next to the code, and let AI coding tools read it through AGENTS.md.",
  path: "/docs/spec-driven-development",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
