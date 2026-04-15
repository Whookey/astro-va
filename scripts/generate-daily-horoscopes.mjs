import "dotenv/config";

import { randomUUID } from "node:crypto";

import OpenAI from "openai";
import pg from "pg";

const { Client } = pg;

const zodiacSigns = [
  { key: "aries", names: { en: "Aries", tr: "Koç" } },
  { key: "taurus", names: { en: "Taurus", tr: "Boğa" } },
  { key: "gemini", names: { en: "Gemini", tr: "İkizler" } },
  { key: "cancer", names: { en: "Cancer", tr: "Yengeç" } },
  { key: "leo", names: { en: "Leo", tr: "Aslan" } },
  { key: "virgo", names: { en: "Virgo", tr: "Başak" } },
  { key: "libra", names: { en: "Libra", tr: "Terazi" } },
  { key: "scorpio", names: { en: "Scorpio", tr: "Akrep" } },
  { key: "sagittarius", names: { en: "Sagittarius", tr: "Yay" } },
  { key: "capricorn", names: { en: "Capricorn", tr: "Oğlak" } },
  { key: "aquarius", names: { en: "Aquarius", tr: "Kova" } },
  { key: "pisces", names: { en: "Pisces", tr: "Balık" } },
];

const languages = ["en", "tr"];
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const appTimeZone = process.env.APP_TIME_ZONE || "Europe/Istanbul";
const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: appTimeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());

function buildPrompt({ zodiacName, language }) {
  if (language === "tr") {
    return [
      `${today} tarihi icin ${zodiacName} burcu gunluk burc yorumu uret.`,
      "Cikti sadece gecerli JSON olsun. Markdown veya aciklama kullanma.",
      'JSON sekli: {"love":"...","career":"...","money":"...","surprise":"..."}',
      "Her alan 1-2 cumle, 45-85 kelime arasi, ozgun, sicak ve SEO dostu olsun.",
      "Kesin gelecek vaadi, tibbi tavsiye veya finansal tavsiye verme.",
      "Turkce karakterleri dogru kullan.",
    ].join("\n");
  }

  return [
    `Generate a daily horoscope for ${zodiacName} for ${today}.`,
    "Return only valid JSON. Do not include Markdown or commentary.",
    'JSON shape: {"love":"...","career":"...","money":"...","surprise":"..."}',
    "Each field should be 1-2 sentences, 45-85 words, original, warm, and SEO-friendly.",
    "Avoid deterministic promises, medical advice, and financial advice.",
  ].join("\n");
}

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    const jsonMatch = text?.match(/\{[\s\S]*\}/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : null;
  }
}

function validateContent(content) {
  const sections = ["love", "career", "money", "surprise"];

  if (!content || typeof content !== "object" || Array.isArray(content)) {
    throw new Error("AI response was not a JSON object.");
  }

  return Object.fromEntries(
    sections.map((section) => {
      const value = content[section];

      if (typeof value !== "string" || value.trim().length < 40) {
        throw new Error(`AI response is missing a valid ${section} section.`);
      }

      return [section, value.trim()];
    }),
  );
}

async function generateContent({ zodiacName, language }) {
  const response = await openai.responses.create({
    model: process.env.OPENAI_MODEL || "gpt-5-mini",
    max_output_tokens: 900,
    instructions:
      language === "tr"
        ? "Sen dogal, guvenli ve SEO dostu gunluk burc yorumlari yazan profesyonel bir astroloji editorusun."
        : "You are a professional astrology editor writing natural, safe, SEO-friendly daily horoscope copy.",
    input: buildPrompt({ zodiacName, language }),
  });

  return validateContent(parseJson(response.output_text));
}

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required.");
}

if (!process.env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY is required.");
}

const client = new Client({ connectionString: process.env.DATABASE_URL });

try {
  await client.connect();

  for (const zodiac of zodiacSigns) {
    for (const language of languages) {
      const content = await generateContent({
        zodiacName: zodiac.names[language],
        language,
      });

      await client.query(
        `
          INSERT INTO "Horoscope" ("id", "zodiac", "language", "date", "content", "createdAt", "updatedAt")
          VALUES ($1, $2, $3, $4::date, $5::jsonb, NOW(), NOW())
          ON CONFLICT ("zodiac", "language", "date")
          DO UPDATE SET "content" = EXCLUDED."content", "updatedAt" = NOW()
        `,
        [
          randomUUID(),
          zodiac.key,
          language,
          `${today}T00:00:00.000Z`,
          JSON.stringify(content),
        ],
      );

      console.log(`Generated ${language} horoscope for ${zodiac.key}.`);
    }
  }

  console.log("Daily AI horoscopes generated successfully.");
} finally {
  await client.end();
}
