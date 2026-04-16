# Astro-va

Astro-va is a static-first bilingual astrology and horoscope site for:

- Turkish and English localized routes under `/tr` and `/en`
- Daily horoscope pages for all 12 zodiac signs
- Complete zodiac profiles with element, modality, ruling planet, strengths, growth areas, and compatibility notes
- Optional email/password and Google sign-in for saved zodiac personalization
- Browser-based personal horoscope generation that still works without an account
- A full deep reading guide at localized URLs (`/en/deep-guide`, `/tr/derin-rehber`)
- Netlify Forms contact and newsletter submissions
- Technical SEO with sitemap, robots, canonical, hreflang, Open Graph, Twitter cards, and JSON-LD
- Optional consent-gated Google Analytics and Search Console verification via environment variables

## Stack

- Next.js App Router
- React
- Tailwind CSS v4
- Static-first Next.js rendering with API routes only for auth/profile actions
- Netlify Next runtime from `.next`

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
/en/login
/tr/login
/en/profile
/tr/profile
/en/deep-guide
/tr/derin-rehber
/en/premium -> /en/deep-guide
/tr/premium -> /tr/derin-rehber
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

Public site metadata is enough for content pages. Auth/profile flows require the private variables below in Netlify:

```env
NEXT_PUBLIC_APP_URL="https://astro-va.com"
APP_TIME_ZONE="Europe/Istanbul"
NEXT_PUBLIC_GA_MEASUREMENT_ID=""
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=""
NEXT_PUBLIC_ENABLE_AD_SLOTS="false"
NEXT_PUBLIC_ADSENSE_CLIENT=""
NEXT_PUBLIC_ADSENSE_SLOT=""
DATABASE_URL=""
DATABASE_SSL="true"
AUTH_SECRET=""
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GOOGLE_REDIRECT_URI="https://astro-va.com/api/auth/google/callback"
```

## Commands

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
```

PowerShell may block `npm.ps1` on some Windows machines, so `npm.cmd` is the safest command form in this workspace.

## Netlify

`netlify.toml` sets:

- Build command: `npm run build`
- Publish directory: `.next`
- Root redirect: `/` to `/tr`
- Legacy deep-guide redirects from `/en/premium` and `/tr/premium`
- Long-lived cache headers for `_next/static/*` and `/images/*`
- Short-lived cache headers for `sitemap.xml` and `robots.txt`
- `no-store` cache headers for `/api/*`
- Basic security headers

Analytics is optional and consent-gated. If `NEXT_PUBLIC_GA_MEASUREMENT_ID` is empty, no analytics banner or Google script is rendered.

AdSense is opt-in. Empty ad placeholders are not rendered. Ad slots and the AdSense script load only when `NEXT_PUBLIC_ENABLE_AD_SLOTS="true"` and both AdSense environment variables are configured.

Netlify Forms are used for:

- `contact`
- `newsletter`

The hidden detection file at `/public/__forms.html` is required by Netlify's Next.js Runtime v5. Client forms post to `/__forms.html` so Netlify can recognize form and field names during deploy.

Configure form notifications in the Netlify dashboard if email alerts are needed.

## Architecture Notes

Daily horoscope and editorial content remains deterministic and static-first. Runtime work is limited to auth/profile API routes: email/password login, Google OAuth callback, session cookies, and profile updates stored in Postgres. The homepage reads cached profile data from local storage and only calls `/api/auth/me` after Google redirects or when a known session needs refresh, keeping anonymous traffic cheap.
