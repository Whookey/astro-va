# Astro-va

Astro-va is a static-first bilingual astrology and horoscope site for:

- Turkish and English localized routes under `/tr` and `/en`
- Daily horoscope pages for all 12 zodiac signs
- Complete zodiac profiles with element, modality, ruling planet, strengths, growth areas, and compatibility notes
- Browser-based personal horoscope generation with no account, database, or API runtime
- Netlify Forms contact and newsletter submissions
- Technical SEO with sitemap, robots, canonical, hreflang, Open Graph, Twitter cards, and JSON-LD
- Optional consent-gated Google Analytics and Search Console verification via environment variables

## Stack

- Next.js App Router
- React
- Tailwind CSS v4
- Static export via `next build`
- Netlify static hosting from `out`

## Routes

```text
/
/en
/tr
/en/horoscopes
/tr/horoscopes
/en/[zodiac-daily-horoscope]
/tr/[burc-gunluk-burc-yorumu]
/en/ai-horoscope
/tr/ai-horoscope
/en/premium
/tr/premium
/en/tools/[tool]
/tr/tools/[tool]
/en/about
/tr/about
/en/contact
/tr/contact
/en/privacy
/tr/privacy
/en/cookies
/tr/cookies
/en/terms
/tr/terms
/en/disclaimer
/tr/disclaimer
/sitemap.xml
/robots.txt
```

## Environment Variables

Only public site metadata is required for normal static builds:

```env
NEXT_PUBLIC_APP_URL="https://astro-va.com"
APP_TIME_ZONE="Europe/Istanbul"
NEXT_PUBLIC_GA_MEASUREMENT_ID=""
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=""
```

## Commands

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
npm.cmd run lint
```

PowerShell may block `npm.ps1` on some Windows machines, so `npm.cmd` is the safest command form in this workspace.

## Netlify

`netlify.toml` sets:

- Build command: `npm run build`
- Publish directory: `out`
- Root redirect: `/` to `/tr`
- Legacy redirects away from removed login/profile routes
- Long-lived cache headers for `_next/static/*` and `/images/*`
- Short-lived cache headers for `sitemap.xml` and `robots.txt`
- Basic security headers

Analytics is optional and consent-gated. If `NEXT_PUBLIC_GA_MEASUREMENT_ID` is empty, no analytics banner or Google script is rendered.

Netlify Forms are used for:

- `contact`
- `newsletter`

Configure form notifications in the Netlify dashboard if email alerts are needed.

## Architecture Notes

The site intentionally avoids server functions, cron handlers, middleware, databases, OAuth, and paid LLM calls in production. Daily horoscope content is deterministic static content generated at build time from local data. Personal readings run in the browser and store only optional local browser state.
