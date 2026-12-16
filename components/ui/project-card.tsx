import { ArrowUpRight } from "lucide-react"
import type { SocialLink } from "@/lib/social-links"
import { cn } from "@/lib/utils"
import { ACCENT, ExternalLink, type Accent } from "./external-link"
import { SocialIcon } from "./social-icon"

/** Large featured destination. `art` is an original decorative visual, never a product screenshot. */
export function ProjectCard({
  link,
  title,
  body,
  cta,
  accent,
  titleClass,
  art,
  className,
}: {
  link: SocialLink
  title: string
  body: string
  cta: string
  accent: Accent
  titleClass?: string
  art: React.ReactNode
  className?: string
}) {
  const a = ACCENT[accent]
  return (
    <ExternalLink
      href={link.url}
      ariaLabel={link.ariaLabel}
      className={cn(
        "group relative flex min-h-[28rem] flex-col overflow-hidden rounded-[2rem] border border-line bg-navy transition duration-300 hover:-translate-y-1.5 focus-visible:-translate-y-1.5",
        a.border,
        className,
      )}
    >
      <div aria-hidden className={cn("pointer-events-none absolute inset-0 bg-gradient-to-b via-transparent to-transparent", a.wash)} />
      <div className="relative h-52 overflow-hidden transition duration-500 group-hover:scale-[1.03] sm:h-60" aria-hidden>
        {art}
      </div>
      <div className="relative flex flex-1 flex-col px-7 pb-7 sm:px-8 sm:pb-8">
        <div className={cn("flex items-center gap-3", a.text)}>
          <SocialIcon id={link.id} className="size-6" />
          <h3 className={cn("font-display text-3xl font-bold tracking-tight", titleClass)}>{title}</h3>
        </div>
        <p className="mt-3 max-w-md text-base leading-relaxed text-mute">{body}</p>
        <span className="mt-auto flex items-center justify-between pt-6 text-base font-semibold text-ink">
          {cta}
          <span className={cn("grid size-12 place-items-center rounded-full border transition duration-300 group-hover:rotate-45 group-hover:text-midnight", a.ring, a.fill)}>
            <ArrowUpRight aria-hidden className="size-5" />
          </span>
        </span>
      </div>
    </ExternalLink>
  )
}
