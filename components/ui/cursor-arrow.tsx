"use client"

import { useEffect, useRef, type RefObject } from "react"

interface CursorArrowProps {
  /** Positioned ancestor the arrow is drawn inside. */
  containerRef: RefObject<HTMLElement | null>
  /** Element the arrow points at (the primary call to action). */
  targetRef: RefObject<HTMLElement | null>
}

/**
 * A dashed, curved arrow that follows the pointer and always points at the CTA.
 * - Fine pointer + motion allowed: tracks the cursor with eased motion.
 * - Touch or reduced motion: draws a calm static arrow that gently "flows".
 * Purely decorative (aria-hidden, pointer-events: none).
 */
export function CursorArrow({ containerRef, targetRef }: CursorArrowProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const headRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const target = targetRef.current
    const path = pathRef.current
    const head = headRef.current
    const svg = svgRef.current
    if (!container || !target || !path || !head || !svg) return

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const animate = fine && !reduce

    const geometry = () => {
      const c = container.getBoundingClientRect()
      const t = target.getBoundingClientRect()
      return { c, cx: t.left - c.left + t.width / 2, cy: t.top - c.top + t.height / 2, w: t.width, h: t.height }
    }

    /** Where the arrow rests when there is no cursor: lower-left of the CTA. */
    const idlePoint = () => {
      const g = geometry()
      if (g.c.width < 640) {
        // Phones: rest to the left of the stacked buttons so the arrow never crosses them.
        return { x: Math.max(14, g.cx - 140), y: g.cy + 80 }
      }
      const dx = Math.min(230, Math.max(90, g.c.width * 0.22))
      return { x: Math.max(16, g.cx - dx), y: g.cy + Math.min(190, Math.max(120, g.c.height * 0.18)) }
    }

    const draw = (sx: number, sy: number) => {
      const g = geometry()
      const dx = sx - g.cx
      const dy = sy - g.cy
      const dist = Math.hypot(dx, dy)
      if (dist < 2) return
      const ux = dx / dist
      const uy = dy / dist
      // Stop on the edge of the button (plus a small gap), not at its centre.
      const t = Math.min(g.w / 2 / Math.max(Math.abs(ux), 1e-6), g.h / 2 / Math.max(Math.abs(uy), 1e-6))
      const ex = g.cx + ux * (t + 10)
      const ey = g.cy + uy * (t + 10)
      const len = Math.hypot(ex - sx, ey - sy)
      let nx = -(ey - sy) / len
      let ny = (ex - sx) / len
      if (ny > 0) { nx = -nx; ny = -ny } // always bow upwards
      const qx = (sx + ex) / 2 + nx * len * 0.26
      const qy = (sy + ey) / 2 + ny * len * 0.26
      path.setAttribute("d", `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`)
      const a = Math.atan2(ey - qy, ex - qx)
      const L = 12
      const p1 = [ex - L * Math.cos(a - 0.5), ey - L * Math.sin(a - 0.5)]
      const p2 = [ex - L * Math.cos(a + 0.5), ey - L * Math.sin(a + 0.5)]
      head.setAttribute("d", `M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)} L ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`)
      // Fade as the cursor reaches the button so it never covers the label.
      const near = Math.min(1, Math.max(0, (dist - (Math.max(g.w, g.h) / 2 + 40)) / 70))
      svg.style.opacity = String(near)
    }

    let raf = 0
    let cur = idlePoint()
    let goal = cur
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return
      const c = container.getBoundingClientRect()
      const inside = e.clientX >= c.left && e.clientX <= c.right && e.clientY >= c.top && e.clientY <= c.bottom
      goal = inside ? { x: e.clientX - c.left, y: e.clientY - c.top } : idlePoint()
    }
    const onLeave = () => { goal = idlePoint() }
    const tick = () => {
      cur = { x: cur.x + (goal.x - cur.x) * 0.16, y: cur.y + (goal.y - cur.y) * 0.16 }
      draw(cur.x, cur.y)
      raf = requestAnimationFrame(tick)
    }
    const onResize = () => { const p = idlePoint(); cur = p; goal = p; draw(p.x, p.y) }

    onResize()
    window.addEventListener("resize", onResize)
    if (animate) {
      window.addEventListener("pointermove", onMove, { passive: true })
      document.documentElement.addEventListener("pointerleave", onLeave)
      raf = requestAnimationFrame(tick)
    }
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
    }
  }, [containerRef, targetRef])

  return (
    <svg
      ref={svgRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible text-ink/55"
    >
      <path ref={pathRef} fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="6 6" strokeLinecap="round" className="arrow-flow" />
      <path ref={headRef} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
