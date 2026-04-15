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
      "Dogum bilgilerine dayali kisa, sicak ve ilgi cekici bir kisisel gunluk burc yorumu yaz.",
      "Maksimum 120 kelime kullan.",
      "Askla, enerjiyle ve kisa bir yon duygusuyla ilgili dogal bir akista yaz.",
      "Eger profil bilgileri verildiyse odak alani, iliski durumu ve ton tercihini dogal sekilde dikkate al.",
      "Maddeler kullanma, tek kisa paragraf yaz.",
      `Dogum tarihi: ${birthDate}`,
      `Dogum saati: ${birthTime || "Belirtilmedi"}`,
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
        ? "Sen kisa, etkileyici ve samimi burc yorumlari yazan bir astroloji editurusun."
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
