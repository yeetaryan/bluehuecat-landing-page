import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  id,
  children,
  className,
}: {
  eyebrow: string
  title: string
  id?: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-cyan">{eyebrow}</p>
      <h2 id={id} className="mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight text-balance sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {children ? <p className="mt-4 text-base leading-relaxed text-mute sm:text-lg">{children}</p> : null}
    </div>
  )
}
