import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Upgrading to ContextKit 2.0",
  description:
    "Upgrade to ContextKit 2.0: AGENTS.md becomes canonical, squad and spec are replaced by /goal, and ck update migrates your project.",
  alternates: { canonical: "/docs/upgrade-2-0" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
