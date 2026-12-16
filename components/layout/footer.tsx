import { ArrowUp } from "lucide-react"
import { FooterYear } from "./footer-year"
import { FOOTER, SITE } from "@/lib/site-config"
import { FOLLOW_ORDER, SOCIAL_LINKS } from "@/lib/social-links"
import { ExternalLink } from "@/components/ui/external-link"
import { SocialIcon } from "@/components/ui/social-icon"

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="font-display text-xl font-bold tracking-[0.22em]">{SITE.wordmark}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">{FOOTER.tagline}</p>
        </div>

        <ul className="flex flex-wrap gap-2" aria-label="Social links">
          {FOLLOW_ORDER.map((id) => {
            const l = SOCIAL_LINKS[id]
            return (
              <li key={id}>
                <ExternalLink
                  href={l.url}
                  ariaLabel={l.ariaLabel}
                  className="grid size-12 place-items-center rounded-full border border-line text-mute transition hover:border-white/30 hover:bg-white/[0.05] hover:text-ink"
                >
                  <SocialIcon id={id} className="size-[18px]" />
                </ExternalLink>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-line px-5 py-6 text-sm text-mute sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © <FooterYear /> {SITE.name}
        </p>
        <a href="#top" className="group inline-flex h-11 items-center gap-2 transition hover:text-ink">
          {FOOTER.backToTop}
          <ArrowUp aria-hidden className="size-4 transition group-hover:-translate-y-1" />
        </a>
      </div>
    </footer>
  )
}
