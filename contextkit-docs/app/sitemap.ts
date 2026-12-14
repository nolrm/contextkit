import type { MetadataRoute } from "next"
import { GUIDES } from "@/lib/guides"
import { SITE_URL } from "@/lib/site"

// Docs pages carry no lastModified: a build-time date would claim every page
// changed on every deploy. Guides use their real `updated` date.
const docsPaths = [
  "",
  "/docs",
  "/docs/quick-start",
  "/docs/upgrade-2-0",
  "/docs/platform-examples",
  "/docs/project-structure",
  "/docs/how-context-works",
  "/docs/spec-driven-development",
  "/docs/commands",
  "/docs/slash-commands",
  "/docs/goal",
  "/docs/headline",
  "/docs/quality-gates",
  "/docs/monorepo",
  "/docs/enterprise-features",
  "/docs/troubleshooting",
]

export default function sitemap(): MetadataRoute.Sitemap {
  const latestGuide = GUIDES.map((g) => g.updated).sort().at(-1)
  return [
    ...docsPaths.map((path) => ({ url: `${SITE_URL}${path}` })),
    { url: `${SITE_URL}/guides`, lastModified: latestGuide },
    ...GUIDES.map((g) => ({ url: `${SITE_URL}/guides/${g.slug}`, lastModified: g.updated })),
  ]
}
