# Astro-va

Astrova is a static-first bilingual astrology and horoscope site for:

- Turkish and English localized routes under `/tr` and `/en`
- Daily horoscope pages for all 12 zodiac signs
- Complete zodiac profiles with element, modality, ruling planet, strengths, growth areas, and compatibility notes
- Optional email/password and Google sign-in for saved zodiac personalization
- Honest account help path for email sign-in issues; self-service password reset needs an email delivery provider before it can be enabled
- Browser-based personal horoscope generation that still works without an account
- A full deep reading guide at localized URLs (`/en/deep-guide`, `/tr/derin-rehber`)
- Netlify Forms contact and early-access submissions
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
DATABASE_POOL_MAX="2"
AUTH_SECRET=""
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GOOGLE_REDIRECT_URI="https://astro-va.com/api/auth/google/callback"
```

## Commands

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run preflight
npm.cmd run preflight:site
npm.cmd run preflight:auth
npm.cmd run build
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run test:local
npm.cmd run test:auth-db
```

PowerShell may block `npm.ps1` on some Windows machines, so `npm.cmd` is the safest command form in this workspace.

Run `npm.cmd run test:auth-db` only after a successful production build and a valid database connection. It starts the built app locally, creates a temporary email account, verifies the session cookie, confirms zodiac persistence from the saved birth date, updates the profile, logs in again, and deletes the temporary test user.

## Supabase / Database Setup

Account and profile data is stored in the `astro_va_users` Postgres table. The app creates this table and its email index during preflight or on the first auth/profile request, so there is no separate migration command.

For Supabase:

- Open Supabase Project Settings -> Database -> Connection string -> URI.
- Prefer the pooler URI for Netlify/serverless usage.
- The username usually looks like `postgres.<project-ref>` and the database is usually `postgres`.
- Replace `[YOUR-PASSWORD]` with the real database password.
- URL-encode special characters in the password before placing it in `DATABASE_URL`.
- Keep `DATABASE_SSL="true"` for Supabase.
- Keep `DATABASE_POOL_MAX="2"` unless traffic and Supabase limits justify increasing it.
- Set `AUTH_SECRET` to a long private random value in Netlify; do not expose it as a public variable.

Before publishing an account-enabled deployment, these commands should pass:

```powershell
npm.cmd run preflight:auth
npm.cmd run build
npm.cmd run test:auth-db
```

`preflight:site` validates only public-site requirements such as `NEXT_PUBLIC_APP_URL` and safe ad configuration. `preflight:auth` is the dedicated command for database reachability, auth secrets, and Google OAuth validation.

If `preflight` fails with `28P01`, the app code is reachable but Supabase rejected the database username/password. Copy the URI again from Supabase, reset the database password if needed, and make sure any special characters in the password are URL-encoded.

## Netlify

`netlify.toml` sets:

- Build command: `npm run preflight:site && npm run build`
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
- `early-access`

The hidden detection file at `/public/__forms.html` is required by Netlify's Next.js Runtime v5. Client forms post to `/__forms.html` so Netlify can recognize form and field names during deploy.

Configure form notifications in the Netlify dashboard if email alerts are needed.

Self-service password reset is intentionally not exposed until a real email delivery provider is connected. The login screen routes account-access issues to the contact form with the `account` topic instead of pretending a reset email can be sent.

Google sign-in is optional. If Google OAuth is enabled later, users who sign in before adding a birth date are sent to the profile screen so their zodiac profile can be completed.

## Google Sign-In Setup

Google OAuth is enabled only when both `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are present. If either value is missing, the login page keeps the email/password path available and does not start a broken Google flow.

In Google Cloud Console:

- Create an OAuth 2.0 Client ID for a web application.
- Add the production origin, for example `https://astro-va.com`, to Authorized JavaScript origins.
- Add the exact callback URL to Authorized redirect URIs: `https://astro-va.com/api/auth/google/callback`.
- If you test locally, also add `http://localhost:3000` as an origin and `http://localhost:3000/api/auth/google/callback` as a redirect URI.

In Netlify, set:

```env
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
GOOGLE_REDIRECT_URI="https://astro-va.com/api/auth/google/callback"
```

`GOOGLE_REDIRECT_URI` must use the same host as `NEXT_PUBLIC_APP_URL`; otherwise the OAuth state cookie will not survive the Google redirect. After changing Google env values, redeploy so the static login page can show the Google button.

## Architecture Notes

Daily horoscope and editorial content remains deterministic and static-first. Runtime work is limited to auth/profile API routes: email/password login, Google OAuth callback, session cookies, and profile updates stored in Postgres. The homepage reads cached profile data from local storage and only calls `/api/auth/me` after Google redirects or when a known session needs refresh, keeping anonymous traffic cheap.
