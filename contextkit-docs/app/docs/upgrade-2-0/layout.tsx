import type React from "react"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata: Metadata = pageMetadata({
  title: "Upgrading to ContextKit 2.0",
  description:
    "Upgrade to ContextKit 2.0: AGENTS.md becomes canonical, squad and spec are replaced by /goal, and ck update migrates your project.",
  path: "/docs/upgrade-2-0",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
