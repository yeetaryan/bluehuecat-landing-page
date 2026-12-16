"use client"

import { useRef } from "react"
import { ArrowDown } from "lucide-react"
import { HERO } from "@/lib/site-config"
import { CursorArrow } from "@/components/ui/cursor-arrow"
import { FoxVisual } from "@/components/ui/fox-visual"
import { cn } from "@/lib/utils"

const ACCENT = { cyan: "text-cyan", coral: "text-coral", blue: "text-electric" } as const

/** Each emphasised word gets its own voice: tech = terminal, cinema = film-title serif, internet = loud grotesk. */
function Word({ line }: { line: (typeof HERO.lines)[number] }) {
  if (line.font === "mono")
    return (
      <span className={cn("font-mono font-bold tracking-[-0.06em]", ACCENT[line.accent])}>
        {line.em}
        <span className="caret ml-[0.06em] inline-block h-[0.78em] w-[0.42em] translate-y-[0.06em] bg-cyan align-baseline" aria-hidden />
      </span>
    )
  if (line.font === "serif")
    return <span className={cn("font-serif text-[1.16em] font-normal italic tracking-[-0.02em]", ACCENT[line.accent])}>{line.em}</span>
  return (
    <span className={cn("relative inline-block", ACCENT[line.accent])}>
      {line.em}
      <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-[0.14em] left-0 h-[0.14em] w-full overflow-visible">
        <path d="M2 7 Q 14 -1 26 6 T 50 6 T 74 6 T 98 6 T 122 6 T 146 6 T 170 6 T 198 6" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </span>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)
  return (
    <section ref={sectionRef} aria-labelledby="hero-title" className="relative overflow-x-clip pt-28 sm:pt-32 lg:pt-36">
      <div aria-hidden className="grid-fade absolute inset-0" />
      <div aria-hidden className="grain absolute inset-0" />
      <CursorArrow containerRef={sectionRef} targetRef={ctaRef} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 sm:px-8 lg:min-h-[44rem] lg:grid-cols-[1.1fr_0.9fr] lg:gap-6 lg:pb-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-mute sm:text-xs">
            <span aria-hidden className="size-1.5 rounded-full bg-cyan" />
            {HERO.eyebrow}
          </p>

          <h1 id="hero-title" className="mt-6 font-display text-[clamp(2.6rem,9.5vw,4.6rem)] font-bold leading-[1] tracking-[-0.03em] lg:text-[clamp(2.8rem,4.9vw,4.6rem)]">
            {HERO.lines.map((l) => (
              <span key={l.em} className="block whitespace-nowrap">
                {l.text}
                <Word line={l} />
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-mute sm:text-xl">{HERO.description}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              ref={ctaRef}
              href={HERO.primaryCta.href}
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-ink px-8 text-base font-semibold text-midnight transition hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_10px_40px_-12px_#6ccfe6] active:scale-[0.98]"
            >
              {HERO.primaryCta.label}
              <ArrowDown aria-hidden className="size-4 transition group-hover:translate-y-0.5" />
            </a>
            <a
              href={HERO.secondaryCta.href}
              className="inline-flex h-14 items-center justify-center rounded-full border border-white/20 px-8 text-base font-semibold transition hover:border-coral hover:text-coral active:scale-[0.98]"
            >
              {HERO.secondaryCta.label}
            </a>
          </div>
        </div>

        <FoxVisual alt={HERO.artAlt} />
      </div>
    </section>
  )
}
