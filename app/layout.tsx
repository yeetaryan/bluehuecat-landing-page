import type { Metadata, Viewport } from "next"
import { Inter, Instrument_Serif, Space_Grotesk, Space_Mono } from "next/font/google"
import { SITE } from "@/lib/site-config"
import "./globals.css"

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"] })
const mono = Space_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "700"] })
const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], weight: ["500", "600", "700"] })

export const metadata: Metadata = {
  ...(SITE.url ? { metadataBase: new URL(new URL(SITE.url).origin) } : {}),
  title: SITE.title,
  description: SITE.description,
  openGraph: {
    type: "website",
    title: SITE.title,
    description: SITE.description,
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
}

export const viewport: Viewport = { themeColor: "#04060d", colorScheme: "dark" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${serif.variable} ${mono.variable} dark`} suppressHydrationWarning>
      <head>
        {/* Marks the page as JS-capable so scroll-reveal never hides content for no-JS visitors. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-midnight"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
