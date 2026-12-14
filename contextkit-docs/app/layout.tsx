import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL('https://contextkit-docs.vercel.app'),
  title: {
    default: "ContextKit — Context Engineering & AGENTS.md for AI Coding Tools",
    template: "%s | ContextKit",
  },
  description:
    "Context engineering for AI coding tools: one canonical AGENTS.md, Markdown standards that load only where they apply, spec-driven goals, quality-gate git hooks, and five small skills. Claude-first; works with Codex, Cursor, Copilot, Gemini, OpenCode, Aider, Continue, and Windsurf.",
  generator: "next.js",
  keywords: [
    "context engineering",
    "AGENTS.md",
    "spec-driven development",
    "Markdown specs",
    "AI coding tools",
    "AI coding agents",
    "Claude Code",
    "Codex",
    "Cursor",
    "GitHub Copilot",
    "CLAUDE.md",
    "Spec Kit alternative",
    "developer tools",
  ],
  authors: [{ name: "Marlon Maniti", url: "https://github.com/nolrm" }],
  creator: "Marlon Maniti",
  publisher: "ContextKit",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "ContextKit",
    title: "ContextKit — Context Engineering & AGENTS.md for AI Coding Tools",
    description: "Give your AI coding tools the right project context: one canonical AGENTS.md, a short always-loaded index, path-scoped topic standards, quality-gate hooks, and five small skills.",
    images: [
      {
        url: "/contextkit-logo.svg",
        width: 1200,
        height: 630,
        alt: "ContextKit Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ContextKit — Context Engineering & AGENTS.md for AI Coding Tools",
    description: "One canonical AGENTS.md, path-scoped standards, quality-gate hooks, and five small skills — so AI tools follow your project's conventions.",
    creator: "@nolrm",
    images: ["/contextkit-logo.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.svg",
  },
  manifest: "/manifest.json",
  alternates: { canonical: "/" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "ContextKit",
              "description": "Context engineering for AI coding tools — one canonical AGENTS.md, Markdown standards that load only where they apply, spec-driven goals, quality-gate git hooks, and five small skills",
              "keywords": "context engineering, AGENTS.md, spec-driven development, AI coding tools, Claude Code, Codex, Cursor, GitHub Copilot",
              "url": "https://contextkit-docs.vercel.app",
              "applicationCategory": "DeveloperApplication",
              "operatingSystem": "Any",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              },
              "author": {
                "@type": "Person",
                "name": "Marlon Maniti",
                "url": "https://github.com/nolrm"
              },
              "downloadUrl": "https://www.npmjs.com/package/@nolrm/contextkit",
              "softwareVersion": "2.1.2",
              "provider": {
                "@type": "Organization",
                "name": "ContextKit",
                "url": "https://github.com/nolrm/contextkit"
              }
            })
          }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
