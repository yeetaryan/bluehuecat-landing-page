import { cn } from "@/lib/utils"

/** Every outbound link goes through this so target / rel / labelling can't be forgotten. */
export function ExternalLink({
  href,
  ariaLabel,
  className,
  children,
}: {
  href: string
  ariaLabel: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} className={cn(className)}>
      {children}
    </a>
  )
}

/**
 * Accent system. Cards stay dark; colour appears only as a soft tint, a border on hover and small details.
 * Full class names are spelled out so Tailwind can see them.
 */
export type Accent = "cyan" | "coral" | "blue" | "peach" | "ink"

export const ACCENT: Record<Accent, { text: string; wash: string; border: string; fill: string; ring: string }> = {
  cyan: { text: "text-cyan", wash: "from-cyan/[0.13]", border: "hover:border-cyan/45", fill: "group-hover:bg-cyan", ring: "border-cyan/40" },
  coral: { text: "text-coral", wash: "from-coral/[0.13]", border: "hover:border-coral/45", fill: "group-hover:bg-coral", ring: "border-coral/40" },
  blue: { text: "text-electric", wash: "from-electric/[0.17]", border: "hover:border-electric/55", fill: "group-hover:bg-electric", ring: "border-electric/45" },
  peach: { text: "text-peach", wash: "from-peach/[0.13]", border: "hover:border-peach/45", fill: "group-hover:bg-peach", ring: "border-peach/40" },
  ink: { text: "text-ink", wash: "from-white/[0.07]", border: "hover:border-white/40", fill: "group-hover:bg-ink", ring: "border-white/30" },
}
