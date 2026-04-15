import { randomUUID } from "node:crypto";

import "dotenv/config";
import pg from "pg";

const { Client } = pg;

const zodiacSigns = [
  "aries",
  "taurus",
  "gemini",
  "cancer",
  "leo",
  "virgo",
  "libra",
  "scorpio",
  "sagittarius",
  "capricorn",
  "aquarius",
  "pisces",
];

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required to seed horoscopes.");
}

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

const appTimeZone = process.env.APP_TIME_ZONE || "Europe/Istanbul";
const todayKey = new Intl.DateTimeFormat("en-CA", {
  timeZone: appTimeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());
const today = `${todayKey}T00:00:00.000Z`;

const contentByLanguage = {
  en: {
    love: "A softer tone helps you connect faster today. Honest warmth beats perfect timing.",
    career:
      "Keep momentum simple and visible. A small task finished well creates the biggest opening.",
    money:
      "Pause before impulse spending. A practical choice today protects your next move.",
    surprise:
      "Someone may notice your energy sooner than you expect and open an interesting conversation.",
  },
  tr: {
    love:
      "Bugün daha yumuşak bir tavır daha hızlı bağ kurdurabilir. Samimiyet doğru cümleden daha güçlü.",
    career:
      "Hızını sade tut ve yaptığını görünür hale getir. Küçük ama temiz bir iş fırsat açabilir.",
    money:
      "Ani harcamalarda frene basmak iyi olur. Bugünün mantıklı kararı yarını rahatlatabilir.",
    surprise:
      "Beklemediğin bir kişi enerjini fark edip sohbeti başlatabilir.",
  },
};

try {
  await client.connect();

  for (const zodiac of zodiacSigns) {
    for (const language of ["en", "tr"]) {
      await client.query(
        `
          INSERT INTO "Horoscope" ("id", "zodiac", "language", "date", "content", "createdAt", "updatedAt")
          VALUES ($1, $2, $3, $4::date, $5::jsonb, NOW(), NOW())
          ON CONFLICT ("zodiac", "language", "date")
          DO UPDATE SET "content" = EXCLUDED."content", "updatedAt" = NOW()
        `,
        [
          randomUUID(),
          zodiac,
          language,
          today,
          JSON.stringify(contentByLanguage[language]),
        ],
      );
    }
  }

  console.log("Sample horoscopes seeded successfully.");
} finally {
  await client.end();
}

