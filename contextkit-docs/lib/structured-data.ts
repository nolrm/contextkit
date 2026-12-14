import { AUTHOR, GITHUB_URL, NPM_URL, SITE_NAME, SITE_URL, VERSION } from "@/lib/site"

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
  }
}

export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#app`,
    name: SITE_NAME,
    description:
      "Context engineering for AI coding tools: one canonical AGENTS.md, Markdown standards that load only where they apply, spec-driven goals, quality-gate git hooks, and five small skills.",
    url: SITE_URL,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "macOS, Linux, Windows",
    softwareVersion: VERSION,
    downloadUrl: NPM_URL,
    sameAs: [GITHUB_URL, NPM_URL],
    featureList: [
      "One canonical AGENTS.md, imported or mirrored by CLAUDE.md, GEMINI.md, Copilot, Cursor, and Windsurf files",
      "Path-scoped standards rendered as Claude Code rules, Cursor .mdc rules, and Copilot instructions",
      "Pre-push and commit-msg quality gates for Node.js, Python, Rust, Go, PHP, Ruby, Java, Kotlin, Swift, and .NET",
      "Skills: /ck, /doc, /learn, /goal, /headline",
    ],
    author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  }
}

export function techArticleJsonLd(article: {
  slug: string
  h1: string
  description: string
  published: string
  updated: string
}) {
  const url = `${SITE_URL}/guides/${article.slug}`
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: article.h1,
    description: article.description,
    url,
    mainEntityOfPage: url,
    datePublished: article.published,
    dateModified: article.updated,
    author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
    publisher: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#app` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  }
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

/** Serialises JSON-LD for a <script> tag; escapes "<" so content can't close the tag. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
