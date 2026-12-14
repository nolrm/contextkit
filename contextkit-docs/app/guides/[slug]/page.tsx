import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { InstallCommand } from "@/components/install-command"
import { GUIDES, formatDate, getGuide, getGuideHtml } from "@/lib/guides"
import { AUTHOR } from "@/lib/site"
import { breadcrumbJsonLd, jsonLdScript, techArticleJsonLd } from "@/lib/structured-data"

export const dynamicParams = false

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const guide = getGuide((await params).slug)
  if (!guide) return {}
  const path = `/guides/${guide.slug}`
  const title = `${guide.title} | ContextKit`
  // Points at this route's opengraph-image.tsx explicitly; Next 16.0 otherwise
  // links the root /opengraph-image instead.
  const image = { url: `${path}/opengraph-image`, width: 1200, height: 630, alt: guide.h1 }
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: guide.description,
      url: path,
      siteName: "ContextKit",
      type: "article",
      publishedTime: guide.published,
      modifiedTime: guide.updated,
      authors: [AUTHOR.name],
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description: guide.description, creator: "@nolrm", images: [image.url] },
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getGuide((await params).slug)
  if (!guide) notFound()

  const related = guide.related.map(getGuide).filter((g) => g !== undefined)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        <article className="guide-prose">
          <nav aria-label="Breadcrumb" className="not-prose flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
            <Link href="/guides" className="hover:text-foreground">Guides</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span>{guide.topic}</span>
          </nav>
          <h1>{guide.h1}</h1>
          <p className="guide-byline">
            By <a href={AUTHOR.url}>{AUTHOR.name}</a> · Last updated{" "}
            <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
          </p>
          <div dangerouslySetInnerHTML={{ __html: getGuideHtml(guide.slug) }} />

          <h2>Try ContextKit</h2>
          <p>
            ContextKit is free and open source (MIT). It writes plain Markdown files into your repo, so nothing is
            locked in. Install it, then run <code>/ck setup</code> in your AI tool. Read the{" "}
            <Link href={guide.docs.href}>{guide.docs.label}</Link> docs for details.
          </p>
          <div className="not-prose my-4">
            <InstallCommand />
          </div>

          {related.length > 0 && (
            <>
              <h2>Related guides</h2>
              <ul>
                {related.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`}>{g.h1}</Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(techArticleJsonLd(guide)) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdScript(
              breadcrumbJsonLd([
                { name: "Home", path: "" },
                { name: "Guides", path: "/guides" },
                { name: guide.h1, path: `/guides/${guide.slug}` },
              ]),
            ),
          }}
        />
      </main>
      <Footer />
    </div>
  )
}
