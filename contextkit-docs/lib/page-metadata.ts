import type { Metadata } from "next"
import { SITE_NAME } from "@/lib/site"

export const DEFAULT_OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "ContextKit: context engineering for AI coding tools",
}

interface PageMetadataInput {
  /** Page title without the "| ContextKit" suffix; the root layout template adds it. */
  title: string
  description: string
  /** Canonical path, e.g. "/docs/goal". Also used as og:url. */
  path: string
  type?: "website" | "article"
}

/**
 * Title, description, canonical, Open Graph, and Twitter fields for one route.
 * Without this, a page inherits the homepage's og:url, og:title, and
 * og:description from the root layout.
 */
export function pageMetadata({ title, description, path, type = "website" }: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: "@nolrm",
      images: [DEFAULT_OG_IMAGE.url],
    },
  }
}
