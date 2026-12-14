import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata: Metadata = pageMetadata({
  title: "/goal — Spec-Driven Long Tasks",
  description:
    "Run long AI coding tasks from a one-page Markdown goal spec: human-owned outcomes, checks, a change log, and an independent review per milestone.",
  path: "/docs/goal",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
