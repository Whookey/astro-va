import { openai } from "@/lib/openai";
import { getZodiacByKey } from "@/lib/zodiac";

const horoscopeSections = ["love", "career", "money", "surprise"];

function extractJson(text) {
  const trimmedText = text?.trim();

  if (!trimmedText) {
    return null;
  }

  try {
    return JSON.parse(trimmedText);
  } catch {
    const jsonMatch = trimmedText.match(/\{[\s\S]*\}/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : null;
  }
}

function normalizeGeneratedContent(content) {
  if (!content || typeof content !== "object" || Array.isArray(content)) {
    return null;
  }

  const normalizedContent = {};

  for (const section of horoscopeSections) {
    const value = content[section];

    if (typeof value !== "string" || value.trim().length < 40) {
      return null;
    }

    normalizedContent[section] = value.trim();
  }

  return normalizedContent;
}

function buildDailyHoroscopePrompt({ zodiacKey, language, todayKey }) {
  const zodiac = getZodiacByKey(zodiacKey);
  const zodiacName = zodiac?.names[language] || zodiacKey;

  if (language === "tr") {
    return [
      `${todayKey} tarihi icin ${zodiacName} burcu gunluk burc yorumu uret.`,
      "Cikti sadece gecerli JSON olsun. Markdown, aciklama veya kod blogu kullanma.",
      'JSON sekli: {"love":"...","career":"...","money":"...","surprise":"..."}',
      "Her alan 1-2 cumle, 45-85 kelime arasi, ozgun ve kullanici dostu olsun.",
      "Ton: sicak, modern, premium, umut veren; kesin gelecek vaadi veya tibbi/finansal tavsiye verme.",
      "love ask ve iliskiler, career is/kariyer, money para/harcama dengesi, surprise gunun beklenmedik firsati olsun.",
      "Turkce karakterleri dogru kullan.",
    ].join("\n");
  }

  return [
    `Generate a daily horoscope for ${zodiacName} for ${todayKey}.`,
    "Return only valid JSON. Do not include Markdown, commentary, or code fences.",
    'JSON shape: {"love":"...","career":"...","money":"...","surprise":"..."}',
    "Each field should be 1-2 sentences, 45-85 words, original, and easy to read.",
    "Tone: warm, modern, premium, hopeful; avoid deterministic promises and medical/financial advice.",
    "love is for relationships, career is for work, money is for spending balance, surprise is for an unexpected daily opportunity.",
  ].join("\n");
}

export async function generateDailyHoroscopeContent({
  zodiacKey,
  language,
  todayKey,
}) {
  if (!openai) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  const response = await openai.responses.create({
    model: process.env.OPENAI_MODEL || "gpt-5-mini",
    max_output_tokens: 900,
    instructions:
      language === "tr"
        ? "Sen SEO dostu, dogal ve guvenli gunluk burc yorumlari yazan profesyonel bir astroloji editorusun."
        : "You are a professional astrology editor writing natural, safe, SEO-friendly daily horoscope copy.",
    input: buildDailyHoroscopePrompt({ zodiacKey, language, todayKey }),
  });

  const content = normalizeGeneratedContent(extractJson(response.output_text));

  if (!content) {
    throw new Error("OpenAI returned invalid daily horoscope content.");
  }

  return content;
}

