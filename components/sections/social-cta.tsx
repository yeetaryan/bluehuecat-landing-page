import { SOCIAL_CTA } from "@/lib/site-config"
import { FOLLOW_ORDER, SOCIAL_LINKS } from "@/lib/social-links"
import { Reveal } from "@/components/ui/reveal"
import { ExternalLink } from "@/components/ui/external-link"
import { SocialIcon } from "@/components/ui/social-icon"

export function SocialCTA() {
  return (
    <section id="socials" aria-labelledby="socials-title" className="relative overflow-hidden border-t border-line">
      <div aria-hidden className="breathe absolute left-1/2 top-0 h-80 w-[44rem] max-w-full -translate-x-1/2 rounded-full bg-electric/20 blur-3xl" />
      <div aria-hidden className="grain absolute inset-0" />
      <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <Reveal>
          <h2 id="socials-title" className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-balance sm:text-6xl md:text-7xl">
            See you <span className="font-serif text-[1.12em] font-normal italic text-coral">somewhere</span> on the{" "}
            <span className="text-cyan">internet.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-lg text-mute">{SOCIAL_CTA.body}</p>
        </Reveal>
        <Reveal delay={120}>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {FOLLOW_ORDER.map((id) => {
              const l = SOCIAL_LINKS[id]
              return (
                <li key={id}>
                  <ExternalLink
                    href={l.url}
                    ariaLabel={l.ariaLabel}
                    className="group inline-flex h-14 items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-6 font-semibold text-ink transition hover:-translate-y-1 hover:border-cyan/50 hover:bg-cyan/10 active:scale-[0.97]"
                  >
                    <SocialIcon id={id} className="size-5" />
                    {l.label}
                  </ExternalLink>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
