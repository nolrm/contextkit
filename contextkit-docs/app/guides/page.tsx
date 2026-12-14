import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { GUIDES, type GuideTopic } from "@/lib/guides"
import { pageMetadata } from "@/lib/page-metadata"
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/structured-data"

export const metadata = pageMetadata({
  title: "Guides — AGENTS.md, CLAUDE.md, and AI Coding Rules",
  description:
    "Practical answers for working with AI coding agents: writing AGENTS.md, sharing rules across Claude Code, Cursor, and Copilot, path-scoped rules, and quality gates.",
  path: "/guides",
})

const TOPICS: GuideTopic[] = ["AGENTS.md", "Rules", "Workflow", "Quality Gates"]

export default function GuidesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        <h1 className="text-4xl font-bold tracking-tight">Guides</h1>
        <p className="mt-3 text-lg text-muted-foreground leading-relaxed">
          One question per page, answered first. Each guide shows how to do it by hand, then how ContextKit does it.
        </p>
        {TOPICS.map((topic) => {
          const guides = GUIDES.filter((g) => g.topic === topic)
          if (guides.length === 0) return null
          return (
            <section key={topic} className="mt-10">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">{topic}</h2>
              <ul className="space-y-5">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`} className="text-lg font-medium text-primary hover:underline">
                      {g.h1}
                    </Link>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{g.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdScript(
              breadcrumbJsonLd([
                { name: "Home", path: "" },
                { name: "Guides", path: "/guides" },
              ]),
            ),
          }}
        />
      </main>
      <Footer />
    </div>
  )
}
