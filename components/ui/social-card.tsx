import { ArrowUpRight } from "lucide-react"
import type { SocialLink } from "@/lib/social-links"
import { cn } from "@/lib/utils"
import { ACCENT, ExternalLink, type Accent } from "./external-link"
import { SocialIcon } from "./social-icon"

/** Dark destination card with a soft accent tint. */
export function SocialCard({
  link,
  tagline,
  accent,
  badge,
  className,
  big,
}: {
  link: SocialLink
  tagline: string
  accent: Accent
  badge?: string
  className?: string
  big?: boolean
}) {
  const a = ACCENT[accent]
  return (
    <ExternalLink
      href={link.url}
      ariaLabel={link.ariaLabel}
      className={cn(
        "group relative flex min-h-56 flex-col justify-between overflow-hidden rounded-[2rem] border border-line bg-navy p-6 transition duration-300 hover:-translate-y-1 focus-visible:-translate-y-1 sm:p-7",
        a.border,
        className,
      )}
    >
      <div aria-hidden className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br via-transparent to-transparent", a.wash)} />
      <SocialIcon id={link.id} className={cn("pointer-events-none absolute -bottom-8 -right-8 size-44 opacity-[0.07] transition duration-500 group-hover:-rotate-6 group-hover:opacity-[0.12]", a.text)} />

      <div className="relative flex items-start justify-between gap-3">
        <span className={cn("flex items-center gap-2.5 text-sm font-semibold tracking-wide", a.text)}>
          <SocialIcon id={link.id} className="size-5" />
          {link.handle ?? link.label}
        </span>
        <span className={cn("grid size-11 shrink-0 place-items-center rounded-full border text-ink transition duration-300 group-hover:rotate-45 group-hover:text-midnight", a.ring, a.fill)}>
          <ArrowUpRight aria-hidden className="size-5" />
        </span>
      </div>

      <div className="relative mt-10">
        {badge ? <span className={cn("mb-3 inline-block rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider", a.ring, a.text)}>{badge}</span> : null}
        <h3 className={cn("font-display font-bold leading-[1.05] tracking-[-0.025em] text-balance text-ink", big ? "text-4xl sm:text-5xl" : "text-2xl sm:text-[1.7rem]")}>{tagline}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-mute">
          <span className="font-semibold text-ink/90">{link.label}</span> · {link.description}
        </p>
      </div>
    </ExternalLink>
  )
}
