"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_CTA, NAV_LINKS, SITE } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>("")
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
      if (window.scrollY < 200) setActive("")
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Highlight the link of the section nearest the top of the viewport.
  useEffect(() => {
    const els = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`)
      },
      { rootMargin: "-35% 0px -55% 0px" },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open ? "border-b border-line bg-midnight/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-cyan via-electric to-coral" style={{ transform: `scaleX(${progress})` }} />
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center" aria-label={`${SITE.name}, back to top`}>
          <span className="font-display text-base font-bold tracking-[0.22em]">{SITE.wordmark}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "location" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-ink",
                  active === l.href ? "bg-white/[0.07] text-ink" : "text-mute",
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={NAV_CTA.href}
            className="hidden h-10 items-center rounded-full bg-ink px-5 text-sm font-semibold text-midnight transition hover:bg-cyan active:scale-[0.97] sm:inline-flex"
          >
            {NAV_CTA.label}
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line text-ink transition hover:bg-white/[0.06] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      {open ? (
        <div id="mobile-menu" className="menu-in border-t border-line bg-midnight/95 px-5 pb-6 pt-3 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex h-14 items-center justify-between border-b border-line font-display text-2xl font-semibold"
                >
                  {l.label}
                  <span aria-hidden className="text-mute">→</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={NAV_CTA.href}
            onClick={() => setOpen(false)}
            className="mt-5 flex h-12 items-center justify-center rounded-full bg-ink text-base font-semibold text-midnight"
          >
            {NAV_CTA.label}
          </a>
        </div>
      ) : null}
    </header>
  )
}
