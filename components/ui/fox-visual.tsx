import Image from "next/image"
import { Clapperboard, Cpu, Laugh } from "lucide-react"

function Chip({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`absolute z-10 flex items-center gap-2 rounded-2xl border border-white/10 bg-navy/70 px-3.5 py-2 text-xs font-semibold shadow-[0_12px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md ${className ?? ""}`}>
      {children}
    </div>
  )
}

/** Bluehuecat's fox symbol, blended into the page with screen blending, plus floating interest chips. */
export function FoxVisual({ alt }: { alt: string }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[440px] lg:max-w-[500px]">
      <div aria-hidden className="breathe absolute -left-[8%] top-[4%] size-[62%] rounded-full bg-coral/35 blur-[70px]" />
      <div aria-hidden className="breathe absolute -right-[6%] bottom-[2%] size-[58%] rounded-full bg-cyan/25 blur-[80px] [animation-delay:-3s]" />
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/fox.jpg`} alt={alt} width={300} height={300} priority unoptimized
        className="float-a absolute inset-0 size-full object-contain mix-blend-screen [mask-image:radial-gradient(closest-side,#000_68%,transparent_100%)]"
      />
      <Chip className="float-a left-[-2%] top-[12%] sm:left-[-8%]">
        <Cpu className="size-3.5 text-cyan" aria-hidden /> Tech
      </Chip>
      <Chip className="float-b right-[-2%] top-[40%] sm:right-[-10%]">
        <Clapperboard className="size-3.5 text-coral" aria-hidden /> Cinema
      </Chip>
      <Chip className="float-a bottom-[8%] left-[2%] sm:left-[-4%] [animation-delay:-2s]">
        <Laugh className="size-3.5 text-electric" aria-hidden /> Questionable memes
      </Chip>
    </div>
  )
}
