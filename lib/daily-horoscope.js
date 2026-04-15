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
      `${todayKey} tarihi için ${zodiacName} burcu günlük burç yorumu üret.`,
      "Çıktı sadece geçerli JSON olsun. Markdown, açıklama veya kod bloğu kullanma.",
      'JSON sekli: {"love":"...","career":"...","money":"...","surprise":"..."}',
      "Her alan 1-2 cümle, 45-85 kelime arası, özgün ve kullanıcı dostu olsun.",
      "Ton: sıcak, modern, premium, umut veren; kesin gelecek vaadi veya tıbbi/finansal tavsiye verme.",
      "love aşk ve ilişkiler, career iş/kariyer, money para/harcama dengesi, surprise günün beklenmedik fırsatı olsun.",
      "Türkçe karakterleri doğru kullan.",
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
        ? "Sen SEO dostu, doğal ve güvenli günlük burç yorumları yazan profesyonel bir astroloji editörüsün."
        : "You are a professional astrology editor writing natural, safe, SEO-friendly daily horoscope copy.",
    input: buildDailyHoroscopePrompt({ zodiacKey, language, todayKey }),
  });

  const content = normalizeGeneratedContent(extractJson(response.output_text));

  if (!content) {
    throw new Error("OpenAI returned invalid daily horoscope content.");
  }

  return content;
}
