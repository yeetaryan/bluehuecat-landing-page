# Bluehuecat

Personal creator website for Bluehuecat. Static single page: hero, about, explore (socials), featured, social call to action, footer.
Internal project name is CATAPULT; the public site is branded BLUEHUECAT only.

No database, no auth, no backend, no CMS, no social APIs.

## Run

```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Edit content

- `lib/social-links.ts` – every outbound URL, label, description (LinkedIn and Memelord notes inside).
- `lib/site-config.ts` – brand name, metadata, nav, hero/about/explore/featured/footer copy.
- Optional env: `NEXT_PUBLIC_SITE_URL` (set once a domain exists; makes Open Graph image URLs absolute).

## Structure

- `components/layout` navbar, footer
- `components/sections` hero, marquee, about, explore, featured, social-cta
- `components/ui` social/project cards, cat artwork (`cat-art.tsx`), icons, reveal, helpers

## Deploy (GitHub Pages)

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds a static export (`out/`) and publishes it to
https://yeetaryan.github.io/bluehuecat-landing-page/. The sub-path is set in `next.config.ts` (`REPO`); drop `GITHUB_PAGES`
and the base path disappears for a custom domain. Set `NEXT_PUBLIC_SITE_URL` to the final URL for correct social previews.

## History

The earlier CATAPULT publishing SaaS was removed from this repo (kept as a local backup only).
