import { FEATURED } from "@/lib/site-config"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { ProjectCard } from "@/components/ui/project-card"

/** Original decorative art, drawn for a dark card. These are NOT screenshots of the products. */
function SubstackArt() {
  return (
    <svg viewBox="0 0 400 240" className="size-full" preserveAspectRatio="xMidYMid meet">
      <g className="float-a">
        <rect x="120" y="24" width="170" height="172" rx="14" fill="#0f1a38" stroke="#e3a58c" strokeOpacity=".5" strokeWidth="1.5" />
        <rect x="140" y="48" width="80" height="10" rx="5" fill="#e3a58c" />
        {[80, 96, 112, 128, 154, 170].map((y, i) => (
          <rect key={y} x="140" y={y} width={i % 3 === 2 ? 80 : 130} height="6" rx="3" fill="#eef2fb" fillOpacity=".3" />
        ))}
      </g>
      <circle cx="322" cy="70" r="30" fill="#e98a9f" fillOpacity=".55" />
      <circle cx="70" cy="150" r="18" fill="none" stroke="#e3a58c" strokeOpacity=".6" strokeWidth="2.5" />
      <path d="M40 60l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="#e9edf6" fillOpacity=".8" />
    </svg>
  )
}
function MemelordArt() {
  return (
    <svg viewBox="0 0 400 240" className="size-full" preserveAspectRatio="xMidYMid meet">
      <g className="float-b">
        <rect x="104" y="24" width="192" height="172" rx="18" fill="#0f1a38" stroke="#6ccfe6" strokeOpacity=".5" strokeWidth="1.5" />
        <rect x="124" y="42" width="152" height="70" rx="10" fill="#6ccfe6" fillOpacity=".16" />
        <circle cx="168" cy="76" r="9" fill="#6ccfe6" />
        <circle cx="232" cy="76" r="9" fill="#6ccfe6" />
        <path d="M160 94q40 24 80 0" fill="none" stroke="#6ccfe6" strokeWidth="4" strokeLinecap="round" />
        <rect x="140" y="132" width="120" height="8" rx="4" fill="#eef2fb" fillOpacity=".55" />
        <rect x="156" y="152" width="88" height="8" rx="4" fill="#eef2fb" fillOpacity=".3" />
      </g>
      <circle cx="334" cy="62" r="26" fill="#6f8fe8" fillOpacity=".6" />
      <circle cx="64" cy="70" r="20" fill="#e98a9f" fillOpacity=".55" />
      <path d="M70 166l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="#e9edf6" fillOpacity=".8" />
    </svg>
  )
}

export function Featured() {
  return (
    <section aria-labelledby="featured-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow={FEATURED.eyebrow} title={FEATURED.heading} id="featured-title" />
      </Reveal>
      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {FEATURED.items.map((p, i) => (
          <Reveal as="li" key={p.id} delay={i * 100}>
            <ProjectCard
              className="h-full"
              link={p.social}
              title={p.title}
              body={p.body}
              cta={p.cta}
              accent={p.id === "substack" ? "peach" : "cyan"}
              titleClass={p.id === "substack" ? "font-serif text-5xl font-normal italic" : "font-mono text-3xl"}
              art={p.id === "substack" ? <SubstackArt /> : <MemelordArt />}
            />
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
