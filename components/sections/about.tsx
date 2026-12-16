import { ABOUT } from "@/lib/site-config"
import { cn } from "@/lib/utils"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { ACCENT, type Accent } from "@/components/ui/external-link"

/** Original abstract art, drawn in the card's text colour so it works on any fill. */
function Art({ id }: { id: string }) {
  const c = "h-full w-full"
  if (id === "tech")
    return (
      <svg viewBox="0 0 200 110" className={c} aria-hidden>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10 30h50l12 14h40l12-14h66M10 80h70l14-16h30l14 16h52M100 8v34M100 72v30" />
        </g>
        {[[60, 30], [112, 44], [80, 80], [124, 64], [100, 8]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="4.5" fill="#0a1124" stroke="currentColor" strokeWidth="2" />
        ))}
        <rect x="86" y="42" width="28" height="22" rx="5" fill="currentColor" fillOpacity=".15" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  if (id === "cinema")
    return (
      <svg viewBox="0 0 200 110" className={c} aria-hidden>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="22" y="20" width="156" height="70" rx="8" />
          <path d="M60 20v70M140 20v70" />
        </g>
        {[30, 50, 70].map((y) => (
          <g key={y} fill="currentColor" fillOpacity=".6">
            <rect x="30" y={y - 4} width="8" height="8" rx="2" />
            <rect x="162" y={y - 4} width="8" height="8" rx="2" />
          </g>
        ))}
        <path d="M92 44l22 11-22 11z" fill="currentColor" />
      </svg>
    )
  return (
    <svg viewBox="0 0 200 110" className={c} aria-hidden>
      <circle cx="78" cy="58" r="34" fill="currentColor" fillOpacity=".5" />
      <circle cx="112" cy="50" r="30" fill="#e98a9f" fillOpacity=".45" />
      <circle cx="102" cy="72" r="24" fill="#6ccfe6" fillOpacity=".45" />
      <path d="M30 92c30-20 60-20 90-4s50 4 60-14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/** Colour coding used across the site: cyan = tech (mono), coral = cinema (serif), blue = art & internet (grotesk). */
const ACCENT_OF: Record<string, Accent> = { tech: "cyan", cinema: "coral", art: "blue" }
const TITLE: Record<string, string> = {
  tech: "font-mono text-3xl font-bold tracking-tight",
  cinema: "font-serif text-5xl italic",
  art: "font-display text-3xl font-bold tracking-tight",
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow={ABOUT.eyebrow} title={ABOUT.heading} id="about-title">
          {ABOUT.intro}
        </SectionHeading>
      </Reveal>

      <ul id="interests" className="mt-12 grid scroll-mt-24 gap-4 md:grid-cols-3">
        {ABOUT.cards.map((c, i) => (
          <Reveal as="li" key={c.id} delay={i * 90}>
            <article className={cn("group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-navy p-7 transition duration-300 hover:-translate-y-1.5", ACCENT[ACCENT_OF[c.id]].border)}>
              <div aria-hidden className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br via-transparent to-transparent", ACCENT[ACCENT_OF[c.id]].wash)} />
              <div className={cn("relative h-28 transition duration-500 group-hover:scale-105", ACCENT[ACCENT_OF[c.id]].text)}>
                <Art id={c.id} />
              </div>
              <h3 className={cn("relative mt-8", ACCENT[ACCENT_OF[c.id]].text, TITLE[c.id])}>{c.title}</h3>
              <p className="relative mt-3 text-base leading-relaxed text-mute">{c.body}</p>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
