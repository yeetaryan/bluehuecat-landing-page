/**
 * All editable copy for the site lives here.
 * Links live in lib/social-links.ts.
 */
import { SOCIAL_LINKS, type SocialId } from "./social-links"

export const SITE = {
  name: "Bluehuecat",
  wordmark: "BLUEHUECAT",
  title: "Bluehuecat — Tech, Cinema, Art & Internet Culture",
  description:
    "A little tech, a little cinema, a lot of internet. Explore Bluehuecat's work, ideas and social platforms.",
  /** Optional. Set NEXT_PUBLIC_SITE_URL once a domain exists. No domain is assumed. */
  url: process.env.NEXT_PUBLIC_SITE_URL,
} as const

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Interests", href: "#interests" },
  { label: "Explore", href: "#explore" },
  { label: "Socials", href: "#socials" },
] as const

export const NAV_CTA = { label: "Follow along", href: "#socials" } as const

export const HERO = {
  eyebrow: "Internet culture / Tech / Art",
  /** Each line is rendered on its own row. `accent` picks the highlight colour of the emphasised words. */
  lines: [
    { text: "A little ", em: "tech.", accent: "cyan", font: "mono" },
    { text: "A little ", em: "cinema.", accent: "coral", font: "serif" },
    { text: "A lot of ", em: "internet.", accent: "blue", font: "display" },
  ],
  description: "Exploring technology, cinema, art and the occasional questionable meme.",
  primaryCta: { label: "Explore my world", href: "#explore" },
  secondaryCta: { label: "Find me online", href: "#socials" },
  artAlt: "Bluehuecat's glowing white fox symbol on a deep teal background",
} as const

export const ABOUT = {
  eyebrow: "01 / About",
  heading: "What's the internet without a little curiosity?",
  intro: "I like tech, cinema, art and I post things regarding that.",
  cards: [
    {
      id: "tech",
      title: "Technology",
      body: "Exploring technology, AI and the things changing how we use the internet.",
      accent: "cyan",
    },
    {
      id: "cinema",
      title: "Cinema",
      body: "An interest in films, storytelling and visual culture.",
      accent: "coral",
    },
    {
      id: "art",
      title: "Art & internet culture",
      body: "Memes, digital creativity and unusual ideas.",
      accent: "blue",
    },
  ],
} as const

export const EXPLORE = {
  eyebrow: "02 / Explore",
  heading: "Pick your corner of the internet.",
  body: "Different platforms, different moods. No algorithm required.",
  /** "What are you in the mood for?" picker. Each mood spotlights the destinations listed in `ids`. */
  moodPrompt: "What are you in the mood for?",
  moods: [
    { id: "all", label: "Everything", ids: null },
    { id: "scroll", label: "Quick scroll", ids: ["tiktok", "instagram"] },
    { id: "read", label: "Long read", ids: ["substack"] },
    { id: "tech", label: "Tech talk", ids: ["x", "linkedin"] },
    { id: "memes", label: "Meme time", ids: ["tiktok", "linkedin", "memelord"] },
  ] as { id: string; label: string; ids: SocialId[] | null }[],
  /** Punchy one-liners shown on each card. Pure voice: edit freely. */
  taglines: {
    instagram: "Pixels, but make them pretty.",
    tiktok: "Sixty seconds of chaos.",
    x: "Hot takes. Lukewarm tech.",
    linkedin: "Memes in a blazer.",
    substack: "For when a tweet isn't enough.",
    memelord: "Meme factory. Bring ideas.",
  },
} as const

export const FEATURED = {
  eyebrow: "03 / Featured",
  heading: "Things worth checking out.",
  items: [
    {
      id: "substack",
      social: SOCIAL_LINKS.substack,
      title: "Substack",
      body: "Writing, ideas and longer-form thoughts.",
      cta: "Read on Substack",
      accent: "coral",
    },
    {
      id: "memelord",
      social: SOCIAL_LINKS.memelord,
      title: "Memelord",
      body: "A meme creation tool.",
      cta: "Try Memelord",
      accent: "cyan",
    },
  ],
} as const

export const SOCIAL_CTA = {
  heading: "See you somewhere on the internet.",
  body: "Pick your platform. Come say hello.",
} as const

export const FOOTER = {
  tagline: "A little tech. A little cinema. A lot of internet.",
  backToTop: "Back to top",
} as const
