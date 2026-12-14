/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    // Squad, Spec and CI Squad were removed in ContextKit 2.0 — /goal replaces them.
    return [
      { source: '/docs/squad', destination: '/docs/goal', permanent: true },
      { source: '/docs/spec', destination: '/docs/goal', permanent: true },
      { source: '/docs/ci-squad', destination: '/docs/goal', permanent: true },
      // MD-First was renamed to match the search term people actually use.
      { source: '/docs/md-first', destination: '/docs/spec-driven-development', permanent: true },
    ]
  },
}

export default nextConfig
