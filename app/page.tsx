import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { About } from "@/components/sections/about"
import { Explore } from "@/components/sections/explore"
import { Featured } from "@/components/sections/featured"
import { Hero } from "@/components/sections/hero"
import { SocialCTA } from "@/components/sections/social-cta"
import { BackToTop } from "@/components/ui/back-to-top"

export default function Home() {
  return (
    <div id="top" className="overflow-x-clip">
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Explore />
        <Featured />
        <SocialCTA />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
