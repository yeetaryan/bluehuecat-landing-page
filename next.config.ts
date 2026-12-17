import type { NextConfig } from "next"

// GitHub Pages serves project sites from /<repo-name>. The deploy workflow sets GITHUB_PAGES=true.
const REPO = "bluehuecat-landing-page"
const onPages = process.env.GITHUB_PAGES === "true"
const basePath = onPages ? `/${REPO}` : ""

const nextConfig: NextConfig = {
  output: "export", // fully static: no server needed
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    // Explicit URL wins; on Vercel fall back to the production domain so social previews resolve.
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}/` : ""),
    NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()),
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
