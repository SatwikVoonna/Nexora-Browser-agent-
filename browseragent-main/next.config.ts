import type { NextConfig } from "next"
import { withSentryConfig } from "@sentry/nextjs"
import path from "node:path"

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: path.resolve(__dirname),
  },
}

export default withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,

  // Source map upload auth token — set SENTRY_AUTH_TOKEN in CI / a gitignored env file
  authToken: process.env.SENTRY_AUTH_TOKEN,

  // Automatically disable sourcemaps upload if Sentry credentials are not configured
  sourcemaps: {
    disable:
      !process.env.SENTRY_AUTH_TOKEN ||
      !process.env.SENTRY_ORG ||
      !process.env.SENTRY_PROJECT,
  },

  // Don't fail the build if Sentry release creation or sourcemap upload fails
  errorHandler: (err) => {
    console.warn("[@sentry/nextjs] Sentry operation warning:", err.message)
  },

  // Upload a wider set of client source files for better stack trace resolution
  widenClientFileUpload: true,

  // Route Sentry requests through your own domain to bypass ad-blockers
  tunnelRoute: "/monitoring",

  // Suppress build output outside CI
  silent: !process.env.CI,
})
