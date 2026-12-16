import type { SVGProps } from "react"
import { Laugh } from "lucide-react"
import { siInstagram, siSubstack, siTiktok, siX } from "simple-icons"
import type { SocialId } from "@/lib/social-links"

const PATHS: Partial<Record<SocialId, string>> = {
  instagram: siInstagram.path,
  tiktok: siTiktok.path,
  x: siX.path,
  substack: siSubstack.path,
  // Simple Icons no longer ships LinkedIn, so this is the standard "in" glyph.
  linkedin:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z",
}

export function SocialIcon({ id, className, ...rest }: { id: SocialId } & SVGProps<SVGSVGElement>) {
  const path = PATHS[id]
  // Memelord is a third-party tool, so it gets a neutral icon rather than a copy of their logo.
  if (!path) return <Laugh aria-hidden className={className} strokeWidth={1.6} />
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...rest}>
      <path d={path} />
    </svg>
  )
}
