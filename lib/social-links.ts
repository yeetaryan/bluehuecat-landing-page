/**
 * SINGLE SOURCE OF TRUTH for every outbound link on the site.
 * Change a URL here and it updates everywhere (cards, footer, CTA, nav button).
 */

export type SocialId = "instagram" | "tiktok" | "x" | "linkedin" | "substack" | "memelord"

export type SocialLink = {
  id: SocialId
  label: string
  /** Short line shown on cards. */
  description: string
  /** Optional handle shown on the card. Only set where it appears in the URL. */
  handle?: string
  url: string
  /** Shown to screen readers; says where the link goes. */
  ariaLabel: string
}

export const SOCIAL_LINKS: Record<SocialId, SocialLink> = {
  instagram: {
    id: "instagram",
    handle: "@bluehuecat",
    label: "Instagram",
    description: "Visuals, posts and moments.",
    url: "https://instagram.com/bluehuecat",
    ariaLabel: "Bluehuecat on Instagram (opens in a new tab)",
  },
  tiktok: {
    id: "tiktok",
    handle: "@bluehuecat",
    label: "TikTok",
    description: "Short-form content and internet culture.",
    url: "https://tiktok.com/@bluehuecat",
    ariaLabel: "Bluehuecat on TikTok (opens in a new tab)",
  },
  x: {
    id: "x",
    handle: "@bluehuecat",
    label: "X",
    description: "Thoughts, technology and internet conversations.",
    url: "https://x.com/bluehuecat",
    ariaLabel: "Bluehuecat on X (opens in a new tab)",
  },
  linkedin: {
    id: "linkedin",
    label: "LinkedIn",
    description: "Tech memes and updates.",
    // NOTE: currently the Bluehue LLC company page. Swap in a personal profile URL if the client supplies one.
    url: "https://www.linkedin.com/company/bluehuellc",
    ariaLabel: "Bluehuecat on LinkedIn (opens in a new tab)",
  },
  substack: {
    id: "substack",
    handle: "@bluehuecat",
    label: "Substack",
    description: "Writing, ideas and longer-form thoughts.",
    url: "https://substack.com/@bluehuecat?r=omn8t",
    ariaLabel: "Bluehuecat on Substack (opens in a new tab)",
  },
  memelord: {
    id: "memelord",
    label: "Memelord",
    description: "A meme creation tool.",
    // NOTE: proposed homepage. The old Linktree pointed at a sign-up page. This is a third-party tool, not owned by Bluehuecat.
    url: "https://www.memelord.com/",
    ariaLabel: "Memelord, a meme creation tool (opens in a new tab)",
  },
}

/** Order used on the "Explore" grid (Substack and Memelord are shown as featured elsewhere). */
export const SOCIAL_ORDER: SocialId[] = ["instagram", "tiktok", "x", "linkedin"]

/** Platforms shown in the footer and the final call to action. */
export const FOLLOW_ORDER: SocialId[] = ["instagram", "tiktok", "x", "linkedin", "substack"]
