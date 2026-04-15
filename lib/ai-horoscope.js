import { gemini, geminiModel } from "@/lib/gemini";
import { openai } from "@/lib/openai";
import { buildProfilePromptContext } from "@/lib/profile";
import { freeDailyAiLimit } from "@/lib/usage";

function trimToWordLimit(text, maxWords = 120) {
  const words = text.trim().split(/\s+/);

  if (words.length <= maxWords) {
    return text.trim();
  }

  return `${words.slice(0, maxWords).join(" ")}...`;
}

function getSystemInstruction(language) {
  return language === "tr"
    ? "Sen kısa, etkileyici ve samimi burç yorumları yazan bir astroloji editörüsün."
    : "You are an astrology editor who writes short, engaging, premium-feeling horoscopes.";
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

function getFallbackPieces(language, profile) {
  const focus = profile?.focusArea || "energy";

  const tr = {
    love: "İlişkilerde küçük bir jest, düşündüğünden daha sıcak bir kapı açabilir.",
    career: "İş ve üretim tarafında önce en net görevi seçmek bugün seni hızlandırır.",
    money: "Harcamalarda acele karar yerine kısa bir bekleme payı bırakmak iyi gelebilir.",
    energy: "Enerjini dağıtan şeyleri azaltıp tek bir niyete odaklanmak gününü toparlar.",
    "self-growth": "Kendine karşı daha nazik bir cümle kurmak bugün güçlü bir başlangıç olabilir.",
  };

  const en = {
    love: "A small gesture in love or friendship may open a warmer door than expected.",
    career: "At work, choosing the clearest next task can help the whole day feel lighter.",
    money: "A short pause before spending or committing can bring a better sense of balance.",
    energy: "Protecting your attention and choosing one clear intention can steady your day.",
    "self-growth": "A kinder sentence toward yourself can become today's strongest starting point.",
  };

  return language === "tr" ? tr[focus] || tr.energy : en[focus] || en.energy;
}

function buildFallbackHoroscope({ birthDate, birthTime, language, profile }) {
  const daySeed =
    Number(birthDate.replaceAll("-", "")) +
    (birthTime ? Number(birthTime.replace(":", "")) : 0);
  const timing =
    language === "tr"
      ? daySeed % 2 === 0
        ? "Öğleden sonra daha sakin ve toparlayıcı bir akış yakalayabilirsin."
        : "Günün ilk yarısında gelen küçük bir işaret sana yön verebilir."
      : daySeed % 2 === 0
        ? "The afternoon may feel calmer and easier to organize."
        : "A small sign in the first half of the day may point you in the right direction.";
  const focusLine = getFallbackPieces(language, profile);

  if (language === "tr") {
    return trimToWordLimit(
      `${focusLine} ${timing} Bugün kendini zorlamadan ilerlemek, hem enerjini korumana hem de daha doğru seçimler yapmana yardım eder. Kalbini yoran detayları biraz sadeleştir; en net his genelde sessizleştiğinde duyulur.`,
    );
  }

  return trimToWordLimit(
    `${focusLine} ${timing} Move without forcing the pace today; protecting your energy can help you make better choices. Simplify the details that feel heavy, and let the clearest feeling guide your next step.`,
  );
}

async function generateWithGemini({ birthDate, birthTime, language, profile }) {
  if (!gemini) {
    return null;
  }

  const response = await gemini.models.generateContent({
    model: geminiModel,
    contents: buildPrompt({ birthDate, birthTime, language, profile }),
    config: {
      maxOutputTokens: 220,
      temperature: 0.8,
      systemInstruction: getSystemInstruction(language),
    },
  });
  const output = response.text?.trim();

  if (!output) {
    throw new Error("Gemini did not return horoscope text.");
  }

  return trimToWordLimit(output, 120);
}

async function generateWithOpenAi({ birthDate, birthTime, language, profile }) {
  if (!openai) {
    return null;
  }

  const response = await openai.responses.create({
    model: process.env.OPENAI_MODEL || "gpt-5-mini",
    max_output_tokens: 220,
    instructions: getSystemInstruction(language),
    input: buildPrompt({ birthDate, birthTime, language, profile }),
  });
  const output = response.output_text?.trim();

  if (!output) {
    throw new Error("OpenAI did not return horoscope text.");
  }

  return trimToWordLimit(output, 120);
}

export async function generateAiHoroscope({
  birthDate,
  birthTime,
  language,
  profile,
}) {
  try {
    const geminiText = await generateWithGemini({
      birthDate,
      birthTime,
      language,
      profile,
    });

    if (geminiText) {
      return {
        text: geminiText,
        fallback: false,
        provider: "gemini",
        limit: freeDailyAiLimit,
      };
    }
  } catch (error) {
    console.error("Gemini horoscope generation failed", {
      status: error?.status,
      code: error?.code,
      message: error?.message,
    });
  }

  try {
    const openAiText = await generateWithOpenAi({
      birthDate,
      birthTime,
      language,
      profile,
    });

    if (openAiText) {
      return {
        text: openAiText,
        fallback: false,
        provider: "openai",
        limit: freeDailyAiLimit,
      };
    }
  } catch (error) {
    console.error("OpenAI horoscope generation failed", {
      status: error?.status,
      code: error?.code,
      message: error?.message,
    });
  }

  return {
    text: buildFallbackHoroscope({ birthDate, birthTime, language, profile }),
    fallback: true,
    provider: "fallback",
    limit: freeDailyAiLimit,
  };
}
