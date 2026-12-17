import Link from "next/link"
import { SITE } from "@/lib/site-config"

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm font-bold text-cyan">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-6xl">
          Wrong corner of the <span className="font-serif font-normal italic text-coral">internet.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-mute">That page doesn&apos;t exist on {SITE.name}.</p>
        <Link href="/" className="mt-8 inline-flex h-14 items-center rounded-full bg-ink px-8 font-semibold text-midnight transition hover:bg-white active:scale-[0.98]">
          Back home
        </Link>
      </div>
    </main>
  )
}
