"use client"

import { useState } from "react"
import { EXPLORE } from "@/lib/site-config"
import { SOCIAL_LINKS, type SocialId } from "@/lib/social-links"
import { cn } from "@/lib/utils"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { SocialCard } from "@/components/ui/social-card"
import type { Accent } from "@/components/ui/external-link"

const ACCENTS: Record<SocialId, Accent> = {
  substack: "peach",
  instagram: "coral",
  tiktok: "cyan",
  x: "ink",
  linkedin: "blue",
  memelord: "coral",
}

const SLOT: Record<SocialId, string> = {
  substack: "sm:col-span-2 lg:col-span-4",
  instagram: "lg:col-span-2",
  tiktok: "lg:col-span-2",
  x: "lg:col-span-2",
  linkedin: "sm:col-span-2 lg:col-span-2",
  memelord: "sm:col-span-2 lg:col-span-6",
}
const ORDER: SocialId[] = ["substack", "instagram", "tiktok", "x", "linkedin", "memelord"]

export function Explore() {
  const [mood, setMood] = useState("all")
  const current = EXPLORE.moods.find((m) => m.id === mood) ?? EXPLORE.moods[0]
  const lit = (id: SocialId) => !current.ids || current.ids.includes(id)

  return (
    <section id="explore" aria-labelledby="explore-title" className="border-t border-line bg-navy/40">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow={EXPLORE.eyebrow} title={EXPLORE.heading} id="explore-title">
            {EXPLORE.body}
          </SectionHeading>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <p id="mood-label" className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-mute">{EXPLORE.moodPrompt}</p>
          <div role="group" aria-labelledby="mood-label" className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {EXPLORE.moods.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={mood === m.id}
                onClick={() => setMood(m.id)}
                className={cn(
                  "h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition active:scale-95",
                  mood === m.id ? "border-ink bg-ink text-midnight" : "border-white/15 text-ink hover:border-white/40 hover:bg-white/[0.05]",
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="sr-only">
            {current.ids ? `Highlighting ${current.ids.map((i) => SOCIAL_LINKS[i].label).join(", ")}` : "Showing everything"}
          </p>
        </Reveal>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {ORDER.map((id, i) => (
            <Reveal as="li" key={id} delay={(i % 3) * 70} className={cn(SLOT[id], !lit(id) && "max-sm:hidden")}>
              <div className={cn("h-full transition duration-300", !lit(id) && "scale-[0.985] opacity-30 saturate-50")}>
                <SocialCard
                  link={SOCIAL_LINKS[id]}
                  tagline={EXPLORE.taglines[id]}
                  accent={ACCENTS[id]}
                  badge={id === "substack" ? "Featured" : undefined}
                  big={id === "substack"}
                  className={cn("h-full", id === "substack" && "lg:min-h-80", id === "memelord" && "min-h-44")}
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
