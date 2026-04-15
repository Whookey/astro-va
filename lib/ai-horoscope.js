import { freeDailyAiLimit } from "@/lib/usage";
import { openai } from "@/lib/openai";
import { buildProfilePromptContext } from "@/lib/profile";

function trimToWordLimit(text, maxWords = 120) {
  const words = text.trim().split(/\s+/);

  if (words.length <= maxWords) {
    return text.trim();
  }

  return `${words.slice(0, maxWords).join(" ")}...`;
}

function buildPrompt({ birthDate, birthTime, language, profile }) {
  const profileContext = buildProfilePromptContext(profile, language);

  if (language === "tr") {
    return [
      "Doğum bilgilerine dayalı kısa, sıcak ve ilgi çekici bir kişisel günlük burç yorumu yaz.",
      "Maksimum 120 kelime kullan.",
      "Aşkla, enerjiyle ve kısa bir yön duygusuyla ilgili doğal bir akışta yaz.",
      "Eğer profil bilgileri verildiyse odak alanı, ilişki durumu ve ton tercihini doğal şekilde dikkate al.",
      "Maddeler kullanma, tek kısa paragraf yaz.",
      `Doğum tarihi: ${birthDate}`,
      `Doğum saati: ${birthTime || "Belirtilmedi"}`,
      profileContext ? `Profil bilgileri:\n${profileContext}` : "",
    ].join("\n");
  }

  return [
    "Write a short, engaging personalized daily horoscope inspired by the birth details below.",
    "Use a warm, premium tone and keep it under 120 words.",
    "Do not use bullet points. Return one short paragraph.",
    "Include subtle references to love, energy, and timing.",
    "If profile details are provided, naturally reflect the focus area, relationship status, and tone preference.",
    `Birth date: ${birthDate}`,
    `Birth time: ${birthTime || "Not provided"}`,
    profileContext ? `Profile details:\n${profileContext}` : "",
  ].join("\n");
}

export async function generateAiHoroscope({
  birthDate,
  birthTime,
  language,
  profile,
}) {
  if (!openai) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  const response = await openai.responses.create({
    model: process.env.OPENAI_MODEL || "gpt-5-mini",
    max_output_tokens: 220,
    instructions:
      language === "tr"
        ? "Sen kısa, etkileyici ve samimi burç yorumları yazan bir astroloji editörüsün."
        : "You are an astrology editor who writes short, engaging, premium-feeling horoscopes.",
    input: buildPrompt({ birthDate, birthTime, language, profile }),
  });

  const output = response.output_text?.trim();

  if (!output) {
    throw new Error("OpenAI did not return horoscope text.");
  }

  return {
    text: trimToWordLimit(output, 120),
    limit: freeDailyAiLimit,
  };
}
