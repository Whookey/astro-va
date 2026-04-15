# Astro-va

Production-ready bilingual horoscope platform built with:

- Next.js App Router
- JavaScript only
- Tailwind CSS v4
- Prisma ORM + PostgreSQL
- OpenAI-powered personalized horoscope API
- Turkish and English localized routing

## Included

- Daily horoscope pages for 12 zodiac signs
- Localized dynamic routes like `/en/aries-daily-horoscope` and `/tr/koc-gunluk-burc-yorumu`
- Browser-language redirect with `proxy.js`
- Email-based lightweight login
- Optional Google OAuth login
- Personal zodiac profile after sign-in
- Daily AI usage tracking and free-limit enforcement
- Automatic AI-generated daily horoscope refresh at 12:00 Turkey time
- Viral interactive tools
- Premium UI and AdSense placeholders
- SEO metadata, structured data, `robots.txt`, and `sitemap.xml`

## Project Structure

```text
app/
  api/
  [lang]/
    [slug]/
    ai-horoscope/
    login/
    premium/
    tools/[tool]/
components/
content/
lib/
prisma/
scripts/
```

## Environment Variables

Create `.env` from `.env.example`:

```powershell
Copy-Item .env.example .env
```

Required values:

```env
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_APP_URL="https://astro-va.com"
OPENAI_API_KEY="sk-..."
OPENAI_MODEL="gpt-5-mini"
APP_TIME_ZONE="Europe/Istanbul"
CRON_SECRET="change-this-secret"
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
```

For Google login, add this callback URL in Google Cloud Console:

```text
https://astro-va.com/api/auth/google/callback
```

## Step-by-Step Run Guide

1. Install dependencies

```powershell
npm.cmd install
```

2. Generate the Prisma client

```powershell
npm.cmd run db:generate
```

3. Create your database tables

```powershell
npm.cmd run db:migrate
```

If you are using Supabase and `migrate dev` is not suitable for your connection setup, you can use the generated SQL files:

`prisma/migrations/20260414_horoscope_platform/migration.sql`
`prisma/migrations/20260415_user_profile/migration.sql`

4. Optional: seed sample horoscope content for today

```powershell
npm.cmd run seed:horoscopes
```

5. Optional: generate all daily horoscopes with AI

```powershell
npm.cmd run generate:daily-horoscopes
```

6. Start the development server

```powershell
npm.cmd run dev
```

7. Open the app

- `http://localhost:3000/en`
- `http://localhost:3000/tr`

## Useful Commands

```powershell
npm.cmd run dev
npm.cmd run build
npm.cmd run lint
npm.cmd run db:generate
npm.cmd run db:migrate
npm.cmd run db:studio
npm.cmd run seed:horoscopes
npm.cmd run generate:daily-horoscopes
```

## Daily Horoscope Automation

The app includes a secured cron endpoint:

```text
/api/cron/daily-horoscopes
```

`vercel.json` schedules it at `0 9 * * *`, which is 12:00 in Turkey time. Set `CRON_SECRET` in production so the cron request can authenticate with `Authorization: Bearer <CRON_SECRET>`.

## Notes

- `app/api/ai-horoscope/route.js` caches repeated requests for the same birth inputs on the same day.
- Free users are limited to 1 AI request per day, tracked by user session or IP.
- After sign-in, users are asked to complete a personal zodiac profile.
- AI horoscope readings use the saved birth date, birth time, relationship status, daily focus, and tone preference when available.
- Horoscope pages generate and save missing daily AI content automatically, then use the database copy for repeat visits.
