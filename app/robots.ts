import type { MetadataRoute } from "next"
import { SITE } from "@/lib/site-config"

export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, ...(SITE.url ? { sitemap: `${SITE.url.replace(/\/$/, "")}/sitemap.xml` } : {}) }
}
