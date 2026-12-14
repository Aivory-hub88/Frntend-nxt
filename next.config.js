/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  distDir: process.env.NEXT_DIST_DIR || '.next',
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    // Tree-shake large barrel packages so only the used exports are bundled.
    optimizePackageImports: ['@react-three/drei', '@react-three/fiber', 'three'],
  },
  images: {
    // Blog thumbnails are stored as absolute aivory.uk/.id URLs (legacy
    // posts may still point at the old domain) — both need allowing for
    // next/image to optimize (resize + webp/avif negotiation) them.
    remotePatterns: [
      { protocol: 'https', hostname: 'aivory.uk' },
      { protocol: 'https', hostname: 'www.aivory.uk' },
      { protocol: 'https', hostname: 'aivory.id' },
      { protocol: 'https', hostname: 'www.aivory.id' },
    ],
  },
  async redirects() {
    return [
      {
        // Duplicate-topic post merged into how-to-run-a-business-operations-assessment on 2026-08-19.
        source: '/blog/business-operations-assessment-find-the-bottlenecks-before-you-automate',
        destination: '/blog/how-to-run-a-business-operations-assessment',
        permanent: true,
      },
      {
        // The assessment lived at /diagnostic before it was renamed, and the
        // old hero CTA pointed at /diagnostic?type=free. Nothing replaced the
        // route, so every old inbound link and indexed URL was returning 404.
        // Next carries the query string over, so ?type=free survives.
        source: '/diagnostic',
        destination: '/free-diagnostic',
        permanent: true,
      },
      {
        // Template preview pages retired into the main workflow automation hub.
        source: '/templates/customer-onboarding',
        destination: '/ai-workflow-automation',
        permanent: true,
      },
      {
        source: '/templates/email-triage',
        destination: '/ai-workflow-automation',
        permanent: true,
      },
      {
        source: '/templates/invoice-processing',
        destination: '/ai-workflow-automation',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=31536000, max-age=60, stale-while-revalidate=300",
          },
        ],
      },
      {
        // Tells iOS that the Aivory Mail app may use passkeys for aivory.uk. The file has
        // no extension, so the type is set here; a short cache lets a change reach Apple.
        source: "/.well-known/apple-app-site-association",
        headers: [
          { key: "Content-Type", value: "application/json" },
          { key: "Cache-Control", value: "public, max-age=300" },
        ],
      },
      {
        // Later rules win. A year-long edge copy of robots.txt kept blocking
        // Gemini for weeks after the route had changed.
        source: "/robots.txt",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=3600, max-age=60, stale-while-revalidate=300",
          },
        ],
      },
    ];
  },
};
module.exports = nextConfig;
